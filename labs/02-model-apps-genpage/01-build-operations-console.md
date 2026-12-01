# Lab 2.1 — Plan & Build a Lean Operations Console

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~5 min | **Track:** Core | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `model-apps` (`/app-builder`), `power-platform-router`

## Goal

Start fast with **`/app-builder`** using **two short sequential prompts**:
first generate the **plan and ASCII wireframes only** (so you can review or ask
for a quick tweak before any cloud write), then deploy a **lean, working
Contoso Operations Console** Model-Driven App inside `<YOUR_SOLUTION_NAME>` in
~2–3 minutes — intentionally keeping custom SVG icons, Business Process Flows,
and custom security roles out of this first build so you see a working app
quickly.

> **Why no Business Rules here?** `/app-builder` authors declarative Business Rules via `CreateProcessWithWfomJson`, which is switched off on many trial, demo, and production Dataverse environments (returning HTTP 400 `0x80040216` regardless of how simple the rule is). Skipping `businessRules[]` guarantees a clean, green build everywhere.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Prompt 1 — Plan & Wireframes Only (`model-apps` `/app-builder`):** Inspects your 4 existing Dataverse tables (or proposes creating them from `standalone-seed-schema.json` if standalone), drafts a lean `app-spec.json` under `workspaces/operations-console` (4 Main forms with sub-grids, 4–5 views, 2 Choice charts, modern shell `newLook: true`), lints it, and pastes the ASCII wireframes in chat with **zero cloud writes**.
2. **Review or Tweak:** Approve as-is or ask for a quick change (e.g., rename a view, reorder columns, or add a chart) while the spec is still local.
3. **Prompt 2 — Dry-Run, Deploy & Verify (`cds-maker-sdk`):** Runs dry-run, applies and publishes the lean app into `<YOUR_SOLUTION_NAME>`, verifies all deployed artifacts, and gives you the live app URL (~2–3 minutes total!).

## Copy Prompt

> **How to run:** Run these **two short prompts in order** — review the wireframes after Prompt 1 (make any tweak you like!), then send Prompt 2 to deploy.

### Prompt 1 — Draft Plan & Wireframes Only (No Cloud Writes Yet)

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the model-apps /app-builder skill inside workspaces/operations-console to PLAN ONLY (do NOT deploy yet) a lean Model-Driven App named "Contoso Operations Console" in solution <YOUR_SOLUTION_NAME>:

1. Reuse my existing 4 Dataverse tables (<YOUR_PREFIX>_assetcategory, <YOUR_PREFIX>_sitelocation, <YOUR_PREFIX>_equipmentasset, <YOUR_PREFIX>_servicerequest) — or propose creating/seeding them from assets/sample-data/standalone-seed-schema.json if I skipped Section 1.
2. Keep this first build fast and lean:
   - Modern shell (newLook: true) with default table icons (skip custom SVG table icons for speed).
   - Adaptive Main forms with related sub-grids (Site Location -> Equipment Assets & Service Requests; Equipment Asset -> Service Requests; Asset Category -> Equipment Assets).
   - Clean views for all 4 tables (plus an "Open Service Requests" filtered view) and 2 Choice charts ("Assets by Status" Pie, "Service Requests by Priority" Column).
   - Skip Business Rules, Business Process Flows, custom themes, and custom security roles for now (we will add QuickView, BPF, command buttons, HTML widget, and branding incrementally in Labs 2.2-2.3).
3. Save app-spec.json locally, run lint, and paste the official ASCII whole-app wireframes directly in chat — then STOP so I can review or request a quick tweak before deploying.
```

### Prompt 2 — Approve & Deploy the Lean App

```text
The wireframes and lean App Spec in workspaces/operations-console/app-spec.json look good. Now run the live dry-run plan for "Contoso Operations Console" in <YOUR_ENV_ALIAS> / <YOUR_SOLUTION_NAME>, ask my deployment approval, deploy and publish with verification (--apply --publish --verify), and return the live app URL.
```

## What to Expect & Approvals

- **Prompt 1 makes zero cloud changes** — it finishes quickly with readable ASCII wireframes right in chat so you stay in control.
- **Prompt 2** shows the live dry-run plan (reusing your 4 tables, creating forms/views/charts/app shell) and asks one explicit deployment approval before building and publishing.
- Omitting custom SVG icons (~2m) and BPF (~2m) from this first step cuts initial deployment time roughly in half!

## Verify It Worked

- [ ] **Contoso Operations Console** appears inside solution `<YOUR_SOLUTION_NAME>` and opens in the browser with the modern shell (`newLook`).
- [ ] All 4 tables appear in the left navigation with your seeded records visible in the custom views.
- [ ] Opening a **Site Location** record shows sub-grids of its **Equipment Assets** and **Service Requests**; opening an **Equipment Asset** shows its **Service Requests**.
- [ ] Both charts (**Assets by Status** and **Service Requests by Priority**) render inside the view chart pane.

## Troubleshooting

- **Preview wireframes hidden in a collapsed tool panel:** Ask the agent to paste the `preview-app.js` wireframe output verbatim into chat before sending Prompt 2.
- **Azure CLI token expired:** `model-apps` uses both PAC CLI and Azure CLI (`az account get-access-token`); refresh only the expired session for `<YOUR_ENV_ALIAS>` without clearing other profiles.

## Next Step

- Continue to **[Lab 2.2 — Dynamic Equipment QuickView Card & Business Process Flow](02-quickview-and-business-process-flow.md)** — open its Markdown guide to review the steps and copy its sequential prompts.
