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
- **Path B — Fast-Track Starter Import (~2 minutes):** Import an unmanaged
  starter solution zip (`ContosoEquipmentHub_Starter_Unmanaged.zip`) that
  already contains the `Contoso Lab` publisher (`clab_`), unmanaged solution
  `ContosoEquipmentHub`, all 4 custom tables, columns, Choice sets, 1:N lookups,
  N:N `Authorized Operators` relationship, and 4 Alternate Keys — then run
  [Lab 1.3](../../labs/01-dataverse/03-sample-data-and-upserts.md) to seed the
  CSV sample data and jump straight to any App or Flow section!

---

## How to Import the Starter Solution (When Provided)

If `ContosoEquipmentHub_Starter_Unmanaged.zip` is in this folder (or provided
by your workshop facilitator):

### Option 1 — Ask Your Agent

```text
Import assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip as an unmanaged solution into my selected lab environment <YOUR_ENV_ALIAS> (after my approval) using pac solution import, publish customizations, wait for the 4 alternate keys on clab_assetcategory, clab_sitelocation, clab_equipmentasset, and clab_servicerequest to reach Active status, update .lab-state.json with solutionName="ContosoEquipmentHub" and publisherPrefix="clab", and show me the full personalized Copy Prompt for Lab 1.3 (Sample Data) so I can seed the sample rows and jump straight to Section 2-7.
```

### Option 2 — Manual Import (Maker Portal or PAC CLI)

```powershell
pac solution import --path .\assets\starter-solution\ContosoEquipmentHub_Starter_Unmanaged.zip --publish-changes
```

Or open `make.powerapps.com` → **Solutions** → **Import solution** → select
`ContosoEquipmentHub_Starter_Unmanaged.zip`.

---

## For Workshop Facilitators: Exporting a Clean Reusable Starter Zip

After running **Labs 0.2 + 1.1 + 1.2** once in a clean environment using
publisher `Contoso Lab` (prefix `clab_`) and solution `ContosoEquipmentHub`:

```powershell
pac solution export --name ContosoEquipmentHub --path .\assets\starter-solution\ContosoEquipmentHub_Starter_Unmanaged.zip --managed false
```

*(Keep the starter zip clean — export right after Lab 1.2 before adding
environment-specific apps, flows, or connection references so it imports cleanly
into any learner's environment.)*
