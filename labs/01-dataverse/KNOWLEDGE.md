# Dataverse — Knowledge, Tooling & ALM Guide

Dataverse is the **single relational source of truth** shared by every section of these labs. Spend 2 minutes scanning how the tools, solutions, and schema rules fit together — click **See details** whenever you want the deeper reference.

## 1. How Dataverse Tooling Fits Together (MCP vs. CLI vs. Python vs. Web API)

Microsoft's **`dataverse` plugin** (`dv-overview`, `dv-metadata`, `dv-data`, `dv-query`, `dv-security`, `dv-admin`, `dv-solution`) automatically picks the right surface for each job — you don't have to memorize commands, but knowing **why** the agent switches tools makes troubleshooting effortless.

> [!TIP] Why You'll See Multiple Tools Working Together
> - **Dataverse MCP** shines for fast conversational Q&A (`describe`, `read_query`, `search`) and quick record reads/writes.
> - **Dataverse CLI (`dataverse`) / Python SDK / Direct Web API (`v9.2`)** own heavy schema metadata (tables, lookups, N:N, Alternate Keys, FormXML, Views), FetchXML aggregates, and repeatable bulk upserts.
> - **PAC CLI (`pac`)** owns solution packaging (`pac solution export`, `import`, `unpack`, `pack`) and environment/auth management.

<details>
<summary>See more: Tool-by-Tool Capability & When Each One Runs</summary>

| Surface | Best For | Limitations to Know |
| --- | --- | --- |
| **Dataverse MCP Server** | Natural-language Q&A (`read_query`), inspecting table schemas (`describe`), quick single/batch CRUD (`create_record`, `update_record`) | SQL `read_query` has no subqueries, `DISTINCT`, `HAVING`, `CASE`, or `DATEDIFF` — use FetchXML for complex analytics |
| **Dataverse CLI (`dataverse`)** | Authenticated Web API calls (`dataverse api request`), table/column inspection, solution operations, running `Seed-SampleData.ps1` or `Remove-LabSolution.ps1` without Azure CLI | Best for single/scripted API calls; slower than cached Azure CLI tokens for 100+ sequential requests |
| **Python SDK (`PowerPlatform-Dataverse-Client`)** | Complex schema builds (`dv-metadata`), multi-table CSV upserts (`dv-data`), structured metadata scripts | Requires Python + `az login` or Entra credentials |
| **Direct OData Web API (`v9.2`)** | Alternate Key `PATCH` upserts, `ManyToMany` `$ref` associations, `EntityDefinitions` metadata edits, `PublishAllXml`, FormXML/ViewXML updates | Case-sensitive Lookup Navigation Property Names (`@odata.bind`); always query metadata first instead of guessing! |
| **PAC CLI (`pac`)** | `pac auth`, `pac env list`, `pac solution export/import/unpack/pack`, PCF push | Not a data-query tool — pairs with Dataverse MCP/CLI/Web API |

</details>

## 2. Solutions, Publishers & ALM (Unmanaged vs. Managed)

Every custom table, column, choice, relationship, app, flow, and portal you build in this lab lives inside **one Unmanaged solution (`<YOUR_SOLUTION_NAME>`)** tied to **one custom Publisher** (prefix `<YOUR_PREFIX>_`).

> [!IMPORTANT] Unmanaged in Dev → Managed in Test & Production
> Always develop inside an **Unmanaged solution** in Dev so you can iterate freely, then export as **Managed** (`dv-solution` / `pac solution export --managed`) when promoting to Test or Production so downstream environments stay protected and cleanly uninstallable.

> [!WARNING] Deleting an Unmanaged Solution Does NOT Delete Its Tables!
> Deleting an *unmanaged* solution container only removes the folder/wrapper — every custom table, app, and flow stays behind in the Default solution. That's why **Lab 10.2** includes `scripts/Remove-LabSolution.ps1` to remove unmanaged objects safely in reverse-dependency order (while strictly protecting standard tables like `contact` and shared components!).

<details>
<summary>See more: Publishers, Prefixes & Clean Solution Portability</summary>

