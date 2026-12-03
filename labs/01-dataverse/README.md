# Section 1 · Dataverse: Schema, Relationships, Data & Analytics

Build the shared relational data backbone for **Contoso Equipment & Service
Hub** inside your single unmanaged solution (`<YOUR_SOLUTION_NAME>`) using the
official **Dataverse plugin** (`dv-overview`, `dv-metadata`, `dv-data`,
`dv-query`, `dv-security`).

## Data Model You Will Build

```mermaid
erDiagram
    ASSET_CATEGORY ||--o{ EQUIPMENT_ASSET : "categorizes (1:N)"
    SITE_LOCATION ||--o{ EQUIPMENT_ASSET : "houses (1:N)"
    EQUIPMENT_ASSET ||--o{ SERVICE_REQUEST : "has requests (1:N)"
    SITE_LOCATION ||--o{ SERVICE_REQUEST : "reported at (1:N)"
    EQUIPMENT_ASSET }o--o{ CONTACT : "authorized operators (N:N)"
```

All four custom tables follow strict **dependency-tier order** (Tier 0 → Tier 1
→ Tier 2), include **Alternate Keys** for idempotent upserts, and inherit your
custom publisher prefix (`<YOUR_PREFIX>_`).

## What You'll Build (Visual Preview)

![Contoso Equipment Hub Solution Overview — 4 Custom Dataverse Tables & Contact N:N](../../docs/images/sec01-dataverse-solution-tables.png)

*Unmanaged solution `ContosoEquipmentHub` in Power Apps Maker Portal showing all 4 custom tables (`Asset Category`, `Site Location`, `Equipment Asset`, `Service Request`) plus the `Contact` reference used by the N:N `Authorized Operators` relationship.*

## Required Plugin

- `dataverse` *(opt-in plugin from `danieag/power-platform-cmr-setup`)*

## Fast-Track Alternative

Already comfortable with Dataverse schema creation and want to jump straight to
Apps & Flows? See
[`assets/starter-solution/README.md`](../../assets/starter-solution/README.md)
to import the unmanaged starter solution zip in ~30 seconds, run **Lab 1.3** to
seed sample records, and jump directly to Section 2+.

## Skills You'll Test in This Section

| Installed Skill | What It Does Behind the Scenes |
| --- | --- |
| `dv-overview` | Selects the right Dataverse surface (MCP, Dataverse CLI, or Python SDK — never Node.js or hand-edited solution XML) and enforces casing/prefix safety rules. |
| `dv-metadata` | Authors and publishes custom tables, Choice columns, 1:N lookups, N:N relationships, and Alternate Keys scoped to your single unmanaged solution. |
| `dv-data` | Runs FK-ordered bulk loads from CSV, resolves Choice labels dynamically from metadata, performs idempotent Alternate-Key upserts, and associates N:N records. |
| `dv-query` | Executes server-side FetchXML aggregations (`GROUP BY`, `SUM`, `AVG`), N:N `link-entity` joins, and natural-language Q&A via Dataverse MCP or CLI. |
| `dv-security` | Inspects user security roles, authors least-privilege custom table roles, and verifies every created schema component belongs cleanly to your unmanaged solution. |
| `dv-admin` | Inspects organization governance/audit settings and manages table-level auditing *(Optional Lab 1.5)*. |
| `dv-solution` | Exports managed/unmanaged solution packages and promotes solutions across non-Production environments *(Optional Lab 1.5 & Section 10)*. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [1.1](01-tables-and-columns.md) | Custom Tables, Columns & Choice Sets | ~10 min | `dv-overview`, `dv-metadata` |
| [1.2](02-relationships-and-alternate-keys.md) | 1:N Lookups, N:N Relationships & Alternate Keys | ~10 min | `dv-metadata` |
| [1.3](03-sample-data-and-upserts.md) | Seed Realistic Sample Data & Idempotent Upserts | ~10 min | `dv-data` |
| [1.4](04-queries-analytics-and-security.md) | FetchXML Analytics, Schema Inspection & Security | ~5 min | `dv-query`, `dv-security` |
| [1.5](05-optional-dataverse-deep-dive.md) | *(Optional)* Dataverse Deep Dive: Security Roles, Views/Forms, MCP Q&A, Admin & Managed Export | ~5–15 min | `dv-security`, `dv-metadata`, `dv-query`, `dv-admin`, `dv-solution` |

---

Open **[Lab 1.1 — Custom Tables, Columns & Choice Sets](01-tables-and-columns.md)** to read the step-by-step guide and copy its prompt into your agent.
