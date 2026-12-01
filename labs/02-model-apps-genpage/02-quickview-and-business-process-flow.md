# Lab 2.2 — Dynamic Equipment QuickView Card & Business Process Flow

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `model-apps` (`/app-builder` incremental edit), `power-platform-router`

## Goal

Enhance your live **Contoso Operations Console** incrementally by editing your
local `workspaces/operations-console/app-spec.json` in **two crisp sequential
prompts** (so existing forms, views, and charts are reused automatically):
1. Embed a **dynamic Equipment QuickView Card** right onto the **Service
   Request** Main form (`formType: "QuickView"` + `forms[].quickViews[]`) —
   whenever you open a Service Request or pick an Equipment Asset, the card
   dynamically displays that asset's live **Asset Tag, Status, Condition Score,
   and Warranty Expiry** inline on the form!
2. Add the **Active 4-stage Business Process Flow** (`Contoso Service Lifecycle`:
   `Log → Triage → Repair → Verify`) across the top of the Service Request form.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Prompt 1 — Dynamic QuickView Card on the Form (`forms[].quickViews[]`):** Declares a read-only `QuickView` form on `<YOUR_PREFIX>_equipmentasset` and embeds it inside the **Service Request** Main form via the `<YOUR_PREFIX>_equipmentassetid` lookup (100% declarative and idempotent on rebuild — works in every Dataverse environment without JavaScript or fragile raw FormXML).
2. **Prompt 2 — Guided 4-Stage Process Bar (`businessProcessFlows[]`):** Adds the linear Active BPF (`Log → Triage → Repair → Verify`) to `workspaces/operations-console/app-spec.json`, binding every step to a real column (`dny_title`, `dny_priority`, `dny_triagecomplete`, `dny_estimatedcost`, `dny_repairverified`, `dny_resolutionnotes`), then applies and verifies the active stage bar.
3. **Why edit local `app-spec.json` directly?** Editing your local spec reuses all previously built forms, views, and charts cleanly without losing `forms[]`/`views[]`/`charts[]` (which `download-model-app.js` does not fully reconstruct).

## Copy Prompt

> **How to run:** Send **Prompt 1** first, verify the dynamic Equipment Card appears on your Service Request form, then send **Prompt 2** to add the 4-stage Business Process Flow.

### Prompt 1 — Add Dynamic Equipment QuickView Card to the Service Request Form

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>), then use the model-apps /app-builder skill to incrementally update my existing local spec at workspaces/operations-console/app-spec.json (do NOT overwrite existing views/charts or add businessRules[]):

1. Add a QuickView form (formType: "QuickView") on <YOUR_PREFIX>_equipmentasset named "Equipment Health Card" displaying Asset Tag, Status, Condition Score, and Warranty Expiry.
2. Embed "Equipment Health Card" directly onto the "Operations Service Request" Main form via forms[].quickViews[] bound to the <YOUR_PREFIX>_equipmentassetid lookup (label: "Linked Equipment Health").
3. Show me the dry-run plan for approval, then apply, publish, and verify the updated form in "Contoso Operations Console".
```

### Prompt 2 — Add the 4-Stage Business Process Flow on Service Request

```text
Now incrementally update workspaces/operations-console/app-spec.json in <YOUR_ENV_ALIAS> / <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>) using model-apps /app-builder to add an Active linear Business Process Flow named "Contoso Service Lifecycle" on <YOUR_PREFIX>_servicerequest with 4 stages (binding every step to a real column):

- Log: Title (required), Priority (required)
- Triage: Triage Complete
- Repair: Estimated Cost
- Verify: Repair Verified, Resolution Notes

Show me the dry-run plan for approval, then apply, publish, and verify the active BPF on "Contoso Operations Console".
```

## What to Expect & Approvals

- **Prompt 1** deploys in ~1–2 minutes and embeds a live, dynamic card directly on the Service Request form — changing the **Equipment Asset** lookup updates the displayed Condition Score, Status, and Warranty Expiry automatically!
- **Prompt 2** creates and activates the BPF (~2 minutes) and provisions its Dataverse backing table (`new_contososervicelifecycle`).
- *(Want a custom dynamic HTML/React gauge visual directly inside a form field? That's covered cleanly via **PCF** in [Lab 9.1](../09-pro-dev-deep-dives/01-pcf-condition-gauge-control.md), and we'll add a live dynamic **HTML Web Resource widget** inside the app next in Lab 2.3!)*

## Verify It Worked

- [ ] Opening any **Service Request** (for example `SR-2001`) shows the **Linked Equipment Health** QuickView card inline displaying `EQ-1002`'s live Asset Tag, Status, Condition Score, and Warranty Expiry.
- [ ] Switching the **Equipment Asset** lookup on a Service Request dynamically refreshes the card's values immediately.
- [ ] The 4-stage **Contoso Service Lifecycle** Business Process Flow bar (`Log → Triage → Repair → Verify`) renders across the top of the Service Request form and lets you advance stages.

## Troubleshooting

- **BPF already exists from an earlier run:** `/app-builder` detects and reuses `Contoso Service Lifecycle` idempotently without duplicating it.
- **QuickView card doesn't appear right away:** Hard-refresh the app (`Ctrl+F5`) after publish completes so Unified Interface reloads the updated form metadata.

## Next Step

- Continue to **[Lab 2.3 — Command Button, Dynamic HTML Widget & App Branding](03-command-button-html-widget-and-branding.md)** — open its Markdown guide to review the steps and copy its sequential prompts.
