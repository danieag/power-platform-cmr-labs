# Lab 3.4 — Break It, Diagnose Root Cause & Repair

> **Section:** 3 · Power Automate | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `power-automate` (`/debug-flow`, `/diagnose-flow`), `power-platform-router`

## Goal

Experience the real power of FlowAgent's diagnostic skills (`/debug-flow` and
`/diagnose-flow`): deliberately introduce a realistic expression defect into a
copy (or temporary edit) of your flow, trigger a real failure, watch FlowAgent
distinguish **root failure** from **cascading skips**, apply a surgical repair,
and confirm the flow runs green again.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Controlled fault injection (`edit_flow` + `run_flow`):** With your approval, introduces a reversible expression/parameter defect so a live run fails cleanly and leaves downstream actions skipped.
2. **Deep root-cause diagnosis (`power-automate` `/debug-flow` + `/diagnose-flow`):** Runs `diagnose_run`, `get_run_actions`, and `get_run_action_content`, constructing the `runAfter` dependency graph to separate **Root Failure** from **Cascading Skips**.
3. **Surgical repair & verification:** Fixes the exact defect via `edit_flow` (or rolls back via `restore_backup`) and confirms a clean `Succeeded` run.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 3.4` also works as a shortcut).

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

- **Core Track:** Section 3 core complete! Continue directly to **[Section 4 · Canvas Apps](../04-canvas-apps/README.md)** → **[Lab 4.1 — Create App & Connect Live Studio Coauthoring](../04-canvas-apps/01-create-app-and-connect-coauthoring.md)** — open its Markdown guide to review the steps and copy the full prompt.
- **Optional Deep Dives (explore more FlowAgent MCP powers!):**
  - **[Lab 3.5 — Autonomous `/build-flow`, 19 Built-In Templates & Live Entity Resolution](05-optional-templates-build-flow-and-approvals.md)** *(Dataverse webhook or Approval flow with `UpdateOnlyRecord`)*
  - **[Lab 3.6 — `Apply to each` Iteration Debugging, Replay & Resubmit](06-optional-loop-debugging-replay-and-resubmit.md)** *(`get_run_action_repetitions` + `resubmit_run`)*
  - **[Lab 3.7 — Enterprise Ops: Health Audit, Rollback, Confirmation Forms & Desktop RPA](07-optional-enterprise-ops-rollback-and-rpa.md)** *(`doctor`, `copy_flow`, `restore_backup` & `/manage-desktop-flows`)*
