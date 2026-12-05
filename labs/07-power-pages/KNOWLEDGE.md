# Power Pages — Knowledge & Security Guide

Power Pages builds **external-facing websites** (for vendors, partners, or customers) directly on top of Dataverse. Because external users aren't internal employees, **explicit role security and field-level Web API controls** are the heart of every chapter in Section 7.

## 1. Modern React SPA Portals in Your Solution

Instead of legacy Liquid templates, the **`power-pages` plugin** (`/create-site` + `/setup-solution`) scaffolds a modern **React + Vite Single Page Application** packaged cleanly inside `<YOUR_SOLUTION_NAME>` alongside your tables, Model-Driven App, Flows, Canvas App, and Code App.

> [!TIP] One Source of Truth — Internal + External
> A vendor submitting a service request on your Power Pages portal writes straight into `<YOUR_PREFIX>_servicerequest` — appearing instantaneously in your internal Operations Console (Section 2), Code App (Section 5), and CMR App (Section 6)!

## 2. External Security Model: Web Roles & Table Permissions (1–5 Grading)

Power Pages **blocks all Dataverse access by default** until you explicitly grant it through two linked layers:
- **Web Roles (`/create-webroles`):** Named personas (e.g., *Anonymous Users*, *Authenticated Users*, or custom *Verified Vendors*).
- **Table Permissions (`table-permissions-architect`):** Scoped CRUD grants (**Global**, **Contact**, **Account**, or **Parent**) assigned to specific Web Roles.

> [!IMPORTANT] Deterministic 1–5 Security Grading (`/audit-permissions`)
> Never guess whether your external portal leaks data! Lab 7.2 runs `/audit-permissions`, which deterministically grades your Table Permissions and Web API configuration on a **1–5 scale** and flags over-broad scopes (like Anonymous write/delete or Global read on private tables) before launch.

<details>
<summary>See more: Choosing the Right Table Permission Scope</summary>

| Scope | What External Users Can See | Typical Lab Example |
| --- | --- | --- |
| **Global** | Every record in the table | Public read-only catalog (`Asset Category`, `Site Location`) |
| **Contact** | Only records linked to the signed-in user's `Contact` | Vendor viewing only their own submitted `Service Requests` |
| **Account** | Only records linked to the user's parent company `Account` | B2B partner portal sharing requests across one vendor org |
| **Parent** | Inherits access from a parent Table Permission relationship | Child records linked to an already-authorized parent record |

</details>

## 3. Least-Privilege Dataverse Web API & CSRF Protection

Exposing a table to your React frontend requires **two explicit site settings** (configured safely by `webapi-settings-architect`):
- `Webapi/<table>/enabled = true`
- `Webapi/<table>/fields = <exact,case-sensitive,logical,names>`

> [!WARNING] Never Use Wildcard `*` in `Webapi/<table>/fields`
> Exposing `*` leaks internal/audit/cost columns to external browsers. Always list only the exact lowercase Dataverse LogicalNames your UI needs — and always include the `/_layout/tokenhtml` CSRF anti-forgery token header on `POST`/`PATCH`/`DELETE` calls (handled automatically by the `webapi-integration` API client).

## 4. Cloud Flows & Generative AI Data Summarization

- **Power Pages Cloud Flows (`/add-cloud-flow`):** Securely invoke server-side Power Automate flows (such as your Section 3 escalation flow) from portal actions without exposing flow URLs or secrets to the browser.
- **Generative AI Data Summarization (`/add-ai-webapi`):** Wire Power Pages' built-in `/_api/summarization/data/v1.0/<entitySet>(<id>)` endpoint backed by maker-defined prompt site settings (`Summarization/Data/Enable`, `Summarization/prompt/<identifier>`) so vendors or technicians get instant AI summaries right on record pages.

## 5. Pre-Launch Security & Runtime Verification Pipeline

Before activating any external portal, Section 7 runs the full production hardening sequence:
1. **`/scan-code` & `/security-review`** — static checks for XSS, leaked secrets, and missing CSRF/permission guards.
2. **`/deploy-site` & `/activate-site`** — uploads site YAML/assets into `<YOUR_SOLUTION_NAME>` and brings the portal live.
3. **`/test-site`** — automated Playwright runtime verification against the live site!
