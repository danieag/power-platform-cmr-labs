# Lab 2.3 — Create a Data-Bound Generative Page

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `model-apps` (`/genpage`), `power-platform-router`

## Goal

Use the standalone **`/genpage`** skill to build and deploy a rich, custom
**Fleet Health & SLA Command Center** Generative Page (React 17 + TypeScript +
Fluent UI v9 + D3.js) inside your existing **Contoso Operations Console**
Model-Driven App — bound via generated `RuntimeTypes` (`DataAPI`) to your exact
Dataverse tables **plus** the built-in Dataverse `WhoAmI` function.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Discovery & manifest setup (`model-apps` `/genpage` + `genpage-planner`):** Validates PAC CLI (`> 2.10.0`) & Node 22+, locates your existing tables and **Contoso Operations Console**, and initializes `package.json` + `genpage.d.ts` in `workspaces/fleet-command-center`.
2. **Built-in Dataverse function binding (`genpage-customapi-builder`):** Discovers and wires the built-in `WhoAmI` Dataverse function into `actions.json` for personalized operator context.
3. **Type-safe code generation (`RuntimeTypes.ts` + `genpage-page-builder`):** Generates a single-file **React 17 + TypeScript + Fluent UI v9 + D3.js** `.tsx` page bound via `DataAPI` to `Equipment Asset`, `Service Request`, and `Site Location`.
4. **Deploy & sitemap registration:** Publishes the Generative Page straight into **Contoso Operations Console** inside `<YOUR_SOLUTION_NAME>`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 2.3` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the model-apps /genpage skill (Create flow, working directory under workspaces/fleet-command-center) to create and deploy a new Generative Page named "Fleet Health & SLA Command Center" inside my existing "Contoso Operations Console" Model-Driven App in solution <YOUR_SOLUTION_NAME>.

Data & UI requirements:
1. Bind via type-safe Dataverse RuntimeTypes to my existing tables: <YOUR_PREFIX>_equipmentasset, <YOUR_PREFIX>_servicerequest, and <YOUR_PREFIX>_sitelocation (do not create duplicate tables).
2. Also bind the built-in Dataverse WhoAmI function (via genpage-customapi-builder / actions.json) to display a personalized signed-in operator greeting or user ID badge in the page header.
3. Build a clean, responsive Fluent UI v9 dashboard featuring:
   - Top KPI strip: Total Assets, Average Condition Score, Open/Critical Service Requests, and Total Estimated Repair Cost.
   - Interactive Site Location filter dropdown that filters every chart and table on the page.
   - A D3.js horizontal bar chart showing Service Request count & estimated cost by Site Location.
   - A live Priority-sorted Service Requests table with Fluent status/priority badges and a search box.
4. Present the plan in Plan Mode for my approval before generating code and deploying to the app.
```

## What to Expect & Approvals

- `/genpage` runs its multi-stage pipeline:
  1. `genpage-planner` (discovers your existing tables & Model-Driven App)
  2. `genpage-customapi-builder` (binds the built-in `WhoAmI` Dataverse function into `actions.json`)
  3. Local manifest initialization (`package.json`, `genpage.d.ts`, `RuntimeTypes.ts`)
  4. `genpage-page-builder` (generates a single-file React 17 + Fluent UI v9 + D3.js `.tsx` page)
  5. Deploy + publish into **Contoso Operations Console** inside `<YOUR_SOLUTION_NAME>`.
- You will approve the plan (`EnterPlanMode` / `ExitPlanMode`) before code generation and deployment.

## Verify It Worked

- [ ] **Fleet Health & SLA Command Center** appears in the left navigation sitemap of **Contoso Operations Console**.
- [ ] All four KPI cards display real numbers from your seeded Dataverse records (12 assets, 8 requests, live average condition score).
- [ ] Selecting a Site Location (for example **Oslo Logistics Hub**) filters both the D3.js chart and the Service Requests list dynamically.
- [ ] The page renders cleanly with zero console/runtime errors and shows your `WhoAmI` operator context.

## Troubleshooting

- **PAC CLI version error:** `/genpage` requires PAC CLI `> 2.10.0` (`pac help` check) and Node.js 22+. Re-run `.\Setup.cmd -CheckOnly -Plugins "model-apps" -Prerequisites FromPlugins` from `power-platform-cmr-setup` if needed.
- **Wrong app selected:** Confirm the exact unique name of **Contoso Operations Console** during Phase 1 discovery before approving the plan.

## Next Step

- Continue to **[Lab 2.4 — Edit the Generative Page to Add Specific Data & Actions](04-edit-generative-page-data.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