- **Why a Custom Publisher Matters:** Never use the built-in `Default` solution or `new_` prefix for real work. Your Publisher stamps every custom table (`<YOUR_PREFIX>_equipmentasset`), column (`<YOUR_PREFIX>_conditionscore`), and Choice integer block cleanly so components never collide with other teams.
- **Avoid Hidden `<MissingDependency>` Leaks:** When adding a standard table shell like `contact` into a solution (for our N:N `Authorized Operators` relationship), include only the metadata/subcomponents you actually need — unmanaged exports can otherwise pick up environment-specific dependencies from other installed apps.
- **Source Control (`pac solution unpack`):** Unpacking a `.zip` solution splits monolithic `customizations.xml` into clean per-table and per-component files you can review in Git PRs (covered in **Lab 10.1**).

</details>

## 3. Relational Schema & Dependency Tiers

Our shared **Contoso Equipment & Service Hub** data model is created strictly **Parent → Child** so every Lookup column has a valid target table before it is created:

1. **Tier 1 (Parent Tables):** `Asset Category` (`<YOUR_PREFIX>_assetcategory`) & `Site Location` (`<YOUR_PREFIX>_sitelocation`)
2. **Tier 2 (Core Table):** `Equipment Asset` (`<YOUR_PREFIX>_equipmentasset`) → looks up `Asset Category` & `Site Location`, plus **N:N `Authorized Operators`** with standard `Contact`
3. **Tier 3 (Transactional Table):** `Service Request` (`<YOUR_PREFIX>_servicerequest`) → looks up `Equipment Asset` & `Site Location`

> [!TIP] Logical Names vs. Schema Names vs. EntitySet Names
> In Dataverse APIs and codegen, **Logical Names** are always lowercase (`<YOUR_PREFIX>_equipmentasset`), **EntitySet Names** are pluralized (`<YOUR_PREFIX>_equipmentassets`), and **Lookup Navigation Properties** are case-sensitive! Always inspect live metadata before writing `@odata.bind` payloads.

## 4. Alternate Keys & Idempotent Data Loading

Instead of relying on random GUIDs (which create duplicates if you re-run an import!), Lab 1.2 defines **4 Alternate Keys** (`Category Code`, `Site Code`, `Asset Tag`, `Request Code`). Once an Alternate Key finishes background indexing (`Active`), any `PATCH` to `...assets(<YOUR_PREFIX>_assettag='EQ-1001')` cleanly **creates if missing or updates if existing**.

> [!TIP] Three Ways to Load the 30 Demo Records
> 1. **Agentic (`dv-data` — Lab 1.3):** Best for testing the Dataverse plugin end to end.
> 2. **One-Command Script (`scripts/Seed-SampleData.ps1`):** Fastest idempotent upsert (also seeds 2 dedicated `@contoso.example` technician Contacts & N:N links!).
> 3. **Manual Maker Portal Import:** Upload `assets/sample-data/ContosoEquipmentHub-SampleData.xlsx` or the 4 CSVs in `make.powerapps.com`.

<details>
<summary>See more: Wait for Alternate Keys to Become `Active`</summary>

Creating an Alternate Key kicks off an asynchronous Dataverse SQL index job (`Pending` → `InProgress` → `Active`). Attempting an Alternate Key upsert while the key is still `Pending` fails — wait ~30–60 seconds and verify `EntityKeyIndexStatus = Active` before running Lab 1.3 or `Seed-SampleData.ps1`.

</details>

## 5. Queries, Security Roles & Governance (`dv-query`, `dv-security`, `dv-admin`)

- **Dataverse SQL (`read_query` via MCP):** Fast for straightforward `SELECT`, `WHERE`, `JOIN`, `GROUP BY`, `COUNT`/`SUM`/`AVG`.
- **FetchXML (`dv-query`):** Use whenever you need linked-entity outer joins, date rollups, N:N queries, or advanced aggregations not supported by Dataverse SQL.
- **Table-Scoped Security (`dv-security`):** Every user (and every Power App, Code App, or CMR App) inherits permissions from Dataverse **Security Roles** scoped by Business Unit (User, Business Unit, Parent:Child, or Organization). See **Optional Lab 1.5** to build least-privilege `Field Technician` vs. `Equipment Manager` roles and turn on table-level auditing (`dv-admin`).
