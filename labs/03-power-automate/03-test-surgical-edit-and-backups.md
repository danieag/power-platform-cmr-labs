# Lab 3.3 — Test Run, Surgical Edit & Backup Safety

> **Section:** 3 · Power Automate | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `power-automate` (`/manage-flows`, `edit_flow`), `power-platform-router`

## Goal

Run your published flow end to end with `/manage-flows` (`run_flow` with
`wait: true`), inspect the real run trace, make a **surgical edit** (`edit_flow`
+ `preview_update` — modifying only one branch without rewriting the whole
definition), and inspect FlowAgent's automatic backup trail (`list_backups`).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Live run-and-wait test (`power-automate` `/manage-flows`):** Executes `run_flow` with `wait: true` and prints run duration, per-action status, and the Compose digest output.
2. **Surgical diff preview & edit (`preview_update` + `edit_flow`):** Modifies only the targeted classification branch (`CRITICAL_BUDGET` vs `STANDARD_REVIEW`) without rewriting unrelated flow actions.
3. **Automatic backup & health check (`list_backups` + `get_run_history`):** Confirms FlowAgent saved a pre-edit rollback snapshot and verifies a 100% pass rate on the re-run.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 3.3` also works as a shortcut).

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

- Continue to **[Lab 3.4 — Break It, Diagnose Root Cause & Repair](04-break-diagnose-and-repair-flow.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
