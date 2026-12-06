# Power Automate & FlowAgent MCP — Knowledge & Architecture Guide

The **`power-automate` plugin** (`power-automate@power-platform-skills`) ships with a self-contained, local **FlowAgent MCP server** exposing **50+ Power Automate tools** and **9 user-facing skills** — letting AI coding agents discover live connector schemas, scaffold from built-in templates, make surgical action-level edits with automatic local backups, diagnose loop-iteration failures, and manage Desktop (RPA) flows safely.

Spend 2 minutes scanning how FlowAgent's engine, modern flow rules, backup safety net, and native confirmation forms work before running Section 3.

## 1. How FlowAgent MCP & the 9 Skills Work Together

- **Bundled local engine (`server/mcp.mjs`):** Runs locally over stdio using **Node.js 18+** — no remote MCP host or `npm install` required.
- **Dual authentication:** Uses your local **Azure CLI (`az login`)** token for Flow/Power Automate APIs plus a separate **MSAL** token cache for Connectivity (connections & dynamic pickers). Whenever auth looks out of sync, run **`doctor`** or **`reconnect`**.

| Skill | What It Owns | Key FlowAgent MCP Tools |
| --- | --- | --- |
| `/setup`, `/route-environments` | First-time CLI/auth check and default environment routing status | `doctor`, `whoami`, `resolve_environment`, `get_current_env`, `set_current_env` |
| `/browse-flows` | Interactive discovery of environments, flows, connections & connector actions | `list_environments`, `list_flows`, `get_flow`, `list_connections`, `search_operations`, `get_operation_details` |
| `/create-flow`, `/build-flow` | Guided wizard (`/create-flow`) or autonomous 1-shot builder (`/build-flow`) with template scaffolding & preflight checks | `list_templates`, `scaffold_flow`, `resolve_entity`, `get_expression_help`, `validate_flow`, `preflight_flow`, `create_flow` |
| `/manage-flows` | Publish/test runs, RFC 6901 surgical edits, flow cloning, health checks, rollback backups & incident response | `publish_flow`, `run_flow`, `edit_flow`, `preview_update`, `copy_flow`, `list_backups`, `get_backup`, `restore_backup`, `get_flow_context`, `cancel_all_runs`, `delete_flow` |
| `/debug-flow`, `/diagnose-flow` | Root-cause failure analysis, `runAfter` dependency graphs, `Apply to each` loop iteration drill-down & run replay | `diagnose_run`, `get_run_details`, `get_run_actions`, `get_run_action_content`, `get_run_action_repetitions`, `get_past_trigger_inputs`, `resubmit_run` |
| `/manage-desktop-flows` | Power Automate Desktop (RPA) flow & machine-group discovery and approved triggers | `list_desktop_flows`, `list_machine_groups`, `run_desktop_flow` |

## 2. Modern Flow Rules & Guardrails FlowAgent Enforces

FlowAgent refuses outdated or fragile flow patterns — even if prompted — and builds definitions the supported way:

- **Modern connection references (`OpenApiConnection` + `Embedded`):** Uses `OpenApiConnection` (standard calls) and `OpenApiConnectionWebhook` (Dataverse row webhooks, Approvals `StartAndWaitForAnApproval`) with `"source": "Embedded"` — never legacy `ApiConnection` or `Invoker` (which triggers `InvokerConnectionOverrideFailed`).
- **Flattened slash-path parameters:** Nested object fields inside connector inputs are authored as flat slash keys (for example `"body/recipient/groupId"`, `"body/recipient/channelId"`, `"subscriptionRequest/entityname"`), never nested JSON objects inside `parameters`.
- **Non-deprecated operations only:** Automatically steers away from retired actions:
  - **Teams:** `PostMessageToConversation` / `PostCardToConversation` *(not `PostMessageToChannelV3`)*
  - **Outlook:** `SendEmailV2` / `OnNewEmailV3` *(not `SendEmail` / `OnNewEmail`)*
  - **Approvals:** `StartAndWaitForAnApproval` *(reading `body('<action>')?['outcome']` with explicit `Approve` & `Reject` branches)*
  - **Dataverse existing-row updates:** **`UpdateOnlyRecord`** *(never `UpdateRecord`, which is an Upsert that can accidentally create a missing row!)*
- **Live display-name pickers (`resolve_entity`):** Resolves Outlook folders, Teams teams/channels, Planner plans, SharePoint lists, and Dataverse tables directly via API Hub pickers (fail-closed if ambiguous so you confirm the right target).

