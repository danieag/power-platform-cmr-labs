# Lab 2.5 — Edit the Generative Page to Add Specific Data & Actions

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `model-apps` (`/genpage` edit), `power-platform-router`

## Goal

Exercise `/genpage`'s **Edit flow** (`genpage-edit-planner`) to download your
live Generative Page, expand it with **specific additional Dataverse data**
(`Asset Category` health metrics + a "Warranty Expiring in 180 Days" watchlist),
and add an interactive **inline Dataverse write action** (one-click "Advance
Status" button on a Service Request) — proving how teams iterate on Generative
Pages safely without starting over.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Download & edit planning (`model-apps` `/genpage` Edit flow + `genpage-edit-planner`):** Pulls the live page source and config into `workspaces/fleet-command-center`, isolates your exact `## Requested Changes`, and presents an edit plan before touching any code.
2. **Schema expansion (`RuntimeTypes.ts`):** Adds `<YOUR_PREFIX>_assetcategory` to the generated DataAPI types alongside your existing tables.
3. **Targeted UI + write action:** Adds the Asset Category Fluent progress-bar card, the 180-day Warranty Risk Watchlist, and an inline **Advance Status** DataAPI update button using exact typed Choice values.
4. **Redeploy & verify:** Publishes the updated page back into **Contoso Operations Console** while keeping existing filters, Refresh button, and D3.js charts intact.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the prompt below into your AI agent (your agent will pause with the edit plan for your approval before redeploying).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the model-apps /genpage skill (Edit flow, working directory workspaces/fleet-command-center) to update my existing "Fleet Health & SLA Command Center" Generative Page in "Contoso Operations Console":

Requested changes:
1. Add <YOUR_PREFIX>_assetcategory to the page's data bindings and render an "Average Condition Score by Asset Category" Fluent progress-bar card (showing category name, asset count, average score, and a Fluent ProgressBar).
2. Add a "Warranty Risk Watchlist" listing Equipment Assets whose Warranty Expiry is already past or within the next 180 days (Asset Tag, Name, Site Location, Condition Score, Days Until Expiry with red/amber Fluent badges).
3. Add an inline "Advance Status" button on each Service Request row that updates <YOUR_PREFIX>_requeststatus in Dataverse (Open -> In Triage -> In Repair -> Resolved) via DataAPI, shows a Fluent feedback toast, and refreshes KPIs immediately.
4. Keep the existing Site Location filter, Refresh button, and D3.js chart intact.

Show me the edit plan for approval before modifying and redeploying the page.
```

## What to Expect & Approvals

- `/genpage` downloads the current page artifacts into your working directory, invokes `genpage-edit-planner`, and shows an explicit `## Requested Changes` edit plan before modifying the `.tsx` file.
- `RuntimeTypes.ts` regenerates cleanly to include `<YOUR_PREFIX>_assetcategory` alongside your existing three tables.

## Verify It Worked

- [ ] The **Asset Category** breakdown shows real average condition scores across all 5 categories (`Diagnostic Instruments`, `Safety & Monitoring`, `Industrial Pumps`, `Field Networking`, `Lifting & Rigging`).
- [ ] The **Warranty Risk Watchlist** surfaces assets expiring soon (e.g., `EQ-1002`, `EQ-1003`, `EQ-1005`, `EQ-1007`, `EQ-1010`, `EQ-1012`).
- [ ] Clicking **Advance Status** on an `Open` Service Request (e.g., `SR-2005`) persists the new status (`In Triage`) in Dataverse and survives a full browser reload (`F5`).

## Troubleshooting

- **HTTP 400 when loading Dataverse data after editing (virtual `*idname` lookup fields in `$select`):** Because `RuntimeTypes.ts` includes read-only virtual lookup name fields (e.g., `<YOUR_PREFIX>_categoryidname`, `<YOUR_PREFIX>_sitelocationidname`, `<YOUR_PREFIX>_equipmentassetidname`), a model can accidentally include them in `select: [...]`, which compiles cleanly but fails at runtime with HTTP 400. Ask your agent to follow **`model-apps` DataAPI Rule 12**: remove `*idname` fields from `select`, select `_<lookup>_value` instead, read `@OData.Community.Display.V1.FormattedValue`, and redeploy.
- **Shared page warning:** If a Generative Page is referenced by multiple Model-Driven Apps, `/genpage` intentionally pauses to confirm that you want the edit to affect all referencing apps.
- **DataAPI update fails on Choice value:** Ensure the generated code uses the exact Choice numeric value from `RuntimeTypes.ts` rather than a plain string label.

## Next Step

- **Optional Bonus:** Try **[Lab 2.6 — Optional Deep Dive: External Connectors, Form-Tab Embeds, Client API Navigation & Copilot Summaries](06-optional-genpage-connectors-navigation-and-ai.md)** to add live MSN Weather, embed a Generative Page inside a Form tab, open a side pane via `Xrm.Navigation.navigateTo`, or enable Copilot Row Summaries.
- **Core Track:** Continue directly to **[Section 3 · Power Automate](../03-power-automate/README.md)** → **[Lab 3.1 — Discover Environment & Connectors](../03-power-automate/01-discover-environment-and-connectors.md)** — open its Markdown guide to review the steps and copy the full prompt.
