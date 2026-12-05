# Dataverse — Plugin Capabilities, Tooling & ALM Guide

Dataverse is the **shared relational backbone** behind every app, flow, portal, and agent in these labs. Spend 2–3 minutes scanning **what Microsoft's Dataverse plugin can do across every persona** (builders, analysts, admins, and ALM) and **how MCP, Dataverse CLI, Python SDK, PAC CLI, and Web API divide the work** — click **See details** anytime for deeper tables and commands.

## 1. What the Dataverse Plugin & Its Skills Are Used For

You never have to memorize skill names or CLI flags — just describe what you want in plain English, and **`dv-overview`** automatically chains the right specialist skill:

| Persona / Need | Skills | Real-World Examples |
| --- | --- | --- |
| **Connect & Authenticate** | `dv-connect` | One-step environment setup, MCP registration, shared MSAL auth cache, and switching environments |
| **Build & Customize Schema** | `dv-metadata` | Create/edit tables, columns, local/global choices, 1:N & N:N relationships, alternate keys, public Views, and Main Forms |
| **Query & Analyze Table Data** | `dv-query` | Plain-English table Q&A, server-side SQL & FetchXML aggregations/joins, CSV extracts, pandas DataFrames, and linked ERP/F&O reads |
| **Load & Update Records** | `dv-data` | Record CRUD, idempotent Alternate Key upserts, FK-ordered CSV/Excel imports, bulk `CreateMultiple`, and file/image uploads |
| **Administer Environments** | `dv-admin` | Configure 37 allowlisted PPAC toggles (auditing, plugin trace logs, MCP/Fabric/Work IQ/TDS OrgDB flags, Recycle Bin), schedule/pause bulk-delete jobs, and manage retention |
| **Security & Access** | `dv-security` | Assign Security Roles to users or Service Principal app users (including parallel multi-env grants), manage Business Units, and tenant admin self-elevation |
| **Solutions & ALM** | `dv-solution` | Create publishers & solutions, export Unmanaged/Managed `.zip`, `pac solution unpack`/`pack` for Git PRs, and promote across environments |

> [!TIP] Not Just for Building Tables!
> Even after your app is built, teams use the Dataverse plugin every day to **query live tables in natural language**, **audit org/MCP/Fabric settings**, **clean up test data**, **assign security roles across environments**, and **package Managed solutions for release**.

## 2. How Dataverse Tooling Fits Together (MCP vs. CLI vs. Python vs. Web API)

Microsoft's Dataverse plugin treats **Dataverse MCP**, **Dataverse CLI (`dataverse`)**, **Python SDK (`PowerPlatform-Dataverse-Client`)**, and **PAC CLI (`pac`)** as first-class surfaces and picks whichever fits the job — reserving raw Web API strictly as a last-resort escape hatch.

> [!IMPORTANT] Two Logins Cover Everything
> - **`dataverse auth create`** writes a shared MSAL cache that serves **Dataverse CLI + MCP + Python SDK** together!
> - **`pac auth create`** authenticates **PAC CLI** for `dv-solution`, `dv-admin`, and `dv-security`.
> - Automation scripts always use **Python** (never Node.js/JS).

<details>
<summary>See more: Exact Capabilities & Limits of Every Tool Surface</summary>

| Surface | Shines At | Does NOT Support (Hands Off Automatically) |
| --- | --- | --- |
| **Dataverse MCP Server** | Interactive Q&A (`read_query`), instant schema/record inspection (`describe`, `search`, `search_data`), single/batch CRUD (up to 25 rows/call), basic table & column creation (incl. lookups & local choices), file upload/download | Forms, Views, **global** choices, **N:N** relationships, alternate keys, Solutions, >25-row bulk loads, or SQL `DISTINCT` / `HAVING` / subqueries / `CASE` / date functions |
| **Dataverse CLI (`dataverse`)** | Fast headless one-liners (`data query` OData & SQL, `data count`, `data get/create/update`), N:N `associate`/`disassociate` (`$ref`), Custom API discovery (`api list`/`describe`), and managed `api request` escape hatch | Table/column/form metadata creation (use SDK) or solution ALM (use PAC). *Tip:* SQL mode auto-pluralizes irregular custom table names wrong (`category` → `categorys`); switch to OData `--table <EntitySetName>` if you hit a 404! |
| **Python SDK (`PowerPlatform-Dataverse-Client`)** | Heavy schema builds (`tables.create`, lookups, N:N, alternate keys), Forms/Views (`systemform`/`savedquery`), large bulk writes (`CreateMultiple` / `UpsertMultiple`), **FetchXML server-side aggregates & joins** (`client.query.fetchxml()`), pandas DataFrames (`.to_dataframe()`), OrgDB XML & Recycle Bin admin | Global option sets or unbound actions like `PublishXml` (handled via `dataverse api request`) |
| **PAC CLI (`pac`)** | Solution ALM (`pac solution export`/`import`/`unpack`/`pack`), user/role assignment (`pac admin assign-user`), org column settings (`pac org list-settings`/`update-settings`), bulk delete (`pac data bulk-delete`) & retention, environment management | Record CRUD or table/column metadata creation |
| **Raw OData Web API (`v9.2`)** | Last-resort escape hatch when no managed command exists (unbound actions like `PublishXml`, global option sets) — always preferring `dataverse api request` over hand-rolled HTTP | Requires exact case-sensitive Lookup Navigation Property Names on `@odata.bind` (e.g., `dny_SiteLocationId@odata.bind` — wrong casing returns HTTP 400!) |

</details>

## 3. Querying & Analyzing Data (`dv-query` — SQL, FetchXML & DataFrames)

Always let the **Dataverse server** do filtering, counting, and grouping instead of downloading thousands of rows locally:

