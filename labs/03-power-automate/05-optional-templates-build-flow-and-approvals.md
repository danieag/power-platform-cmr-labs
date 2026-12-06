# Lab 3.5 — Optional: Autonomous `/build-flow`, Built-In Templates & Live Entity Resolution

> **Section:** 3 · Power Automate | **Time:** ~12 min | **Track:** Extended | **Mode:** Optional Bonus
> **Plugins & Skills:** `power-automate` (`/build-flow`, `list_templates`, `scaffold_flow`, `resolve_entity`, `get_operation_details`, `get_expression_help`, `validate_flow`, `preflight_flow`), `power-platform-router`

## Goal

Go beyond manual wizard creation by exploring **FlowAgent's autonomous `/build-flow` skill**, its **19 built-in flow templates** (`list_templates` + `scaffold_flow`), and **live API Hub entity resolution** (`resolve_entity`) — then build either an **event-driven Dataverse Webhook notification flow** or a **Service Request Budget Approval flow** with modern `OpenApiConnectionWebhook` bindings and safe `UpdateOnlyRecord` updates.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Template catalog & WDL helper (`list_templates` + `get_expression_help`):** Lists all 19 FlowAgent templates (Approvals, Dataverse row webhooks, Teams/Outlook, Power Apps V2, Child Flows, AI Builder Prompt, Agent Skill) and looks up Logic Apps WDL expression syntax cleanly without guessing.
2. **Live display-name resolution (`resolve_entity` + `list_connections`):** Resolves your real Dataverse table (`<YOUR_PREFIX>_servicerequest`) and — if you pick a Teams or Outlook target — resolves real Teams teams/channels or Outlook folders directly via API Hub pickers (fail-closed if ambiguous).
3. **Autonomous scaffold & guardrails (`power-automate` `/build-flow` + `scaffold_flow`):** Generates a complete flow starting from the matching template, enforces modern non-deprecated operations (`PostMessageToConversation`, `SendEmailV2`, `StartAndWaitForAnApproval`, `UpdateOnlyRecord`), flattens nested slash-path parameters (`body/recipient/groupId`, `subscriptionRequest/entityname`), and validates with `validate_flow` + `preflight_flow`.
4. **Approval-gated create & solution binding:** Presents the validated definition and exact business bindings for your approval before calling `create_flow`, adding the flow to `<YOUR_SOLUTION_NAME>`, and publishing.

## Copy Prompt

> **How to run:** This chapter is **100% optional** — copy the prompt below and choose **Option A (Dataverse Webhook Alert)** or **Option B (Service Request Budget Approval)** when your agent asks (or specify your choice right away).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup). Walk me through FlowAgent's built-in templates, live entity resolution, and autonomous /build-flow skill:

1. Call list_templates to show me a clean summary table of FlowAgent's built-in templates (highlighting approval-notification, dataverse-event-flow, canvas-app-flow, child-flow, ai-builder-prompt, and agent-skill), and call get_expression_help(query="coalesce") to demonstrate built-in WDL expression lookup.
2. Verify active connections with list_connections and use resolve_entity to resolve my Dataverse table "<YOUR_PREFIX>_servicerequest" (and, if connected, a Teams team/channel or Outlook folder I choose by display name).
3. Ask me to pick ONE flow to build autonomously with /build-flow + scaffold_flow:
   - Option A — Dataverse Event Webhook Alert (from dataverse-event-flow): "Contoso Service Request Event Alert" triggered by OpenApiConnectionWebhook ("When a row is added or modified" on <YOUR_PREFIX>_servicerequest, Organization scope) that composes a clear summary and sends an email (SendEmailV2) or Teams message (PostMessageToConversation) using my verified connection.
   - Option B — Budget Approval with Safe Record Update (from approval-notification): "Contoso High-Cost Request Approval" with a manual trigger taking a Request GUID input, GetItem from <YOUR_PREFIX>_servicerequest, StartAndWaitForAnApproval (OpenApiConnectionWebhook) assigned to my signed-in account, and explicit Approve vs. Reject branches using body('<approval>')?['outcome'] that update ONLY the existing row via UpdateOnlyRecord (never blind upsert UpdateRecord).
4. Run get_operation_details, validate_flow (passing both definition and connectionRefs), and preflight_flow — confirm zero deprecated operations and zero unresolved bindings — then show me the plan for explicit approval before creating the flow, adding it to <YOUR_SOLUTION_NAME>, and publishing it.
```

## What to Expect & Approvals

- FlowAgent checks `list_connections` and `resolve_entity` **before** authoring — if a connector (such as Teams or Approvals) has no active connection in your lab environment, it tells you clearly instead of inventing placeholders.
- **No deprecated operations:** Notice how `/build-flow` enforces `PostMessageToConversation` (not `PostMessageToChannelV3`), `SendEmailV2` (not `SendEmail`), `StartAndWaitForAnApproval`, and `UpdateOnlyRecord` (so an approval update can never accidentally create a phantom Dataverse row).
- You review and approve the validated definition before `create_flow` or `publish_flow` executes.

## Verify It Worked

- [ ] `list_templates` displayed FlowAgent's built-in template library and `resolve_entity` resolved your real `<YOUR_PREFIX>_servicerequest` table (and any Teams/Outlook target).
- [ ] `validate_flow` and `preflight_flow` reported valid modern `OpenApiConnection` / `OpenApiConnectionWebhook` bindings with zero deprecated actions.
- [ ] Your chosen flow (**Option A** or **Option B**) was created, added to `<YOUR_SOLUTION_NAME>`, and published cleanly (and if you chose Option B, a test run sent a real Approval card to your signed-in account).

## Troubleshooting

- **Missing Teams or Approvals connection:** Ask your agent to run `pick_or_create_connection` for `shared_approvals`, `shared_office365`, or `shared_teams` (first-party M365 connectors often authenticate silently; OAuth connectors print a consent URL).
- **Dataverse webhook trigger doesn't fire immediately after publishing:** Remember rule `7c-1` — saving and enabling an event trigger proves registration, not firing; create or edit a test Service Request row in Power Apps to verify a live triggered run!

## Next Step

- Continue to optional **[Lab 3.6 — `Apply to each` Iteration Debugging, Replay & Resubmit](06-optional-loop-debugging-replay-and-resubmit.md)**, or jump back to the Core Track at **[Section 4 · Canvas Apps](../04-canvas-apps/README.md)** → **[Lab 4.1](../04-canvas-apps/01-create-app-and-connect-coauthoring.md)**.
