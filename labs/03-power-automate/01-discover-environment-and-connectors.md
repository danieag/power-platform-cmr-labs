# Lab 3.1 — Discover Environment, Connections & Operations

> **Section:** 3 · Power Automate | **Time:** ~5 min | **Track:** Core | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `power-automate` (`/route-environments`, `/browse-flows`), `power-platform-router`

## Goal

Verify that FlowAgent MCP is signed into the right tenant, automatically bind
it to your saved environment `<YOUR_ENV_ALIAS>` via `power-platform-router`,
browse existing flows and connections, and inspect exact Dataverse connector
operation schemas (`get_connector` + `get_operation_details`) before authoring.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Identity & environment binding (`power-automate` `/route-environments`):** Calls FlowAgent MCP `whoami` and activates your target environment via `set_current_env` without making you browse an environment picker.
2. **Paginated flow & connection discovery (`/browse-flows`):** Follows cursors on `list_flows` and checks `list_connections` to report which Dataverse, Outlook, and Teams connections are already `Connected`.
3. **Live operation schema lookup (`get_connector` + `get_operation_details`):** Inspects the exact Dataverse `OpenApiConnection` action IDs and parameter contracts so Lab 3.2 never guesses field names.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 3.1` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the power-automate /route-environments and /browse-flows skills (read-only) to:
1. Verify my FlowAgent MCP identity (whoami) and select environment <YOUR_ENV_ALIAS> automatically using its saved EnvironmentId.
2. List existing flows in <YOUR_ENV_ALIAS> (following pagination cursors if any) and check my active connections (list_connections) for Microsoft Dataverse (shared_commondataserviceforapps), Office 365 Outlook, and Microsoft Teams.
3. Inspect the exact Dataverse connector operations (get_connector + get_operation_details) for listing rows and updating a row so we never guess parameter names in Lab 3.2.
Summarize what connections are already Connected vs. what needs a connection before Lab 3.2.
```

## What to Expect & Approvals

- FlowAgent starts each new session with no active environment selected; `power-platform-router` verifies `whoami` and passes your saved `EnvironmentId` directly into `set_current_env` without asking you to pick from a long list again.
- All tool calls in this chapter are strictly read-only.

## Verify It Worked

- [ ] `whoami` matches the account associated with `<YOUR_ENV_ALIAS>`.
- [ ] FlowAgent reports `<YOUR_ENV_ALIAS>` as the active environment.
- [ ] You have a clear table of existing flows and active connector connections (especially Dataverse).

## Troubleshooting

- **FlowAgent MCP tools aren't visible:** Make sure the `power-automate` plugin is enabled in **Customize > Installed**, and restart the host app cleanly (Task Manager end-task on Windows) if just installed.
- **Wrong account signed into FlowAgent:** Use FlowAgent's `list_accounts` / `switch_account` or `reconnect` flow for the tenant matching `<YOUR_ENV_ALIAS>`.

## Next Step

- Continue to **[Lab 3.2 — Build, Validate & Publish an Escalation Flow](02-build-and-publish-escalation-flow.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
