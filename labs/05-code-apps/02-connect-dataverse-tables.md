# Lab 5.2 — Connect Lab Dataverse Tables & Build CRUD UI

> **Section:** 5 · Power Apps Code Apps | **Time:** ~10 min | **Track:** Core | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `code-apps-preview` (`/add-dataverse`), `power-platform-router`

## Goal

Run `/add-dataverse` in `workspaces/contoso-equipment-codeapp` to bind your
existing lab Dataverse tables from `<YOUR_SOLUTION_NAME>`, inspect the
generated TypeScript models and services (`src/generated/models/*` &
`src/generated/services/*`), and build an interactive React Fleet & Service
Requests dashboard with live CRUD.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Existing-table codegen (`code-apps-preview` `/add-dataverse`):** Runs `pa app add data-source --connector dataverse --table ...` for all 4 lab tables without duplicating schema.
2. **Generated TypeScript inspection:** Reviews `src/generated/models/*Model.ts` and `src/generated/services/*Service.ts` for exact Choice enums, lookup fields, and formatted values.
3. **React CRUD UI & build gate:** Builds a responsive Fleet & Service Requests dashboard wired to live `getAll`/`create`/`update` service calls and validates `npm run build`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 5.2` also works as a shortcut).

```text
Inside workspaces/contoso-equipment-codeapp (connected to <YOUR_ENV_ALIAS>, solution <YOUR_SOLUTION_NAME>, prefix <YOUR_PREFIX>), use the code-apps-preview /add-dataverse skill (existing tables path — do NOT create duplicate tables):

1. Add my existing Dataverse tables via pa app add data-source --connector dataverse --table:
   - <YOUR_PREFIX>_equipmentasset
   - <YOUR_PREFIX>_servicerequest
   - <YOUR_PREFIX>_sitelocation
   - <YOUR_PREFIX>_assetcategory
2. Inspect the generated TypeScript files under src/generated/models/ and src/generated/services/ (check picklist/choice types, lookup binding fields, and virtual formatted values).
3. Build a clean, responsive React UI in src/ featuring:
   - Top KPI bar (Total Assets, Average Condition Score, Open Requests, Total Estimated Cost).
   - Filterable Equipment Assets grid (filter by Site Location, Category, Status, or search text) with color-coded Condition Score progress bars.
   - A "Service Requests" tab/drawer where users can view requests AND create a new Service Request (or update an existing request's Status/Estimated Cost) directly against Dataverse using the generated services.
4. Run npm run build to confirm zero TypeScript errors and update memory-bank.md.
```

## What to Expect & Approvals

- `/add-dataverse` takes the fast **existing tables** path (`pa app add data-source --connector dataverse --table ...`), generating strongly typed `*Model.ts` and `*Service.ts` files with `create`, `get`, `getAll`, `update`, and `delete`.
- Notice how `/add-dataverse` handles Dataverse picklist/Choice fields and lookup bindings cleanly when inspecting the generated types first.

## Verify It Worked

- [ ] `src/generated/models/` and `src/generated/services/` contain generated TypeScript files for all four lab tables.
- [ ] `npm run build` succeeds with zero TypeScript (`tsc`) or Vite bundle errors.
- [ ] Running locally (or after pushing in Lab 5.5) lists your 12 seeded Equipment Assets and 8 Service Requests.

## Troubleshooting

- **Missing table logical name:** Verify exact lowercase logical names (`<YOUR_PREFIX>_equipmentasset`, etc.) with `dataverse data describe` or from Lab 1.1 before passing `--table`.
- **Standalone learner without Section 1 tables:** Tell `/add-dataverse` to use its **new tables** path with `assets/sample-data/standalone-seed-schema.json`, or bind standard `account` and `contact`.

## Next Step

- Continue to **[Lab 5.3 — Connections, Outlook, Teams & Generic Connectors](03-add-m365-and-generic-connectors.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
