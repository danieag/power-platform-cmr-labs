# Lab 1.1 — Custom Tables, Columns & Choice Sets

> **Section:** 1 · Dataverse | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `dataverse` (`dv-overview`, `dv-metadata`), `power-platform-router`

## Goal

Create the four custom Dataverse tables for **Contoso Equipment & Service Hub**
in dependency-tier order inside solution `<YOUR_SOLUTION_NAME>` using your
custom publisher prefix `<YOUR_PREFIX>`, following the environment-first schema
workflow in `dv-metadata`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Tool selection (`dv-overview`):** Chooses the optimal managed Dataverse surface (Python SDK `PowerPlatform-Dataverse-Client` / Dataverse CLI / Dataverse MCP) — never Node.js or hand-authored XML.
2. **Idempotent schema inspection (`dv-metadata`):** Checks whether any of the 4 tables (`assetcategory`, `sitelocation`, `equipmentasset`, `servicerequest`) already exist before proposing creation.
3. **Tiered table & column authoring (`dv-metadata`):** Creates Tier 0 reference tables first, then Tier 1 (`Equipment Asset`) and Tier 2 (`Service Request`), passing `solution="<YOUR_SOLUTION_NAME>"` on every write and configuring exact Currency, DateOnly, Choice, Memo, and Boolean columns.
4. **Publish & verify:** Publishes the new tables and verifies live logical names and column types via `dataverse data describe` / metadata queries.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 1.1` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (publisher prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the Dataverse dv-overview and dv-metadata skills to create these 4 custom tables in dependency-tier order inside solution <YOUR_SOLUTION_NAME> (check first whether any already exist so creation is idempotent; match the column definitions in assets/sample-data/standalone-seed-schema.json):

- Tier 0: Asset Category (<YOUR_PREFIX>_assetcategory) — Primary Name: Name; columns: Category Code (Text, required), Description (Multiline text), Default Inspection Days (Whole Number).
- Tier 0: Site Location (<YOUR_PREFIX>_sitelocation) — Primary Name: Name; columns: Site Code (Text, required), City (Text), Region (Choice: Nordics, Western Europe, Central Europe, North America), Site Manager Email (Email).
- Tier 1: Equipment Asset (<YOUR_PREFIX>_equipmentasset) — Primary Name: Name; columns: Asset Tag (Text, required), Status (Choice: Active, Needs Service, Under Repair, Retired), Condition Score (Whole Number 0-100), Purchase Cost (Currency), Warranty Expiry (Date Only).
- Tier 2: Service Request (<YOUR_PREFIX>_servicerequest) — Primary Name: Title; columns: Request Code (Text, required), Priority (Choice: Low, Medium, High, Critical), Request Status (Choice: Open, In Triage, In Repair, Resolved), Estimated Cost (Currency), Issue Summary (Multiline text), Approval Justification (Multiline text), Resolution Notes (Multiline text), Triage Complete (Yes/No), Repair Verified (Yes/No).

Show me the proposed table & column plan for approval before writing to Dataverse, pass solution="<YOUR_SOLUTION_NAME>" on every metadata write, and verify the created tables with dataverse data describe or metadata queries.
```

## What to Expect & Approvals

- `dv-overview` selects the right surface (Python SDK `PowerPlatform-Dataverse-Client` / Dataverse CLI / Dataverse MCP) and **never** uses Node.js or hand-written solution XML for Dataverse metadata.
- The agent confirms your target environment, solution unique name, and publisher prefix before creating any tables.
- Notice we added `Approval Justification`, `Triage Complete`, and `Repair Verified` on `Service Request` — Section 2's Business Rule and Business Process Flow will bind directly to these columns!

## Verify It Worked

- [ ] All four custom tables (`<YOUR_PREFIX>_assetcategory`, `<YOUR_PREFIX>_sitelocation`, `<YOUR_PREFIX>_equipmentasset`, `<YOUR_PREFIX>_servicerequest`) exist in `<YOUR_ENV_ALIAS>`.
- [ ] Every table carries your `<YOUR_PREFIX>_` prefix (not `new_`) and appears inside `<YOUR_SOLUTION_NAME>` in Maker Portal.
- [ ] Choice columns (`Region`, `Status`, `Priority`, `Request Status`) and Currency/Date/Boolean columns are present and published.

## Troubleshooting

- **Metadata lock / propagation delay error:** Dataverse can briefly throttle back-to-back metadata writes on newly created tables. Let `dv-metadata` wait a few seconds and retry idempotently — never recreate duplicate tables.
- **Missing Python SDK (`PowerPlatform-Dataverse-Client`):** Approve installing the official PyPI package (`pip install PowerPlatform-Dataverse-Client`) inside a virtual environment or user scope if `dv-metadata` requests it.

## Next Step

- Continue to **[Lab 1.2 — Relationships & Alternate Keys](02-relationships-and-alternate-keys.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
