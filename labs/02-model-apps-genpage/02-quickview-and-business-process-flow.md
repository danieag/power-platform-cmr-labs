# Lab 2.2 — Dynamic Equipment QuickView Card & Business Process Flow

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~6 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `model-apps` (`/app-builder` incremental edit), `power-platform-router`

## Goal

Enhance your live **Contoso Operations Console** incrementally by editing your
local `workspaces/operations-console/app-spec.json` and deploying **both
enhancements in one single `--apply --publish`** (avoiding paying `/app-builder`'s
~3.5 min publish floor twice):
1. Embed a **dynamic Equipment QuickView Card** right onto the **Service
   Request** Main form (`formType: "QuickView"` + `forms[].quickViews[]`) —
   whenever you open a Service Request or pick an Equipment Asset, the card
   dynamically displays that asset's live **Asset Tag, Status, Condition Score,
   and Warranty Expiry** inline on the form!
2. Add the **Active 4-stage Business Process Flow** (`Contoso Service Lifecycle`:
   `Log → Triage → Repair → Verify`) across the top of the Service Request form.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Dynamic QuickView Card on the Form (`forms[].quickViews[]`):** Declares a read-only `QuickView` form on `<YOUR_PREFIX>_equipmentasset` and embeds it inside the **Service Request** Main form via the `<YOUR_PREFIX>_equipmentassetid` lookup (100% declarative and idempotent on rebuild — works in every Dataverse environment without JavaScript or fragile raw FormXML).
2. **Guided 4-Stage Process Bar (`businessProcessFlows[]`):** Adds the linear Active BPF (`Log → Triage → Repair → Verify`) to `workspaces/operations-console/app-spec.json`, binding every step to a real column (`<YOUR_PREFIX>_title`, `<YOUR_PREFIX>_priority`, `<YOUR_PREFIX>_triagecomplete`, `<YOUR_PREFIX>_estimatedcost`, `<YOUR_PREFIX>_repairverified`, `<YOUR_PREFIX>_resolutionnotes`).
3. **One Batched Deploy (`--apply --publish --verify`):** Because `build-model-app.js` runs `app-shell`, `finalize sitemap`, and Dataverse `PublishXml` (~3.5 min fixed overhead) on every non-page deploy, applying both spec additions in a single deploy saves ~3.5–4 minutes while automatically reusing all previously built tables, forms, views, and charts.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the prompt below into your AI agent (it updates your local spec, shows the ~10-second dry-run plan for approval, and deploys both enhancements in **one single publish**).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the model-apps /app-builder skill to incrementally update my existing local spec at workspaces/operations-console/app-spec.json and deploy both additions in ONE single --apply --publish --verify run (do NOT overwrite existing views/charts or add businessRules[]):

1. Add a QuickView form (formType: "QuickView") on <YOUR_PREFIX>_equipmentasset named "Equipment Health Card" displaying Asset Tag, Status, Condition Score, and Warranty Expiry, and embed it directly onto the "Operations Service Request" Main form via forms[].quickViews[] bound to <YOUR_PREFIX>_equipmentassetid (label: "Linked Equipment Health").
2. Add an Active linear Business Process Flow named "Contoso Service Lifecycle" on <YOUR_PREFIX>_servicerequest with 4 stages (binding every step to a real column):
   - Log: Title (required), Priority (required)
   - Triage: Triage Complete
   - Repair: Estimated Cost
   - Verify: Repair Verified, Resolution Notes
3. Show me the live dry-run plan for approval, then apply, publish, and verify both enhancements on "Contoso Operations Console".
```

## What to Expect & Approvals

- The live dry-run takes ~10 seconds and confirms all existing tables, views, charts, and forms are reused.
- After one approval click, the single batched deploy creates the QuickView card (~5s), creates and activates the BPF (~2m), and publishes once (~3.5m fixed publish floor) — roughly **2× faster** than deploying them separately!
- *(Want a custom dynamic HTML/React gauge visual directly inside a form field? That's covered cleanly via **PCF** in [Lab 9.1](../09-pro-dev-deep-dives/01-pcf-condition-gauge-control.md), and we'll add a live dynamic **HTML Web Resource widget** inside the app next in Lab 2.3!)*

## Verify It Worked

- [ ] Opening any **Service Request** (for example `SR-2001`) shows the **Linked Equipment Health** QuickView card inline displaying `EQ-1002`'s live Asset Tag, Status, Condition Score, and Warranty Expiry.
- [ ] Switching the **Equipment Asset** lookup on a Service Request dynamically refreshes the card's values immediately.
- [ ] The 4-stage **Contoso Service Lifecycle** Business Process Flow bar (`Log → Triage → Repair → Verify`) renders across the top of the Service Request form and lets you advance stages.

## Troubleshooting

- **BPF already exists from an earlier run:** `/app-builder` detects and reuses `Contoso Service Lifecycle` idempotently without duplicating it.
- **QuickView card doesn't appear right away:** Hard-refresh the app (`Ctrl+F5`) after publish completes so Unified Interface reloads the updated form metadata.

## Next Step

- Continue to **[Lab 2.3 — Command Button, Dynamic HTML Widget & App Branding](03-command-button-html-widget-and-branding.md)** — open its Markdown guide to review the steps and copy its single batched deploy prompt.
