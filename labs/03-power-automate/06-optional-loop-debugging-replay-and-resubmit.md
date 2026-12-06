# Lab 3.6 — Optional: `Apply to each` Iteration Debugging, Replay & Resubmit

> **Section:** 3 · Power Automate | **Time:** ~10 min | **Track:** Extended | **Mode:** Optional Bonus
> **Plugins & Skills:** `power-automate` (`/diagnose-flow`, `/debug-flow`, `copy_flow`, `edit_flow`, `get_run_action_repetitions`, `get_run_action_content`, `get_past_trigger_inputs`, `resubmit_run`), `power-platform-router`

## Goal

Master one of Power Automate's biggest real-world pain points — **debugging a single failing iteration inside an `Apply to each` loop** — using FlowAgent's `get_run_action_repetitions(status: "Failed")`, then fixing the expression surgically and replaying the original failed run via **`get_past_trigger_inputs`** and **`resubmit_run`** without losing the original trigger event.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Isolated test clone (`copy_flow` + `edit_flow`):** Clones your healthy `"Contoso Service Request Escalation Summary"` flow into a dedicated sandbox copy (`"Contoso Loop Debug Drill"`) so your Lab 3.2 flow remains untouched, then adds an `Apply_to_each` loop over the queried Service Requests with an inner Compose action that fails on **one specific record** (`SR-2002`).
2. **Iteration-level drill-down (`get_run_action_repetitions` + `get_run_action_content`):** Calls `get_run_action_repetitions` targeting the **inner action inside the loop** (not the `Apply_to_each` container itself!) filtered to `status: "Failed"` — pinpointing the exact failing item index and expression error without clicking through every loop iteration in the designer.
3. **Surgical repair, trigger inspection & resubmit (`edit_flow` + `get_past_trigger_inputs` + `resubmit_run`):** Applies a previewed surgical fix to the inner Compose expression, inspects the original run's trigger envelope with `get_past_trigger_inputs`, and replays that exact failed run via `resubmit_run` to confirm a green **`Succeeded`** run.

## Copy Prompt

> **How to run:** This chapter is **100% optional** — open this guide to see how loop iteration debugging and run resubmission work, then paste the prompt below into your AI agent.

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup). Walk me through FlowAgent's Apply_to_each loop iteration debugging and run-resubmit workflow:

1. Use copy_flow to duplicate "Contoso Service Request Escalation Summary" into a new temporary flow named "Contoso Loop Debug Drill" (keeping the original flow untouched!).
2. After my approval, use edit_flow (with dryRun: true first, then apply) to add an Apply_to_each loop over the List Rows results containing an inner Compose action named "Evaluate_Request_Cost" that intentionally fails ONLY on request SR-2002 — for example:
   @if(equals(items('Apply_to_each')?['<YOUR_PREFIX>_requestnumber'], 'SR-2002'), int('not-a-number'), coalesce(items('Apply_to_each')?['<YOUR_PREFIX>_estimatedcost'], 0))
   Then publish and trigger it with run_flow(wait: true) so we capture a real Failed run where most loop iterations succeed and exactly 1 iteration fails.
3. Now run /diagnose-flow on that failed run ID:
   - Call get_run_action_repetitions on the INNER action "Evaluate_Request_Cost" (not the Apply_to_each container) with status: "Failed" to isolate the exact failing iteration index and error.
   - Fetch the failing inputs/outputs with get_run_action_content (keeping sizes bounded) and inspect the original trigger payload with get_past_trigger_inputs.
4. Show me the surgical edit_flow fix (replacing int('not-a-number') with a safe numeric fallback), apply it after my approval, then call resubmit_run on the original failed run ID (wait/check via get_run_history) to confirm the resubmitted run finishes Succeeded!
5. Ask me at the end whether I want to keep "Contoso Loop Debug Drill" or cleanly remove it via delete_flow (confirmed via the native MCP form).
```

## What to Expect & Approvals

- **Key FlowAgent rule:** `get_run_action_repetitions` must be called with the name of an action **inside** the loop (`Evaluate_Request_Cost`), because the outer `Apply_to_each` container itself has no per-item repetitions.
- **Resubmit policy:** `resubmit_run` replays a past run with its original trigger inputs (Power Automate allows resubmitting self-invoked runs; `get_past_trigger_inputs` shows you the exact trigger envelope used for *"Test with previous run data"*).
- You approve the loop fault injection, the surgical repair, and optional cleanup of the temporary `"Contoso Loop Debug Drill"` flow.

## Verify It Worked

- [ ] `"Contoso Loop Debug Drill"` ran and failed specifically inside `Apply_to_each` while sibling iterations succeeded.
- [ ] `get_run_action_repetitions(action: "Evaluate_Request_Cost", status: "Failed")` pinpointed the exact failing iteration for `SR-2002`.
- [ ] After applying the surgical repair, `resubmit_run` replayed the failed run and finished with status **`Succeeded`**.
- [ ] Your original `"Contoso Service Request Escalation Summary"` flow remained clean and untouched.

## Troubleshooting

- **No `SR-2002` row found (if running standalone without Section 1 seed data):** Ask the agent to trigger the deliberate failure on the 2nd row returned (`equals(iterationIndexes('Apply_to_each'), 1)`) or on a specific account/record name present in your environment.
- **`get_run_action_repetitions` returns empty:** Double-check that the `action` parameter is the **inner** Compose action name (`Evaluate_Request_Cost`), not `Apply_to_each`.

## Next Step

- Continue to optional **[Lab 3.7 — Enterprise Ops: Health Audit, Rollback, Confirmation Forms & Desktop RPA](07-optional-enterprise-ops-rollback-and-rpa.md)**, or return to the Core Track at **[Section 4 · Canvas Apps](../04-canvas-apps/README.md)** → **[Lab 4.1](../04-canvas-apps/01-create-app-and-connect-coauthoring.md)**.
