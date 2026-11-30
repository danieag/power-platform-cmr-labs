# Lab 4.3 — Generate Multi-Screen Field Check-In Experience

> **Section:** 4 · Canvas Apps | **Time:** ~15 min | **Track:** Core | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `canvas-apps` (`/canvas-app` CREATE workflow)

## Goal

Experience `/canvas-app`'s staged **CREATE workflow** (functionality → screens →
layout → control/data discovery → `.pa.yaml` authoring → live `compile_canvas`):
watch a polished, responsive two-screen **Field Technician Check-In** app
materialize directly inside your open Power Apps Studio window!

## Copy Prompt

> **Shortcut (inside this repo):** type `Next step` or `Run Lab 4.3`.

```text
Use the canvas-apps /canvas-app skill (CREATE workflow) with a dedicated clean YAML-only working directory at workspaces/field-checkin-canvas (containing no non-.pa.yaml files before sync_canvas) to build "Contoso Field Check-In" in my connected Power Apps Studio session.

Experience requirements:
1. Screen 1 (Landing — Asset Directory):
   - Clean header bar with app title, search input (filters by Asset Name or Asset Tag), and Site Location filter dropdown.
   - Responsive gallery bound to our Equipment Assets Dataverse table showing Asset Tag, Name, Status badge, Condition Score, and Warranty Expiry.
   - Clicking an asset selects it and navigates to Screen 2, plus a primary "Log Service Request" button.
2. Screen 2 (Quick Service Request Form):
   - Shows the selected Equipment Asset summary card at the top.
   - Clean form/inputs to submit a new Service Request (Title, Priority, Estimated Cost, Issue Summary) linked to the selected Equipment Asset and its Site Location via Patch() to our Service Requests Dataverse table, with confirmation notification and Back navigation.
3. Follow the full staged CREATE workflow, confirm the design plan with me before writing YAML, and finish with a clean compile_canvas pass.
```

## What to Expect & Approvals

- `/canvas-app` creates a clean dedicated `.pa.yaml` folder (`workspaces/field-checkin-canvas`), calls `sync_canvas`, runs the staged design specialists, presents the plan for your approval, authors `.pa.yaml` files using verified Fluent/Modern control metadata (`list_controls` / `describe_control`), and compiles live via `compile_canvas`.
- Watch your open Power Apps Studio tab — the new screens and controls appear live as `compile_canvas` succeeds!

## Verify It Worked

- [ ] `compile_canvas` completed with **0 blocking errors**.
- [ ] Both screens appear live inside your open Power Apps Studio tab.
- [ ] Clicking **Preview (F5)** in Power Apps Studio displays your seeded Equipment Assets from Dataverse, filters them by search/site, and lets you log a new Service Request.
- [ ] Click **Save** (`Ctrl+S`) in Power Apps Studio to persist the milestone.

## Troubleshooting

- **`sync_canvas` fails because directory has non-YAML files:** Ensure `workspaces/field-checkin-canvas` is completely empty before initial `sync_canvas` (never sync into the repository root).
- **Coauthoring session timed out:** Re-run `/configure-canvas-mcp` (Lab 4.1) with the open Studio URL and keep the browser tab awake.

## Next Step

- Continue to **[Lab 4.4 — Targeted Edit, Accessibility & App Diagnostics](04-edit-screens-and-check-accessibility.md)** or type `Next step`.
