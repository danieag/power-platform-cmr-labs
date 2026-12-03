# Lab 1.5 — Optional Dataverse Deep Dive: Security Roles, Forms/Views, MCP Q&A, Admin & Managed Export

> **Section:** 1 · Dataverse | **Time:** ~5–15 min (pick any) | **Track:** Extended | **Mode:** Optional Bonus (Pick Any)
> **Plugins & Skills:** `dataverse` (`dv-security`, `dv-metadata`, `dv-query`, `dv-admin`, `dv-solution`), `power-platform-router`

## Goal

Explore the full breadth of the official **Dataverse plugin** (both **Dataverse
MCP** and **Dataverse CLI / PAC CLI**) beyond basic table creation and seeding.
Run **any one, several, or all** of the five self-contained bonus exercises
below against your existing `<YOUR_SOLUTION_NAME>` tables — covering **custom
security roles**, **editing views & forms**, **natural-language MCP Q&A**,
**environment governance & auditing (`dv-admin`)**, and **managed solution
export & cross-environment promotion (`dv-solution`)**.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Table-scoped security roles (`dv-security` + `dv-metadata`):** Designs and creates two least-privilege custom roles (`Contoso Field Technician` vs. `Contoso Equipment Manager`) with explicit table privileges inside `<YOUR_SOLUTION_NAME>`, plus Business Unit inspection.
2. **Direct View & Form customization (`dv-metadata`):** Edits a Dataverse table's public View columns/sorting and Main Form layout directly through `dv-metadata` — independent of Model-Driven App authoring.
3. **Natural-language Q&A via Dataverse MCP (`dv-query`):** Uses the Dataverse MCP server (`describe`, `read_query`, `search`) and/or Dataverse CLI to answer plain-English operational questions on your tables without writing FetchXML by hand.
4. **Governance & auditing (`dv-admin`):** Inspects organization/audit/recycle-bin settings and optionally enables table-level auditing on `<YOUR_PREFIX>_servicerequest`.
5. **Managed solution export & promotion (`dv-solution`):** Exports `<YOUR_SOLUTION_NAME>` as a **Managed** `.zip` package to `workspaces/alm-export/` and validates or promotes it to a second non-Production environment.

## Copy Prompt

> **How to run:** This chapter is **100% optional** — pick whichever mini-prompts you want to test and copy them one at a time into your AI agent!

### Option 1 — Create Two Table-Scoped Security Roles (`dv-security`)

Build two custom security roles with distinct table permissions across your 4 custom tables inside `<YOUR_SOLUTION_NAME>` (leaving user assignments untouched until you choose to assign someone).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the Dataverse dv-security and dv-metadata skills to:
1. Inspect the environment's root Business Unit and check whether custom security roles named "Contoso Field Technician" or "Contoso Equipment Manager" already exist.
2. Propose a least-privilege table permission matrix for my 4 custom tables (<YOUR_PREFIX>_assetcategory, <YOUR_PREFIX>_sitelocation, <YOUR_PREFIX>_equipmentasset, <YOUR_PREFIX>_servicerequest):
   - "Contoso Field Technician": Organization Read on Asset Category, Site Location, and Equipment Asset (with AppendTo on Site Location and Equipment Asset); Organization Read, Create, Write, and Append on Service Request.
   - "Contoso Equipment Manager": Organization Read, Create, Write, Append, and AppendTo across all 4 custom tables (no Delete).
3. After my explicit approval, create/update both roles inside solution <YOUR_SOLUTION_NAME> (do NOT assign them to any users or teams yet) and verify their exact granted privileges from Dataverse.
```

### Option 2 — Customize a Dataverse View & Main Form Directly (`dv-metadata`)

Edit a table's public View and Main Form directly through `dv-metadata` without needing to run `/app-builder`.

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the Dataverse dv-metadata skill to customize the UI metadata of <YOUR_PREFIX>_equipmentasset:
1. Inspect the existing public views and Main forms on <YOUR_PREFIX>_equipmentasset first.
2. Propose updating the default Active view (or creating a new public view "Equipment Health Overview") to display Asset Tag (<YOUR_PREFIX>_assettag), Name (<YOUR_PREFIX>_name), Status (<YOUR_PREFIX>_status), Condition Score (<YOUR_PREFIX>_conditionscore), Warranty Expiry (<YOUR_PREFIX>_warrantyexpiry), and Site Location (<YOUR_PREFIX>_sitelocationid), sorted by Condition Score ascending.
3. Propose ensuring the default Main form cleanly exposes all core columns (Asset Tag, Name, Category, Site Location, Status, Condition Score, Purchase Cost, Warranty Expiry) in a logical two-column section.
4. Show me the exact plan for approval, apply and publish the customizations inside <YOUR_SOLUTION_NAME>, and verify the published view and form metadata.
```

