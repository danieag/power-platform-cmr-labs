# Lab 3.4 — Break It, Diagnose Root Cause & Repair

> **Section:** 3 · Power Automate | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `power-automate` (`/debug-flow`, `/diagnose-flow`), `power-platform-router`

## Goal

Experience the real power of FlowAgent's diagnostic skills (`/debug-flow` and
`/diagnose-flow`): deliberately introduce a realistic expression defect into a
copy (or temporary edit) of your flow, trigger a real failure, watch FlowAgent
distinguish **root failure** from **cascading skips**, apply a surgical repair,
and confirm the flow runs green again.

## Copy Prompt

> **Shortcut (inside this repo):** type `Next step` or `Run Lab 3.4`.

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then walk me through a controlled Break -> Diagnose -> Repair drill using power-automate /debug-flow and /diagnose-flow on "Contoso Service Request Escalation Summary":

1. Ask my approval to make a deliberate, reversible defect via surgical edit_flow (for example: introduce an invalid expression such as int('not-a-number') or an invalid OData filter field name inside one action so a downstream Compose action is skipped).
2. Run the flow with wait: true so we capture a genuine Failed run ID.
3. Now invoke /diagnose-flow (diagnose_run + get_run_actions + get_run_action_content) on that failed run ID and present a full root-cause diagnosis report separating the Root Failure from Cascading Skips, with confidence level and exact remediation.
4. After my approval, repair the defect cleanly (via surgical edit_flow or restore_backup), re-run with wait: true, and confirm the flow is back to Succeeded.
```

## What to Expect & Approvals

- You approve **two** clean steps: (1) injecting the controlled test fault, and (2) applying the verified fix.
- `/diagnose-flow` maps the full `runAfter` execution graph so you see how FlowAgent pinpoints the single failing root action instead of blaming every skipped downstream step.

## Verify It Worked

- [ ] A real `Failed` run was captured and diagnosed with `diagnose_run` + `get_run_actions`.
- [ ] The diagnostic report clearly separated **Root Failure** from **Cascading Skip** actions and cited the exact expression/parameter error.
- [ ] After applying the repair (or `restore_backup`), a fresh test run finishes **`Succeeded`**.

## Troubleshooting

- **Flow still shows old definition on immediate re-run:** Wait 5 seconds after `edit_flow` before calling `run_flow` so the Power Automate runtime finishes refreshing the published definition.

## Next Step

- Section 3 complete! Continue to **[Section 4 · Canvas Apps](../04-canvas-apps/README.md)** → **[Lab 4.1 — Create App & Connect Live Studio Coauthoring](../04-canvas-apps/01-create-app-and-connect-coauthoring.md)** or type `Next step`.
