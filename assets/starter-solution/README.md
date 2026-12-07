# Fast-Track Unmanaged Starter Solution (Optional)

Want to test **Model-Driven Apps + Generative Pages (Section 2)**, **Power
Automate (Section 3)**, **Canvas Apps (Section 4)**, **Code Apps (Section 5)**,
**Copilot Managed Runtime (Section 6)**, or **Power Pages (Section 7)** without
spending ~10 minutes building the 4 Dataverse tables from scratch in Labs 1.1
and 1.2?

You have two paths:

- **Path A — Full Build (Tests the Dataverse plugin):** Complete
  [Lab 0.2](../../labs/00-setup-and-solution/02-create-publisher-and-solution.md)
  and [Section 1 · Dataverse](../../labs/01-dataverse/README.md) (`Labs 1.1–1.4`).
- **Path B — Fast-Track Starter Import (~2 minutes):** Import the bundled
  unmanaged starter solution
  [`ContosoEquipmentHub_Starter_Unmanaged.zip`](ContosoEquipmentHub_Starter_Unmanaged.zip)
  (version `1.0.0.1`, publisher `dny`, prefix `dny_`) which already contains
  unmanaged solution `ContosoEquipmentHub`, all 4 custom tables
  (`dny_assetcategory`, `dny_sitelocation`, `dny_equipmentasset`,
  `dny_servicerequest`), columns, Choice sets, 1:N lookups, N:N `Authorized
  Operators` relationship with `Contact`, and 4 Alternate Keys — then run
  [Lab 1.3](../../labs/01-dataverse/03-sample-data-and-upserts.md) to seed the
  CSV sample data and jump straight to any App or Flow section!

---

## How to Import the Bundled Starter Solution

### Option 1 — Copy Prompt Into Your Agent (Recommended)

```text
Import assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip as an unmanaged solution into my selected lab environment <YOUR_ENV_ALIAS> (after my approval) using pac solution import --publish-changes, wait for the 4 alternate keys on dny_assetcategory, dny_sitelocation, dny_equipmentasset, and dny_servicerequest to reach Active status, update ~/.copilot/power-platform-cmr-labs-state.json with solutionName="ContosoEquipmentHub", publisherName="dny", and publisherPrefix="dny", and show me the full personalized Copy Prompt for Lab 1.3 (Sample Data) so I can seed the sample rows and jump straight to Section 2-7.
```

### Option 2 — Manual Import (PAC CLI or Maker Portal)

```powershell
pac solution import --path .\assets\starter-solution\ContosoEquipmentHub_Starter_Unmanaged.zip --publish-changes
```

Or open `make.powerapps.com` → **Solutions** → **Import solution** → select
`ContosoEquipmentHub_Starter_Unmanaged.zip`. *(After importing, remember to use
Solution `ContosoEquipmentHub` and Prefix `dny` in subsequent lab prompts or in
the interactive web portal top bar.)*

---

## Next: Load the 30 Demo Records (3 Options)

Once the starter solution is imported and its 4 Alternate Keys are `Active`,
populate the 4 tables using whichever option you prefer (see
[`assets/sample-data/README.md`](../sample-data/README.md) for full details):

1. **Option 1 — Agentic (`dv-data` skill):** Run [Lab 1.3](../../labs/01-dataverse/03-sample-data-and-upserts.md) (primary Copy Prompt).
2. **Option 2 — One-command CLI script (~15 sec, includes 2 dedicated `@contoso.example` technician Contacts & N:N links):** Use the **Fast-Track Alternative Copy Prompt** in [Lab 1.3](../../labs/01-dataverse/03-sample-data-and-upserts.md) or run:
   ```powershell
   .\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<your-org>.crm.dynamics.com" -Prefix "dny" -CheckOnly
   .\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<your-org>.crm.dynamics.com" -Prefix "dny"
   ```
3. **Option 3 — Manual Maker Portal import (No CLI):** Upload [`ContosoEquipmentHub-SampleData.xlsx`](../sample-data/ContosoEquipmentHub-SampleData.xlsx) (or the 4 CSVs) under **Tables → Import** in order `1 → 2 → 3 → 4`. *(Note: Maker Portal Excel/CSV import does not populate N:N links — optionally add 2 Contacts under Authorized Operators on `EQ-1001` & `EQ-1002` afterward.)*

---

## What's Inside the Zip

- **Solution:** `ContosoEquipmentHub` (*Contoso Equipment Hub*, Unmanaged, `1.0.0.1`)
- **Publisher:** `dny` (prefix `dny_`, option value prefix `73915`)
- **Custom Tables (4):** `dny_assetcategory`, `dny_sitelocation`, `dny_equipmentasset`, `dny_servicerequest`
- **Relationships:** 4 × 1:N lookups + N:N `dny_AuthorizedOperators` (`dny_equipmentasset` ↔ `contact`)
- **Alternate Keys (4):** `dny_categorycodekey`, `dny_sitecodekey`, `dny_assettagkey`, `dny_requestcodekey`
- **Clean vanilla import:** zero third-party or Dynamics 365 dependencies (`<MissingDependencies />` is empty) so it imports cleanly into any Developer, Sandbox, Trial, or Default Dataverse environment.

---

## For Workshop Facilitators: Exporting a Custom-Prefix Starter Zip

If you prefer a different publisher prefix (for example `clab_`) for your own
organization, run **Labs 0.2 + 1.1 + 1.2** once in a clean environment and
export right after Lab 1.2:

```powershell
pac solution export --name ContosoEquipmentHub --path .\assets\starter-solution\ContosoEquipmentHub_Starter_Unmanaged.zip --managed false
```