### Option 3 — Natural-Language Table Q&A via Dataverse MCP & CLI (`dv-query`)

Test conversational data exploration over your tables using the Dataverse MCP server (`describe`, `read_query`, `search`) and/or Dataverse CLI.

```text
Target environment <YOUR_ENV_ALIAS> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active Dataverse MCP server / CLI setup), then use the Dataverse dv-query skill (read-only, preferring the Dataverse MCP tools describe / read_query / search when connected) to answer these natural-language questions against my live tables:
1. "Which equipment assets have a Condition Score below 70, what site are they at, and what is their current Status?"
2. "Show me all open or in-triage Service Requests ordered by Estimated Cost descending, including the linked Asset Tag and Site Location."
3. "Which Site Location currently has the highest total Estimated Cost across all Service Requests?"
Present the answers clearly and briefly note whether each query ran via Dataverse MCP or Dataverse CLI.
```

### Option 4 — Environment Governance & Table Auditing (`dv-admin`)

Inspect organization-level Dataverse settings and optionally enable auditing on `Service Request` so status and cost edits are logged.

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the Dataverse dv-admin skill to:
1. Read-only inspect the organization's current auditing status, recycle bin setting, and key governance flags in <YOUR_ENV_ALIAS>, plus the current IsAuditEnabled setting on <YOUR_PREFIX>_servicerequest and <YOUR_PREFIX>_equipmentasset.
2. Present a short governance summary table and ask my explicit approval before making any change.
3. If I approve, enable table-level auditing on <YOUR_PREFIX>_servicerequest inside <YOUR_SOLUTION_NAME> (leaving organization-wide destructive settings untouched) and verify the updated metadata.
```

### Option 5 — Export as Managed Solution & Cross-Environment Promotion (`dv-solution`)

Package `<YOUR_SOLUTION_NAME>` as a **Managed** `.zip` artifact and walk through promoting it to a second non-Production environment.

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the Dataverse dv-solution skill to:
1. List all components currently inside unmanaged solution <YOUR_SOLUTION_NAME> and check its current version number.
2. Export a Managed solution package (<YOUR_SOLUTION_NAME>_managed.zip) into local gitignored folder workspaces/alm-export/ (asking my approval first) and verify the exported zip exists with its file size and solution.xml version.
3. Ask whether I have a second non-Production target environment (e.g., a Test or Sandbox environment — NEVER Production) to import and verify the Managed solution into. If I provide one and explicitly approve, import <YOUR_SOLUTION_NAME>_managed.zip into that target environment and verify the tables arrive cleanly as Managed components; otherwise summarize the exact promotion command and checklist so I can promote later.
```

## What to Expect & Approvals

- **Every write is approval-gated:** Read-only inspections (Options 1–5 step 1, and all of Option 3) run immediately; creating roles, editing forms/views, toggling auditing, exporting zips, or importing into a second environment always pause for your explicit confirmation first.
- **Safe local exports:** Managed `.zip` files land under gitignored `workspaces/alm-export/` so binary exports are never accidentally committed.
- **No conflict with Section 2:** Any view or security role you create here stays safely inside `<YOUR_SOLUTION_NAME>` and won't collide with **Contoso Operations Console** in Section 2.

## Verify It Worked

- [ ] *(Option 1)* Both custom security roles exist in `<YOUR_SOLUTION_NAME>` with verified least-privilege permissions on your 4 custom tables.
- [ ] *(Option 2)* Your updated View and Main Form on `<YOUR_PREFIX>_equipmentasset` are published and visible in Power Apps Maker Portal.
- [ ] *(Option 3)* Natural-language questions returned accurate live rows from Dataverse MCP or CLI.
- [ ] *(Option 4)* Governance posture was reported and (if approved) auditing on `<YOUR_PREFIX>_servicerequest` verified `IsAuditEnabled = true`.
- [ ] *(Option 5)* `workspaces/alm-export/<YOUR_SOLUTION_NAME>_managed.zip` was exported cleanly (and optionally imported into a second non-Production environment).

## Troubleshooting

- **Dataverse MCP server not connected for Option 3:** `dv-query` seamlessly falls back to Dataverse CLI (`dataverse`) or Python SDK; to enable MCP, verify your Dataverse MCP server is enabled under **Customize → Installed** or `.mcp.json`.
- **Managed import fails on missing dependency in target environment:** Ensure all 4 tables, relationships, and referenced components are included in `<YOUR_SOLUTION_NAME>` before exporting, and never import into a Production environment during labs.

## Next Step

- Continue to **[Section 2 · Model-Driven Apps & Generative Pages](../02-model-apps-genpage/README.md)** → **[Lab 2.1 — Build the Operations Console](../02-model-apps-genpage/01-build-operations-console.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
