# Lab 2.4 — Edit the Generative Page to Add Specific Data & Actions

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `model-apps` (`/genpage` edit), `power-platform-router`

## Goal

Exercise `/genpage`'s **Edit flow** (`genpage-edit-planner`) to download your
live Generative Page, expand it with **specific additional Dataverse data**
(`Asset Category` health metrics + a "Warranty Expiring in 180 Days" alert
table), and add an interactive **inline Dataverse write action** (one-click
"Advance Status" button on a Service Request) — proving how teams iterate on
Generative Pages safely without starting over.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Download & edit planning (`model-apps` `/genpage` Edit flow + `genpage-edit-planner`):** Pulls the live page source and config, isolates your exact `## Requested Changes`, and presents an edit plan before touching any code.
2. **Schema expansion (`RuntimeTypes.ts`):** Adds `<YOUR_PREFIX>_assetcategory` to the generated DataAPI types alongside your existing tables.
3. **Targeted UI + write action:** Adds the Asset Category condition breakdown, the 180-day Warranty Risk Watchlist, and an inline **Advance Status** DataAPI update button using exact typed Choice values.
4. **Redeploy & verify:** Publishes the updated page back into **Contoso Operations Console** while keeping existing filters, `WhoAmI`, and D3.js charts intact.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 2.4` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the model-apps /genpage skill (Edit flow) to update my existing "Fleet Health & SLA Command Center" Generative Page in "Contoso Operations Console":

Requested changes:
1. Add <YOUR_PREFIX>_assetcategory to the page's data bindings so we can show an "Average Condition Score by Asset Category" breakdown card/chart.
2. Add a dedicated "Warranty Risk Watchlist" section listing Equipment Assets whose Warranty Expiry date is already past or within the next 180 days, showing Asset Tag, Name, Site Location, Condition Score, and Days Until Expiry (highlighted with red/amber Fluent badges).
3. Add an inline action button on each Service Request row ("Advance Status") that updates <YOUR_PREFIX>_requeststatus in Dataverse (Open -> In Triage -> In Repair -> Resolved) via DataAPI, shows a Fluent toast/message feedback, and refreshes the KPIs immediately.
4. Keep the existing Site Location filter, WhoAmI header badge, and D3.js chart intact.

Show me the edit plan for approval before modifying and redeploying the page.
```

## What to Expect & Approvals

- `/genpage` downloads the current page artifacts into your working directory, invokes `genpage-edit-planner`, and shows an explicit `## Requested Changes` edit plan before modifying the `.tsx` file.
- `RuntimeTypes.ts` regenerates cleanly to include `<YOUR_PREFIX>_assetcategory` alongside your existing three tables.
- Notice you can also optionally ask `/genpage` in a follow-up prompt to pull maker-made pages into source control or promote pages to another environment (using `/genpage`'s pull/promote workflows).

## Verify It Worked

- [ ] The **Asset Category** breakdown shows real average condition scores across all 5 categories (`Diagnostic Instruments`, `Safety & Monitoring`, `Industrial Pumps`, `Field Networking`, `Lifting & Rigging`).
- [ ] The **Warranty Risk Watchlist** surfaces assets expiring soon (e.g., `EQ-1002`, `EQ-1003`, `EQ-1005`, `EQ-1007`, `EQ-1010`, `EQ-1012`).
- [ ] Clicking **Advance Status** on an `Open` Service Request (e.g., `SR-2005`) persists the new status (`In Triage`) in Dataverse and survives a full browser reload (`F5`).

## Troubleshooting

- **Shared page warning:** If a Generative Page is referenced by multiple Model-Driven Apps, `/genpage` intentionally pauses to confirm that you want the edit to affect all referencing apps.
- **DataAPI update fails on Choice value:** Ensure the generated code uses the exact Choice numeric value from `RuntimeTypes.ts` rather than a plain string label.

## Next Step

- Section 2 complete! Continue to **[Section 3 · Power Automate](../03-power-automate/README.md)** → **[Lab 3.1 — Discover Environment & Connectors](../03-power-automate/01-discover-environment-and-connectors.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
