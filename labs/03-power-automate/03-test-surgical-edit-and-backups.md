# Lab 3.3 — Test Run, Surgical Edit & Backup Safety

> **Section:** 3 · Power Automate | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `power-automate` (`/manage-flows`, `edit_flow`), `power-platform-router`

## Goal

Run your published flow end to end with `/manage-flows` (`run_flow` with
`wait: true`), inspect the real run trace, make a **surgical edit** (`edit_flow`
+ `preview_update` — modifying only one branch without rewriting the whole
definition), and inspect FlowAgent's automatic backup trail (`list_backups`).

## Copy Prompt

> **Shortcut (inside this repo):** type `Next step` or `Run Lab 3.3`.

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the power-automate /manage-flows skill and FlowAgent editing tools on "Contoso Service Request Escalation Summary":

1. Trigger a live test run (run_flow with wait: true) and show me the run duration, every action's status, and the Compose summary output.
2. Preview a surgical edit (preview_update / edit_flow — do NOT rewrite the entire flow from scratch) that adds a Condition or Compose step classifying the escalation severity as "CRITICAL_BUDGET" when the top request's Estimated Cost exceeds 1000, or "STANDARD_REVIEW" otherwise.
3. After my approval, apply the surgical edit, run the flow again with wait: true to verify the new branch succeeds, and run list_backups + a quick flow health check (get_run_history) to show the backup snapshot and 100% pass rate.
```

## What to Expect & Approvals

- FlowAgent lets you inspect the exact JSON diff (`preview_update`) before mutating the live flow.
- Every FlowAgent update automatically saves a backup snapshot (`list_backups` / `restore_backup`), giving makers a built-in safety net.

## Verify It Worked

- [ ] Both the baseline run and the post-edit run finish with status **`Succeeded`**.
- [ ] The new classification action outputs **`CRITICAL_BUDGET`** (since seeded requests `SR-2001`, `SR-2002`, and `SR-2004` exceed `1000`).
- [ ] `list_backups` shows at least one pre-edit backup snapshot available for rollback.

## Troubleshooting

- **Expression syntax error on `edit_flow`:** Ask the agent to verify the expression with FlowAgent's `get_expression_help` tool before retrying `edit_flow`.

## Next Step

- Continue to **[Lab 3.4 — Break It, Diagnose Root Cause & Repair](04-break-diagnose-and-repair-flow.md)** or type `Next step`.