- **Quick Q&A & simple filters:** Dataverse MCP `read_query` or `dataverse data query` / `dataverse data count`.
- **Single-table or small cross-table SQL (<5,000 rows):** `client.query.sql()` supports `SELECT DISTINCT`, `TOP`, `INNER`/`LEFT JOIN`, `GROUP BY`, `COUNT`/`SUM`/`AVG`/`MIN`/`MAX`.
- **Complex joins, N:N queries & large aggregates:** **`client.query.fetchxml()`** runs server-side FetchXML with `<link-entity>` and aggregates — and converts straight to a **pandas DataFrame** (`.to_dataframe()`) for CSV exports or notebooks!

<details>
<summary>See more: Copyable Dataverse CLI Query Examples</summary>

```bash
# Count rows on the server without downloading them
dataverse data count --table <YOUR_PREFIX>_equipmentassets

# OData filtered read (always pass the plural EntitySet name to --table)
dataverse data query --table <YOUR_PREFIX>_equipmentassets --select "<YOUR_PREFIX>_assettag,<YOUR_PREFIX>_name,<YOUR_PREFIX>_conditionscore" --top 10 --json

# Quick SQL read (uses singular logical name)
dataverse data query --sql "SELECT TOP 10 name, accountid FROM account" --json
```

</details>

## 4. Environment Admin & Security (`dv-admin` & `dv-security`)

Beyond app building, the Dataverse plugin is a powerful, **safety-gated admin console**:

> [!WARNING] Built-In Admin & Security Guardrails
> - **Hard 37-setting allowlist (`dv-admin`):** Only 37 approved PPAC toggles may be changed (14 org columns via `pac org update-settings`, 17 OrgDB XML flags like `IsMCPEnabled`, `IsLinkToFabricEnabled`, `EnableWorkIQ`, `EnableTDSEndpoint`, plus org Recycle Bin & 2 app-level role toggles) — out-of-scope settings are safely refused.
> - **Bulk delete protection:** Unfiltered `pac data bulk-delete` permanently bypasses the Recycle Bin — the skill refuses to run unless you explicitly confirm **ALL** and the exact table name.
> - **Verify every role grant (`dv-security`):** `pac admin assign-user` can exit `0` even when a user or role wasn't found — `dv-security` always double-checks live `systemuserroles_association` via Dataverse CLI!

<details>
<summary>See more: Common Admin & Security Tasks You Can Prompt</summary>

- **Auditing & diagnostics:** `pac org list-settings --filter audit` (checks Start Auditing, Read Auditing, Retention Days, Plugin Trace Logs — and supports parallel multi-environment checks!).
- **AI & platform OrgDB toggles:** Read or update `IsMCPEnabled`, `SearchAndCopilotIndexMode` (Dataverse Search × M365 Copilot Search), `IsLinkToFabricEnabled`, `EnableWorkIQ`, and `EnableTDSEndpoint`.
- **Default solution enforcement:** Check `enablecanvasappsinsolutionsbydefault` and `enableflowsinsolutionbydefault` so new maker assets land inside solutions automatically.
- **Role assignments & Service Principals:** Grant Security Roles to users or Entra application users (`pac admin assign-user --application-user`), or use **Lab 1.5** to create custom least-privilege roles (`Contoso Field Technician` vs. `Contoso Equipment Manager`) inside `<YOUR_SOLUTION_NAME>`.

</details>

## 5. Solutions, Publishers & ALM (`dv-solution` — Unmanaged vs. Managed)

Every custom table, column, choice, relationship, app, flow, and portal in these labs belongs to **one Unmanaged solution (`<YOUR_SOLUTION_NAME>`)** stamped by **one custom Publisher** (prefix `<YOUR_PREFIX>_`).

> [!IMPORTANT] Unmanaged in Dev → Managed in Test & Production
> Develop in an **Unmanaged solution** so you can iterate freely, then export as **Managed** (`dv-solution` / `pac solution export --managed` in Lab 1.5 & Lab 10.1) so Test/Prod stays locked down and cleanly uninstallable. Unpack `.zip` exports with `pac solution unpack` for clean Git PR diffs!

> [!WARNING] Deleting an Unmanaged Solution Does NOT Delete Its Tables!
> Deleting an *unmanaged* solution wrapper only removes the container — all custom tables, apps, and flows stay behind in the Default solution. That's why **Lab 10.2** ships `scripts/Remove-LabSolution.ps1` (dry-run by default) to remove unmanaged objects in reverse-dependency order while strictly protecting standard tables like `contact` and shared components.

## 6. Relational Schema, Dependency Tiers & Alternate Keys

Our shared **Contoso Equipment & Service Hub** model builds strictly **Parent → Child** so every lookup has an existing target table:
1. **Tier 1 (Parents):** `Asset Category` (`<YOUR_PREFIX>_assetcategory`) & `Site Location` (`<YOUR_PREFIX>_sitelocation`)
2. **Tier 2 (Core):** `Equipment Asset` (`<YOUR_PREFIX>_equipmentasset`) → looks up Category & Site + **N:N `Authorized Operators`** with standard `Contact`
3. **Tier 3 (Child):** `Service Request` (`<YOUR_PREFIX>_servicerequest`) → looks up Equipment Asset & Site Location

> [!TIP] Why Lab 1.2 Adds 4 Alternate Keys Before Loading Data
> Alternate Keys (`Category Code`, `Site Code`, `Asset Tag`, `Request Code`) enable **idempotent upserts** — re-running Lab 1.3 or `scripts/Seed-SampleData.ps1` safely updates existing records instead of creating duplicates! *(Wait ~30–60s until each Alternate Key's async index status reaches `Active` before upserting.)*
