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
4. Associate at least 2 existing Contacts (or create 2 sample technician Contacts first, after asking approval) with EQ-1001 and EQ-1002 through our N:N Authorized Operators relationship (e.g., via dataverse data associate).
Show me the load plan for approval first, then report exact row counts verified from Dataverse.
```

## What to Expect & Approvals

- `dv-data` resolves Choice integer values from live table metadata instead of hardcoding `100000000` (choice values vary per publisher!).
- You will approve the data write plan before records are inserted/upserted.
- If your sandbox environment has no Contacts yet, the agent asks approval before creating 2 sample technician Contacts for the N:N test.

## Verify It Worked

- [ ] Dataverse contains **5** Asset Categories, **5** Site Locations, **12** Equipment Assets, and **8** Service Requests.
- [ ] Re-upserting `EQ-1002` updated its `Condition Score` to `58` while keeping the total asset count at **12**.
- [ ] At least 2 N:N associations exist between `Equipment Asset` and `Contact`.
- [ ] Every `Equipment Asset` and `Service Request` record has its parent lookup(s) populated (no orphaned rows).

## Troubleshooting

- **`Alternate key not active` error during upsert:** Check key activation status from Lab 1.2; wait until `Active`, then rerun the idempotent upsert script.
- **`Choice value out of range`:** Ensure the script maps label text (`"Critical"`, `"Nordics"`, etc.) dynamically from `PicklistAttributeMetadata` rather than hardcoded integers.

## Next Step

- Continue to **[Lab 1.4 — FetchXML Analytics & Security Check](04-queries-analytics-and-security.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
