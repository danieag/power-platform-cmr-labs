# Lab 4.4 — Targeted Edit, Accessibility & App Diagnostics

> **Section:** 4 · Canvas Apps | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `canvas-apps` (`/canvas-app` EDIT workflow, `check_accessibility`, `check_app`)

## Goal

Exercise `/canvas-app`'s **EDIT workflow** on an existing populated app: pull
fresh state via `sync_canvas`, make a targeted UI enhancement without breaking
existing bindings or control names, run the built-in **`check_accessibility`**
and **`check_app`** diagnostics, fix any issues found, and publish your Canvas
App inside `<YOUR_SOLUTION_NAME>`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Fresh sync & edit routing (`canvas-apps` `/canvas-app` EDIT):** Runs `sync_canvas` first, then `assess_edit_execution` to choose Direct, Partitioned, or Planned editing while preserving existing control names and live bindings.
2. **Targeted UI enhancement:** Adds quick Status filter pills and an at-risk KPI banner to Screen 1 without disturbing Screen 2 navigation.
3. **Applied-app diagnostics (`check_accessibility` + `check_app`):** Scans the live compiled app for missing `AccessibleLabel`/`TabIndex` attributes and Power Fx warnings, repairs findings, and ends on a green `compile_canvas`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 4.4` also works as a shortcut).

```text
Use the canvas-apps /canvas-app skill (EDIT workflow) on my connected "Contoso Field Check-In" app in workspaces/field-checkin-canvas:

1. Sync current Studio state first (sync_canvas) so we edit fresh .pa.yaml files.
2. Make a targeted edit on Screen 1:
   - Add quick Status filter pills ("All", "Active", "Needs Service", "Under Repair") above the Equipment Assets gallery so technicians can filter assets needing attention in one tap.
   - Add a live summary KPI banner showing the count of filtered assets and how many have Condition Score < 60.
   - Preserve all existing control names, bindings, and Screen 2 navigation.
3. Compile via compile_canvas, then run BOTH check_accessibility and check_app diagnostics against the applied app.
4. Report every accessibility or formula diagnostic found, fix any actionable issues (such as missing AccessibleLabel or TabIndex properties), and finish with a final green compile_canvas.
```

## What to Expect & Approvals

- Unlike CREATE, EDIT calls `assess_edit_execution` to pick Direct, Partitioned, or Planned editing and preserves existing control names so cross-screen references never break.
- `check_accessibility` and `check_app` run specifically during EDIT against the applied app to catch missing `AccessibleLabel`s, contrast/focus problems, and Power Fx warnings.

## Verify It Worked

- [ ] Status filter pills on Screen 1 dynamically filter the gallery (`Needs Service` shows `EQ-1002`, `EQ-1007`, `EQ-1010`).
- [ ] `check_accessibility` and `check_app` were run and any critical accessibility/formula issues were resolved.
- [ ] Final `compile_canvas` succeeded with zero blocking errors.
- [ ] In Power Apps Studio, click **Save** and **Publish** so the finished Canvas App is published inside `<YOUR_SOLUTION_NAME>`.

## Troubleshooting

- **Studio shows a coauthoring merge banner:** Wait for `compile_canvas` to finish before clicking inside Studio; avoid typing in Studio while the agent is actively compiling.

## Next Step

- Section 4 complete! Continue to **[Section 5 · Power Apps Code Apps](../05-code-apps/README.md)** → **[Lab 5.1 — Scaffold, Init & Baseline Push](../05-code-apps/01-scaffold-init-and-baseline-push.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
