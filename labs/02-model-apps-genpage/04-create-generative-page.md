# Lab 2.4 — Create a Data-Bound Generative Page

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `model-apps` (`/genpage`), `power-platform-router`

## Goal

Use the standalone **`/genpage`** skill in **two crisp sequential prompts**
(Plan first → Generate & Deploy second) to build a modern **Fleet Health & SLA
Command Center** Generative Page (React 17 + TypeScript + Fluent UI v9 + D3.js)
inside your existing **Contoso Operations Console** — bound via generated
`RuntimeTypes` (`DataAPI`) directly to your three existing Dataverse tables.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Prompt 1 — Discovery & Plan Mode (`genpage-planner`):** Validates PAC CLI (`> 2.10.0`) & Node 22+, locates your 3 existing tables and **Contoso Operations Console**, initializes `package.json` (`--features charts`) & `genpage.d.ts`, and presents a single-pass page plan in Plan Mode for review or tweaks before generating any React code.
2. **Prompt 2 — Generate, Deploy & Verify (`RuntimeTypes.ts` + `genpage-page-builder`):** Generates type-safe `RuntimeTypes` and a single-file **React 17 + Fluent UI v9 + D3.js** `.tsx` dashboard wired to live `DataAPI`, then deploys and publishes it into **Contoso Operations Console** inside `<YOUR_SOLUTION_NAME>`.

## Copy Prompt

> **How to run:** Send **Prompt 1** to discover your tables and review the page plan first, then send **Prompt 2** once you're happy with the plan to generate and deploy.

### Prompt 1 — Discover Tables & Plan the Generative Page

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then start the model-apps /genpage skill (Create flow, working directory workspaces/fleet-command-center) to PLAN a new Generative Page named "Fleet Health & SLA Command Center" inside my existing "Contoso Operations Console" app in solution <YOUR_SOLUTION_NAME>:

1. Bind via type-safe RuntimeTypes to my existing tables: <YOUR_PREFIX>_equipmentasset, <YOUR_PREFIX>_servicerequest, and <YOUR_PREFIX>_sitelocation (do not create duplicate tables; no connectors, Custom APIs, or built-in Dataverse operations needed).
2. Plan a responsive Fluent UI v9 dashboard with:
   - Header bar with page title, Site Location filter dropdown (filtering every chart and table), and Refresh button.
   - Top KPI strip (Total Assets, Average Condition Score, Open/Critical Requests, Total Estimated Cost).
   - D3.js horizontal bar chart of Service Request count & estimated cost by Site Location.
   - Priority-sorted Service Requests table with Fluent badges, search box, and row click navigation.
3. Present the plan in Plan Mode and wait for my approval before generating code or deploying.
```

### Prompt 2 — Generate, Deploy & Verify the Page

```text
Approve the "Fleet Health & SLA Command Center" plan. Write genpage-plan.md, generate RuntimeTypes and the React 17 + Fluent UI v9 + D3.js page, deploy and publish it into "Contoso Operations Console" inside solution <YOUR_SOLUTION_NAME>, and give me the live app URL to verify.
```

## What to Expect & Approvals

- Splitting planning from generation lets you adjust the chart type, KPI cards, or table columns before codegen starts — and skipping experimental built-in operations keeps planning to **one fast `genpage-planner` pass**. *(Optional pro tip: built-in Dataverse functions like `WhoAmI` / `RetrieveVersion` are behind a default-off experimental flag in `model-apps`; set `GENPAGE_ENABLE_DATAVERSE_OPERATIONS=1` if you ever want to opt into testing them.)*
- Every overlay/dialog inside `/genpage` mounts inside a container `mountNode` (never escaping into the Power Apps designer chrome).

## Verify It Worked

- [ ] **Fleet Health & SLA Command Center** appears in the left navigation sitemap of **Contoso Operations Console**.
- [ ] All four KPI cards display real numbers from your seeded Dataverse records (12 assets, 8 requests, live average condition score).
- [ ] Selecting a Site Location (for example **Oslo Logistics Hub**) filters both the D3.js chart and the Service Requests list dynamically.
- [ ] The page renders cleanly with zero console/runtime errors, and Refresh reloads live data from Dataverse.

## Troubleshooting

- **Page compiles & deploys, then fails to load Dataverse data at runtime (HTTP 400 on `*idname` fields):** `RuntimeTypes.ts` exposes read-only virtual lookup display properties (such as `<YOUR_PREFIX>_sitelocationidname`, `<YOUR_PREFIX>_categoryidname`, or `<YOUR_PREFIX>_equipmentassetidname`), so TypeScript accepts them in `select: [...]` — but Dataverse Web API rejects virtual `*idname` columns inside `$select` with HTTP 400. Per **`model-apps` DataAPI Rule 12**, tell your agent: *"Remove virtual `*idname` lookup fields from `select: [...]`, select `_<lookup>_value` instead, read its display label from `_<lookup>_value@OData.Community.Display.V1.FormattedValue`, and redeploy."* (Also keep `model-apps` updated via `copilot plugin update model-apps@power-platform-skills` and use a strong reasoning model.)
- **PAC CLI version error:** `/genpage` requires PAC CLI `> 2.10.0` (`pac help` check) and Node.js 22+. Re-run `.\Setup.cmd -CheckOnly -Plugins "model-apps" -Prerequisites FromPlugins` from `power-platform-cmr-setup` if needed.
- **Wrong app selected:** Confirm the exact unique name of **Contoso Operations Console** during Phase 1 discovery before approving the plan.

## Next Step

- Continue to **[Lab 2.5 — Edit the Generative Page to Add Specific Data & Actions](05-edit-generative-page-data.md)** — open its Markdown guide to review the steps and copy the full prompt.
