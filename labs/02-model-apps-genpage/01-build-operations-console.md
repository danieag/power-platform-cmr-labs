# Lab 2.1 — Build the Operations Console Model-Driven App

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~15 min | **Track:** Core | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `model-apps` (`/app-builder`), `power-platform-router`

## Goal

Use `/app-builder` to turn plain-English requirements into a complete,
modern-shell **Contoso Operations Console** Model-Driven App inside solution
`<YOUR_SOLUTION_NAME>` — reusing your 4 Dataverse tables and showcasing forms
with sub-grids, visual grid rendering (`RadialDial`), Choice charts, a
declarative Business Rule, a Business Process Flow, custom SVG table icons, and
persona security roles.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Interactive App Spec authoring (`model-apps` `/app-builder`):** Runs in the main conversation loop, inspects your 4 existing Dataverse tables (or creates them if standalone), and drafts a declarative App Spec JSON under `workspaces/operations-console`.
2. **Wireframes & dry-run plan:** Prints ASCII preview wireframes and a dry-run build plan verbatim in chat for your explicit Plan Mode approval before mutating Dataverse.
3. **Deterministic build (`cds-maker-sdk`):** Deploys adaptive Main forms with related sub-grids, enriched views with `RadialDial` condition score rendering, Choice charts, custom SVG table icons, a declarative **Business Rule** (Estimated Cost > 1,000 requires Approval Justification), an Active linear 4-stage **Business Process Flow**, modern shell (`newLook: true`), and 2 persona security roles — all inside `<YOUR_SOLUTION_NAME>`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 2.1` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the model-apps /app-builder skill in a dedicated local folder under workspaces/operations-console to build a Model-Driven App named "Contoso Operations Console" inside solution <YOUR_SOLUTION_NAME>.

Requirements:
1. Reuse my existing 4 Dataverse tables (<YOUR_PREFIX>_assetcategory, <YOUR_PREFIX>_sitelocation, <YOUR_PREFIX>_equipmentasset, <YOUR_PREFIX>_servicerequest) — or create and seed them from assets/sample-data/standalone-seed-schema.json if I skipped Section 1.
2. Enable the modern shell (newLook: true), meaningful custom SVG table icons for each custom table, and security roles for two personas: "Site Technician" and "Operations Manager".
3. Build adaptive Main forms with related sub-grids (Site Location shows its Equipment Assets & Service Requests; Equipment Asset shows its Service Requests) plus enriched views and Choice-column charts (Assets by Status, Service Requests by Priority).
4. Add custom grid visual rendering (RadialDial) on the Equipment Asset Condition Score column so lists are scannable at a glance.
5. Add a declarative Business Rule on Service Request: when Estimated Cost is greater than 1000, make Approval Justification required and visible; otherwise keep it optional.
6. Add an Active linear Business Process Flow on Service Request with 4 stages: Log (Title, Priority) -> Triage (Triage Complete) -> Repair (Estimated Cost) -> Verify (Repair Verified, Resolution Notes).

Walk me through the interactive preview wireframes and dry-run build plan in chat before deploying, then deploy and verify the live app URL.
```

## What to Expect & Approvals

- `/app-builder` runs interactively in the main chat loop: it renders ASCII **preview wireframes** and a **dry-run build plan** directly in chat and asks for your approval (`EnterPlanMode` / `ExitPlanMode`) before calling the deterministic `cds-maker-sdk` engine.
- Every Business Process Flow stage binds to a real table column (`Triage Complete`, `Repair Verified`, etc.) so Dataverse validates and activates the stage bar cleanly.
- If `RadialDial` preview column rendering is not enabled in your tenant, `/app-builder` skips only that preview setting while deploying everything else cleanly.

## Verify It Worked

- [ ] **Contoso Operations Console** appears inside solution `<YOUR_SOLUTION_NAME>` and opens in the browser with the modern shell (`newLook`).
- [ ] Opening a **Site Location** record shows sub-grids of its **Equipment Assets** and **Service Requests**.
- [ ] Opening a **Service Request** shows the 4-stage **Business Process Flow** bar at the top (`Log → Triage → Repair → Verify`).
- [ ] Entering an **Estimated Cost** above `1000` on a Service Request triggers the **Business Rule** and marks **Approval Justification** required.
- [ ] Two persona security roles (`Site Technician`, `Operations Manager`) were created in the solution.

## Troubleshooting

- **Preview wireframes didn't show up:** Ask the agent to paste the `preview-app.js` output verbatim in chat before approving.
- **Azure CLI token expired:** `model-apps` uses both PAC CLI and Azure CLI (`az account get-access-token`); refresh only the expired session for `<YOUR_ENV_ALIAS>` without wiping other profiles.

## Next Step

- Continue to **[Lab 2.2 — Round-Trip Edit: Command Button & App Branding](02-edit-app-spec-roundtrip.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
