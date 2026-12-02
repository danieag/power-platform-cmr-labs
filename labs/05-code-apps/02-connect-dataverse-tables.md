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
4. **Live Local Play preview (`npm run dev` via `@microsoft/power-apps-vite`):** Starts the local Vite dev server (without pushing to the hosted app yet) and prints the **`Local Play:` URL** so you can interact with your real Dataverse data immediately inside the Power Apps player host.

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
4. Run npm run build to confirm zero TypeScript errors and update memory-bank.md (do NOT push to the hosted app yet).
5. Start the local Vite dev server (npm run dev in the background) so @microsoft/power-apps-vite serves the updated app and power.config.json, then print the exact clickable "Local Play" URL (https://apps.powerapps.com/play/e/<environmentId>/a/local?_localAppUrl=...&_localConnectionUrl=...) so I can preview the live Dataverse UI right now in my signed-in browser.
```

## What to Expect & Approvals

- `/add-dataverse` takes the fast **existing tables** path (`pa app add data-source --connector dataverse --table ...`), generating strongly typed `*Model.ts` and `*Service.ts` files with `create`, `get`, `getAll`, `update`, and `delete`.
- Notice how `/add-dataverse` handles Dataverse picklist/Choice fields and lookup bindings cleanly when inspecting the generated types first.
- **Open the `Local Play:` URL (not bare `http://localhost:5173/` and not the Lab 5.1 hosted link):** Bare `localhost` runs outside the Power Apps SDK host (so Dataverse calls won't authenticate), and the Lab 5.1 hosted URL intentionally stays on the baseline until Lab 5.5. The **`Local Play:` URL** loads your local Vite server inside the real Power Apps host with hot reload and live Dataverse access!
- Open the `Local Play:` URL in the browser profile signed into `<YOUR_ENV_ALIAS>` (avoid unauthenticated embedded preview panes), and keep `npm run dev` running through Labs 5.3–5.4 — `@microsoft/power-apps-vite` hot-reloads UI edits and automatically restarts whenever `power.config.json` changes.

## Verify It Worked

- [ ] `src/generated/models/` and `src/generated/services/` contain generated TypeScript files for all four lab tables.
- [ ] `npm run build` succeeds with zero TypeScript (`tsc`) or Vite bundle errors.
- [ ] Opening the printed **`Local Play:` URL** in your signed-in browser renders the KPI bar, 12 seeded Equipment Assets, and 8 Service Requests live from Dataverse (without pushing to the hosted app yet).

## Troubleshooting

- **Missing table logical name:** Verify exact lowercase logical names (`<YOUR_PREFIX>_equipmentasset`, etc.) with `dataverse data describe` or from Lab 1.1 before passing `--table`.
- **Blank data or SDK host error on `localhost:5173`:** Make sure you opened the full **`Local Play:` URL** (`https://apps.powerapps.com/play/e/.../a/local?_localAppUrl=...&_localConnectionUrl=...`) in the browser profile signed into `<YOUR_ENV_ALIAS>`, not bare `http://localhost:5173/`.
- **Hosted app URL still shows the Vite starter:** That's expected until **Lab 5.5** (`pa app push`); use the **`Local Play:` URL** from `npm run dev` during Labs 5.2–5.4.
- **Standalone learner without Section 1 tables:** Tell `/add-dataverse` to use its **new tables** path with `assets/sample-data/standalone-seed-schema.json`, or bind standard `account` and `contact`.

## Next Step

- Continue to **[Lab 5.3 — Connections, Outlook, Teams & Generic Connectors](03-add-m365-and-generic-connectors.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
