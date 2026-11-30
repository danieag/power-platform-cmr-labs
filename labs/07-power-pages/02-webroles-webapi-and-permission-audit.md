# Lab 7.2 — Web Roles, Dataverse Web API & Permission Grading

> **Section:** 7 · Power Pages | **Time:** ~15 min | **Track:** Extended | **Mode:** Linked
> **Plugins & Skills:** `power-pages` (`/create-webroles`, `/integrate-webapi`, `/audit-permissions`), `power-platform-router`

## Goal

Configure least-privilege **Web Roles** (`/create-webroles`), integrate live
Dataverse CRUD via **Power Pages Web API** (`/integrate-webapi` — using explicit
case-sensitive `Webapi/<table>/fields`, never wildcard `*`), and then run
**`/audit-permissions`** to generate a deterministic **1–5 scored HTML audit
report** across security, usability, and correctness!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Web roles (`power-pages` `/create-webroles`):** Creates least-privilege web roles (separating Authenticated Service Partners from Anonymous visitors).
2. **Least-privilege Web API (`/integrate-webapi`):** Queries exact Dataverse column LogicalNames, writes explicit `Webapi/<table>/fields` site settings (never `*`), generates Table Permissions YAML, and wires CSRF-protected React services.
3. **Deterministic permission grading (`/audit-permissions`):** Compares actual frontend code against YAML permissions and Dataverse metadata, outputting a reproducible 1–5 scored HTML audit report across 3 categories (9 dimensions).

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 7.2` also works as a shortcut).

```text
Inside workspaces/contoso-service-portal (environment <YOUR_ENV_ALIAS>, solution <YOUR_SOLUTION_NAME>, prefix <YOUR_PREFIX>), run the Power Pages data & security integration workflow:

1. Use /create-webroles to confirm/create least-privilege web roles (e.g., "Authenticated Service Partner" for full request submission, keeping Anonymous access read-only or restricted as recommended).
2. Use /integrate-webapi to wire live Power Pages Web API calls (with proper CSRF token handling, explicit least-privilege Webapi/<table>/fields site settings — NEVER wildcard "*" — and matching table permissions YAML) for:
   - <YOUR_PREFIX>_equipmentasset (Read)
   - <YOUR_PREFIX>_sitelocation (Read)
   - <YOUR_PREFIX>_servicerequest (Read, Create, Append/AppendTo with related asset & site)
3. After permissions and Web API services are generated, run /audit-permissions to grade our table permissions configuration across all 3 categories (9 dimensions) and open/summarize the generated HTML audit report. If any major issues are flagged, show me the suggested fixes for approval.
```

## What to Expect & Approvals

- `/integrate-webapi` validates exact Dataverse column LogicalNames (case-sensitive!) before creating site-setting YAML and table-permission YAML via deterministic scripts.
- `/audit-permissions` evaluates your actual React code against your YAML table permissions and Dataverse metadata, catching missing `Append`/`AppendTo`, `$expand` gaps, or over-broad privileges with a reproducible 1–5 score.

## Verify It Worked

- [ ] Site setting YAML files enable Web API with **explicit column lists** (zero `*` wildcards) for your lab tables.
- [ ] Table permission YAML files exist for `Equipment Asset`, `Site Location`, and `Service Request`.
- [ ] `/audit-permissions` produced a scored HTML audit report with any major issues identified and resolved.

## Troubleshooting

- **Missing `Append` / `AppendTo` on lookup save:** Creating a `Service Request` that sets `Equipment Asset` and `Site Location` lookups requires `Append` on `Service Request` and `AppendTo` on the referenced tables — `/audit-permissions` catches this automatically!

## Next Step

- Continue to **[Lab 7.3 — Wire Cloud Flow & AI Data Summarization](03-cloud-flow-and-ai-summarization.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
