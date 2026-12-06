# Lab 3.7 — Optional: Enterprise Ops — Health Audit, Rollback, Confirmation Forms & Desktop RPA

> **Section:** 3 · Power Automate | **Time:** ~12 min | **Track:** Extended | **Mode:** Optional Bonus
> **Plugins & Skills:** `power-automate` (`/manage-flows`, `/manage-desktop-flows`, `doctor`, `test_connection`, `get_flow_context`, `set_current_flow`, `copy_flow`, `list_backups`, `get_backup`, `restore_backup`, `delete_flow`, `list_desktop_flows`, `list_machine_groups`, `list_trigger_emulators`), `power-platform-router`

## Goal

Explore FlowAgent's **enterprise operations, governance, and safety toolkit**: run an environment-wide **Health Check** and auth/connection audit, inspect **Dataverse solution & managed-flow guardrails**, experience **native MCP confirmation forms** firsthand via a live `restore_backup` rollback and safe scratch-flow deletion, and take a read-only look at **Power Automate Desktop (RPA)** flows, machine groups, and trigger emulators.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Auth, connection & environment health check (`doctor` + `test_connection` + `/manage-flows`):** Verifies Azure CLI vs. MSAL token alignment, checks whether active connections are still `Connected` before runtime failures occur, and audits the last 5 runs of every flow in your environment (flagging any with >50% failure rate).
2. **Solution guardrails & flow pinning (`get_flow_context` + `set_current_flow`):** Reads Dataverse `workflowId`, `inSolution`, `isManaged`, and `connectionReferenceLogicalNames` (demonstrating why FlowAgent refuses destructive writes on managed-solution flows by default), and pins one target flow via `set_current_flow` as an autonomous-agent guardrail.
3. **Clone, inspect backup diff & live rollback (`copy_flow` + `list_backups` + `get_backup` + `restore_backup` + `delete_flow`):** Clones a disposable scratch copy, applies a harmless edit, diffs the pre-edit snapshot with `get_backup`, triggers FlowAgent's **native MCP confirmation form** to roll back with `restore_backup` (verifying `matchesBackup: true`), and cleans up ONLY the scratch copy via `delete_flow` (also form-confirmed).
4. **Read-only RPA & trigger emulator discovery (`/manage-desktop-flows` + `list_trigger_emulators`):** Lists any Power Automate Desktop (RPA) flows (`list_desktop_flows`) and machine groups (`list_machine_groups`) in your environment without executing them, and inspects the 9 connector triggers FlowAgent can emulate (`list_trigger_emulators`).

## Copy Prompt

> **How to run:** This chapter is **100% optional** — copy the prompt below to walk through FlowAgent's operations, rollback, confirmation-form safety model, and read-only RPA discovery.

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup). Walk me through FlowAgent's enterprise operations, rollback safety, and RPA discovery toolkit:

1. Auth, Connection & Environment Health Audit:
   - Run doctor to verify Azure CLI, token alignment, and environment reachability.
   - Run /manage-flows Health Check across my environment's flows (get_run_history top: 5 per flow) and present a table of flow name, state, pass/fail rate, and last status — flagging any flow with >50% failure rate.
   - Run test_connection on my active Dataverse connection (and any Office 365 / Teams connection) to verify none have expired tokens.
2. Solution Guardrails & Flow Pinning:
   - Call get_flow_context on "Contoso Service Request Escalation Summary" and explain in plain English what inSolution, isManaged, isCustomizable, and connectionReferenceLogicalNames tell FlowAgent before any mutation.
   - Briefly explain how set_current_flow + cancel_all_runs(turnOff: true) work during a runaway-flow incident (do NOT cancel any runs).
3. Safe Clone, Backup Diff & Native Confirmation-Form Rollback Drill (scratch copy ONLY — keep my main flow untouched!):
   - Clone "Contoso Service Request Escalation Summary" into a temporary scratch flow named "Contoso Rollback Safety Test" via copy_flow (and explain how copy_flow also handles cross-environment promotion with unresolvedConnectors safety).
   - Make one harmless surgical edit (e.g., rename a Compose output string to "TEMP_BEFORE_ROLLBACK") so FlowAgent saves a pre-edit backup snapshot.
   - Inspect the backup with list_backups + get_backup and compare it against get_flow, then call restore_backup so I can confirm via FlowAgent's native MCP confirmation form and verify matchesBackup: true!
   - Finally, call delete_flow on ONLY "Contoso Rollback Safety Test" (confirmed via its native MCP confirmation form) so the environment stays clean.
4. Read-Only Desktop RPA & Trigger Emulator Discovery:
   - Invoke /manage-desktop-flows (list_desktop_flows and list_machine_groups — strictly read-only, do NOT run any desktop flow) to show any RPA flows/machines in this environment.
   - Call list_trigger_emulators and summarize the trigger types FlowAgent knows how to emulate for live end-to-end testing.
```

## What to Expect & Approvals

- **Native MCP confirmation forms (`elicitation/create`):** High-impact tools — `restore_backup`, `delete_flow`, `cancel_all_runs`, `run_desktop_flow`, `delete_connection(confirm: true)`, and `edit_flow` when removing actions/triggers — pop up a **non-bypassable confirmation form** bound to that exact single call. Chat text alone cannot substitute for it, and declining leaves everything untouched.
- **Managed-solution protection:** FlowAgent automatically blocks `update_flow`, `edit_flow`, `disable_flow`, `publish_flow`, and `delete_flow` on managed-solution flows unless an explicit `forceManaged: true` override is approved.
- **Zero disruption to your main lab flows:** Every destructive test runs strictly against the disposable `"Contoso Rollback Safety Test"` clone.

## Verify It Worked

- [ ] `doctor`, `test_connection`, and the `/manage-flows` Health Check completed with clear status tables.
- [ ] `get_flow_context` confirmed your main escalation flow's Dataverse solution membership and unmanaged (`isManaged: false`) state.
- [ ] `restore_backup` rolled back the scratch clone after confirmation and reported **`matchesBackup: true`**, then `delete_flow` cleanly removed `"Contoso Rollback Safety Test"`.
- [ ] `list_desktop_flows`, `list_machine_groups`, and `list_trigger_emulators` reported your environment's RPA inventory and supported trigger emulators cleanly.

## Troubleshooting

- **Client doesn't render MCP forms (`ConfirmationRequired`):** FlowAgent intentionally fails closed when a host client doesn't support MCP elicitation forms (unless an operator sets `PA_CONSENT_MODE=host`). Note the message and verify that nothing was mutated.
- **No desktop flows or machine groups found:** Completely normal in a clean developer/trial environment — you still see how `/manage-desktop-flows` discovers RPA infrastructure when present.

## Next Step

- Section 3 complete! Continue to **[Section 4 · Canvas Apps](../04-canvas-apps/README.md)** → **[Lab 4.1 — Create App & Connect Live Studio Coauthoring](../04-canvas-apps/01-create-app-and-connect-coauthoring.md)** — open its Markdown guide to review the steps and copy the full prompt.
