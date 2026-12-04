# Section 1 · Dataverse: Schema, Relationships, Data & Analytics

Design and populate the shared relational database for **Contoso Equipment & Service Hub** inside `<YOUR_SOLUTION_NAME>` using natural language with Microsoft's official **Dataverse plugin**.

## Quick Facts

- **Plugin:** `dataverse` *(from `microsoft/power-platform-skills`)*
- **Time:** ~35 min *(or ~5 min if you imported the Path B starter zip and only run Lab 1.3)*
- **What You'll Create:** 4 linked tables (`Asset Category`, `Site Location`, `Equipment Asset`, `Service Request`) + `Contact` N:N operators + 30 seeded records
- **Fast-Track:** Already imported the [starter solution zip](../../assets/starter-solution/README.md)? Skip Labs 1.1–1.2 and start at Lab 1.3!

## What You'll Build (Visual Preview)

![Contoso Equipment Hub Solution Overview — 4 Custom Dataverse Tables & Contact N:N](../../docs/images/sec01-dataverse-solution-tables.png)

## Skills in This Plugin (`dataverse`)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `dv-overview` | Acts as the smart traffic controller — picks the right tool (MCP, CLI, or SDK) and enforces naming safety. | Starting any Dataverse task without worrying which API or CLI command to call. |
| `dv-metadata` | Creates and updates tables, columns, choices, relationships, alternate keys, views, and forms. | Standing up a new business data model or tweaking an existing form or view. |
| `dv-data` | Loads CSV/Excel records, updates rows safely, and avoids duplicates using alternate keys. | Importing demo data, migrating spreadsheets, or updating records in bulk. |
| `dv-query` | Answers plain-English questions, runs aggregations (counts, sums, averages), and joins related tables. | Quick business insights like *"which site has the highest open repair cost?"* |
| `dv-security` | Inspects and builds security roles, table permissions, and user/team access. | Setting up least-privilege roles (e.g., Technician vs. Manager) before go-live. |
| `dv-admin` | Checks environment settings, auditing, retention, and recycle bin governance. | Turning on table auditing or reviewing environment hygiene *(Optional Lab 1.5)*. |
| `dv-solution` | Packages, exports (managed & unmanaged), and promotes solutions between environments. | Moving your finished work from Dev to Test or Production *(Lab 1.5 & Section 10)*. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [1.1](01-tables-and-columns.md) | Custom Tables, Columns & Choice Sets | ~10 min | `dv-overview`, `dv-metadata` |
| [1.2](02-relationships-and-alternate-keys.md) | 1:N Lookups, N:N Relationships & Alternate Keys | ~10 min | `dv-metadata` |
| [1.3](03-sample-data-and-upserts.md) | Seed Realistic Sample Data & Idempotent Upserts | ~10 min | `dv-data` |
| [1.4](04-queries-analytics-and-security.md) | FetchXML Analytics, Schema Inspection & Security | ~5 min | `dv-query`, `dv-security` |
| [1.5](05-optional-dataverse-deep-dive.md) | *(Optional)* Dataverse Deep Dive: Security Roles, Views/Forms, MCP Q&A, Admin & Managed Export | ~5–15 min | `dv-security`, `dv-metadata`, `dv-query`, `dv-admin`, `dv-solution` |

---

Open **[Lab 1.1 — Custom Tables, Columns & Choice Sets](01-tables-and-columns.md)** to begin.