> [!TIP] Trigger & Response Contracts to Remember
> - **Manual / Child Flow:** `type: "Request"`, `kind: "Button"` (returns output via `Response` with `kind: "PowerApp"`).
> - **Canvas / Model-Driven App:** `type: "Request"`, `kind: "PowerAppV2"` (returns output via `Response` with `kind: "PowerApp"` — `PowerAppV2` is a trigger kind only!).
> - **HTTP Request (`kind: "Http"`):** Requires a Premium license.
> - **Dataverse Row Webhook (`SubscribeWebhookTrigger`):** Uses `OpenApiConnectionWebhook` with integer `subscriptionRequest/message` (`1` Added, `3` Modified, `4` Added or Modified, `7` Any) and `subscriptionRequest/scope` (`1` User … `4` Organization). Saving and enabling registers the webhook, but firing is verified only when a real row change starts a run.

## 3. Surgical Edits, Automatic Backups & Native MCP Confirmation Forms

- **Surgical `edit_flow` (RFC 6901):** Modifies one action, branch, or expression without resending the whole flow JSON. Literal `/` inside flattened connector parameter keys is escaped as `~1` (e.g. `actions/Post/inputs/parameters/body~1messageBody`). Always previews with `dryRun: true` and binds a single-use `previewToken` to catch concurrent edits.
- **Automatic local rollback backups:** Before every update or delete, FlowAgent saves a gzipped snapshot under `%LOCALAPPDATA%\flowagent\backups` (Windows) or `~/.cache/flowagent/backups` (macOS/Linux) — retaining the last **10 snapshots + 5 pinned session-start snapshots** per flow. Because Power Automate's own version history only covers solution flows, FlowAgent's local backups protect *both* solution and non-solution flows (`list_backups` → `get_backup` → `restore_backup` with `matchesBackup` verification).
- **Managed-solution protection (`get_flow_context`):** Reads Dataverse `inSolution`, `isManaged`, and `isCustomizable` before mutating — refusing changes or deletes on managed-solution flows by default.
- **Native MCP confirmation forms (`elicitation/create`):** High-impact mutations cannot be authorized by chat text or model flags alone; FlowAgent pops up a single-call confirmation form bound to exact arguments:

| Operation | Native Confirmation Form Required? |
| --- | --- |
| `delete_flow`, `restore_backup`, `cancel_all_runs`, `run_desktop_flow` | **Always** |
| `edit_flow`, `update_flow` | **When removing** any action or trigger (at any nesting depth) |
| `delete_connection` (`confirm: true`), `switch_account` (account change/reset) | **Yes** |
| `create_flow`, `copy_flow`, `publish_flow`, `disable_flow`, `run_flow`, `resubmit_run`, non-removing edits | Uses standard host tool approval |

## 4. Deep Diagnostics, Loop Iteration Drill-Down & Operations

- **Root Failure vs. Cascading Skips (`/diagnose-flow`):** Builds the flow's `runAfter` dependency graph across `diagnose_run`, `get_run_actions`, and bounded `get_run_action_content` payloads so one root error isn't buried under 10 skipped downstream steps.
- **`Apply to each` / `Do until` Loop Debugging (`get_run_action_repetitions`):** Pass the name of an **action inside the loop** (never the outer `Apply_to_each` container!) with `status: "Failed"` to jump straight to the exact failing iteration and item payload.
- **Replay & Resubmit (`get_past_trigger_inputs` + `resubmit_run`):** Inspects recorded trigger envelopes (*"Test with previous run data"*) and replays a fixed run with its original trigger inputs (for self-invoked runs per Power Automate policy).
- **Safe Cross-Environment Promotion (`copy_flow`) & Incident Response (`set_current_flow` + `cancel_all_runs`):** `copy_flow` duplicates flows in-place or across environments while re-resolving target connections (leaving the copy `Stopped` with `unresolvedConnectors` if anything is missing). Pinning one flow with `set_current_flow` restricts run/debug/cancel actions to that single flow.

<details>
<summary>See more: Official Documentation & Plugin Links</summary>

- [Power Automate Plugin Overview (Power Platform Skills)](https://microsoft.github.io/power-platform-skills/plugins/power-automate/)
- [Power Automate Plugin Source & Docs on GitHub](https://github.com/microsoft/power-platform-skills/tree/main/plugins/power-automate)
- [Get Started with Power Automate (Microsoft Learn)](https://learn.microsoft.com/power-automate/getting-started)

</details>
