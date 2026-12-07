# Sample Data — 3 Ways to Populate Contoso Equipment & Service Hub

This folder holds the **30 linked demo records** across the 4 relational
Dataverse tables for **Contoso Equipment & Service Hub** (5 Asset Categories,
5 Site Locations, 12 Equipment Assets, and 8 Service Requests).

Because these 4 tables are linked via **1:N lookups** (and an N:N `Authorized
Operators` relationship), data is organized as **one table per file** (4 CSVs,
plus a single convenience multi-sheet Excel workbook) and always loaded in
dependency order:

> **Order:** `1. Asset Category` & `2. Site Location` *(Tier 0)* → `3. Equipment Asset` *(Tier 1)* → `4. Service Request` *(Tier 2)*

Pick whichever loading option fits your workflow best:

| Option | Best For | Files Used | Time |
| --- | --- | --- | --- |
| **Option 1 — Agentic (`dv-data` skill)** | Testing the official Microsoft Dataverse plugin (recommended for Section 1) | 4 CSVs | ~3–5 min |
| **Option 2 — One-Command CLI Script (`Seed-SampleData.ps1`)** | Fast-Track Path B learners who imported the starter solution zip | 4 CSVs | ~15 sec |
| **Option 3 — Manual Maker Portal Import (No CLI / No Agent)** | Makers who prefer uploading via `make.powerapps.com` UI | 4 CSVs or `ContosoEquipmentHub-SampleData.xlsx` | ~3–5 min |

---

## Option 1 — Agentic via `dv-data` Skill (Lab 1.3)

Open **[Lab 1.3 — Sample Data & Idempotent Upserts](../../labs/01-dataverse/03-sample-data-and-upserts.md)**
and paste its Copy Prompt into your AI agent. This tests the official `dv-data`
skill end to end — including dynamic Choice resolution, Alternate Key upserts,
an idempotent update test on `EQ-1002`, and N:N `Contact` associations.

---

## Option 2 — One-Command Fast-Track Seed Script (`Seed-SampleData.ps1`)

No Python SDK setup required — works with either **Azure CLI (`az`)** or
**Dataverse CLI (`dataverse`)**, dynamically resolves your publisher's Choice
integer values and exact case-sensitive lookup & N:N Navigation Property Names,
upserts all 30 rows idempotently via the 4 Alternate Keys, **and creates 2
dedicated lab technician Contacts** (`Alex Lind` / `alex.lind@contoso.example`
and `Priya Nair` / `priya.nair@contoso.example` — never modifying pre-existing
Contacts) linked to `EQ-1001` & `EQ-1002` through N:N `Authorized Operators`
so **Lab 1.4 passes 100%** (safe to re-run anytime with zero duplicates!).

1. **Preview safely first (read-only `-CheckOnly` dry run):**

```powershell
.\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<your-org>.crm.dynamics.com" -Prefix "dny" -CheckOnly
```

*(If `~/.copilot/power-platform-cmr-labs-state.json` exists from Lab 0.1/0.2,
`-EnvironmentUrl` and `-Prefix` are auto-detected — just run
`.\scripts\Seed-SampleData.ps1 -CheckOnly`!)*

2. **Load all 30 records + 2 lab Contacts & N:N links (asks you to type `SEED` before writing):**

```powershell
.\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<your-org>.crm.dynamics.com" -Prefix "dny"
```

*Useful optional flags:*
- `-SkipOperators` — skip creating the 2 `@contoso.example` technician Contacts and N:N links (load only the 30 CSV rows).
- `-AuthMode DataverseCli` or `-AuthMode AzureCli` — choose a specific CLI explicitly (default: `Auto`).
- `-AzureConfigDir <path>` — pass a tenant-isolated Azure CLI profile folder if you use `power-platform-connect`.
- `-Accept` — skip the interactive `SEED` prompt for scripted/automated runs.

---

## Option 3 — Manual Maker Portal Import (Excel Workbook or 4 CSVs)

No CLI or AI agent needed. Download either the single multi-sheet workbook
([`ContosoEquipmentHub-SampleData.xlsx`](ContosoEquipmentHub-SampleData.xlsx))
or the 4 individual CSV files:

1. [`asset-categories.csv`](asset-categories.csv) — **5 rows** *(Tier 0)*
2. [`site-locations.csv`](site-locations.csv) — **5 rows** *(Tier 0)*
3. [`equipment-assets.csv`](equipment-assets.csv) — **12 rows** *(Tier 1)*
4. [`service-requests.csv`](service-requests.csv) — **8 rows** *(Tier 2)*

### Step-by-Step in `make.powerapps.com`

1. Open your lab environment → **Solutions** → **`ContosoEquipmentHub`** → **Tables**.
2. Import the 4 tables **in exact order** (`Asset Category` → `Site Location` → `Equipment Asset` → `Service Request`):
   - Open the table → click **Import** → **Import data from Excel** *(upload `ContosoEquipmentHub-SampleData.xlsx` and pick the matching sheet `1 - Asset Category`, `2 - Site Location`, etc.)* — OR click **Import** → **Import data** → **Text/CSV** and upload the matching `.csv` file.
3. On the **Map columns** screen:
   - Standard columns and Choice labels (`Nordics`, `Active`, `Critical`, `In Triage`, etc.) map automatically by Display Name.
   - **Important for Lookups (Steps 3 & 4):** set lookup resolution to our **Alternate Keys** instead of Name:
     - On **Equipment Asset**: map `Category` (`category_code`) → **`Category Code`**, and `Site Location` (`site_code`) → **`Site Code`**.
     - On **Service Request**: map `Equipment Asset` (`asset_tag`) → **`Asset Tag`**, and `Site Location` (`site_code`) → **`Site Code`**.
4. Wait for each table's import status to show **Success** before importing the next dependent table.

---

## Files in This Folder

| File | Description |
| --- | --- |
| [`ContosoEquipmentHub-SampleData.xlsx`](ContosoEquipmentHub-SampleData.xlsx) | Single 5-sheet Excel workbook (`Instructions` + 4 formatted table tabs) for manual Maker Portal import |
| [`asset-categories.csv`](asset-categories.csv) | Tier 0 — 5 Asset Categories (`CAT-DIAG`, `CAT-SAFE`, `CAT-PUMP`, `CAT-NET`, `CAT-LIFT`) |
| [`site-locations.csv`](site-locations.csv) | Tier 0 — 5 Site Locations (`SITE-OSL`, `SITE-STO`, `SITE-AMS`, `SITE-MUN`, `SITE-SEA`) |
| [`equipment-assets.csv`](equipment-assets.csv) | Tier 1 — 12 Equipment Assets (`EQ-1001`–`EQ-1012`) linked to Categories & Sites |
| [`service-requests.csv`](service-requests.csv) | Tier 2 — 8 Service Requests (`SR-2001`–`SR-2008`) linked to Assets & Sites |
| [`standalone-seed-schema.json`](standalone-seed-schema.json) | Canonical 4-table schema blueprint referenced by Section 1 and standalone tracks |
