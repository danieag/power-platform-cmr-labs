# Lab 1.3 — Sample Data & Idempotent Upserts

> **Section:** 1 · Dataverse | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `dataverse` (`dv-data`), `power-platform-router`

## Goal

Load realistic, foreign-key-linked sample records from `assets/sample-data/*.csv`
across all four tables using `dv-data`, associate sample `Contact` records via
the N:N relationship, and prove **idempotent upsert** behavior using the
`Asset Tag` alternate key.

> **3 Ways to Load Demo Data:** This lab tests **Option 1 (Agentic via `dv-data` skill)** below. If you prefer a 1-command CLI script (**Option 2:** `.\scripts\Seed-SampleData.ps1`) or manual Excel/CSV import in Maker Portal (**Option 3:** `assets/sample-data/ContosoEquipmentHub-SampleData.xlsx` or the 4 CSVs), see **[assets/sample-data/README.md](../../assets/sample-data/README.md)**.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Dynamic Choice resolution (`dv-data`):** Reads live `PicklistAttributeMetadata` so Choice labels (`Active`, `Critical`, `Nordics`, etc.) map to your publisher's actual integer values rather than hardcoded numbers.
2. **FK-ordered CSV loading (`dv-data` Python SDK / Dataverse CLI):** Loads `asset-categories.csv` (5 rows) and `site-locations.csv` (5 rows) first, then `equipment-assets.csv` (12 rows) and `service-requests.csv` (8 rows), resolving parent lookups cleanly.
3. **Idempotent Alternate-Key upsert (`dv-data`):** Re-upserts `EQ-1002` by its `assettag` Alternate Key (`Condition Score = 58`) to prove updates never create duplicate records.
4. **N:N record association (`dataverse data associate`):** Associates sample `Contact` records with `EQ-1001` and `EQ-1002` across the `Authorized Operators` relationship.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 1.3` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the Dataverse dv-data skill (Python SDK or Dataverse CLI — never Node.js) to:
1. Load the 4 CSV datasets in foreign-key dependency order from assets/sample-data/:
   - assets/sample-data/asset-categories.csv -> <YOUR_PREFIX>_assetcategory (5 rows)
   - assets/sample-data/site-locations.csv -> <YOUR_PREFIX>_sitelocation (5 rows)
   - assets/sample-data/equipment-assets.csv -> <YOUR_PREFIX>_equipmentasset (12 rows, resolving Category & Site Location lookups and exact Choice integer values dynamically from metadata)
   - assets/sample-data/service-requests.csv -> <YOUR_PREFIX>_servicerequest (8 rows, resolving Equipment Asset & Site Location lookups and Choice values)
2. Use upsert via our Alternate Keys so the load is safe to re-run without duplicates.
3. Demonstrate an idempotent update: re-upsert asset EQ-1002 with Condition Score = 58 and confirm total Equipment Asset count stays 12 (no duplicate created).
4. Create 2 dedicated lab technician Contact records (do NOT link pre-existing Contacts in the environment): Alex Lind (alex.lind@contoso.example, Senior Field Technician - Oslo) and Priya Nair (priya.nair@contoso.example, Safety Calibration Specialist - Oslo), checking by email first so reruns stay idempotent, and associate them with EQ-1001 (Alex Lind) and EQ-1002 (Alex Lind & Priya Nair) through our N:N Authorized Operators relationship (e.g., via dataverse data associate).
Show me the load plan for approval first, then report exact row counts verified from Dataverse.
```

## Alternative Copy Prompt (Fast-Track via Seed-SampleData.ps1)

> **When to use this:** If you imported the bundled unmanaged starter solution (`assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip`) or prefer loading all 30 rows + the 2 dedicated lab technician Contacts (`@contoso.example`) + N:N `Authorized Operators` links in ~15 seconds via our idempotent script instead of running `dv-data` step by step.

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then run our fast-track idempotent seeder script .\scripts\Seed-SampleData.ps1:
1. Run .\scripts\Seed-SampleData.ps1 -CheckOnly first (passing -EnvironmentUrl and -Prefix <YOUR_PREFIX> from my confirmed target) to verify all 4 tables, Active Alternate Keys, Choice options, Lookup navigation properties, and the N:N Authorized Operators relationship without writing anything.
2. Ask my explicit approval to upsert all 30 sample records (5 categories, 5 sites, 12 assets, 8 service requests) PLUS create the 2 dedicated @contoso.example lab technician Contacts (Alex Lind & Priya Nair — leaving existing Contacts untouched) and link them to EQ-1001 and EQ-1002 via N:N Authorized Operators.
3. After my approval, run .\scripts\Seed-SampleData.ps1 -Accept and report the verified live row counts and N:N operator associations so Lab 1.4 passes completely.
```

## What to Expect & Approvals

- `dv-data` (and `Seed-SampleData.ps1`) resolves Choice integer values dynamically from live table metadata instead of hardcoding `100000000` (choice values vary per publisher!).
- Both options create **2 dedicated `@contoso.example` technician Contacts** (`Alex Lind` and `Priya Nair`, checked by email so re-runs never create duplicates) instead of touching pre-existing Contacts in your environment.
- You will approve the data write plan before any records or N:N associations are written.

## Verify It Worked

- [ ] Dataverse contains **5** Asset Categories, **5** Site Locations, **12** Equipment Assets, and **8** Service Requests.
- [ ] Re-running the upsert (or testing `EQ-1002` via Option 1) keeps the total Equipment Asset count at **12** (zero duplicates).
- [ ] Dedicated technician Contacts **Alex Lind** (`alex.lind@contoso.example`) and **Priya Nair** (`priya.nair@contoso.example`) exist and are linked via N:N `Authorized Operators` to `EQ-1001` and `EQ-1002` (3 associations total).
- [ ] Every `Equipment Asset` and `Service Request` record has its parent lookup(s) populated (no orphaned rows).

## Troubleshooting

- **`Alternate key not active` error during upsert:** Check key activation status from Lab 1.2; wait until `Active`, then rerun the idempotent upsert script.
- **`Choice value out of range`:** Ensure the script maps label text (`"Critical"`, `"Nordics"`, etc.) dynamically from `PicklistAttributeMetadata` rather than hardcoded integers.

## Next Step

- Continue to **[Lab 1.4 — FetchXML Analytics & Security Check](04-queries-analytics-and-security.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
