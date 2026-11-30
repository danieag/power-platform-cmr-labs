# Section 7 · Power Pages External Portal

Build an external-facing **Contoso Vendor & Service Portal** React SPA hosted on
Power Pages and packaged inside your single solution `<YOUR_SOLUTION_NAME>` —
exercising the full **`power-pages` plugin** lifecycle: design & scaffolding,
least-privilege Web API & Table Permissions, deterministic permission grading,
Cloud Flow & Generative AI Summarization integration, security review,
deployment, activation, and automated Playwright verification.

## Required Plugin & Prerequisites

- `power-pages` *(from `microsoft/power-platform-skills` — requires Git, Node.js, .NET 10 SDK, PAC CLI > 2.10.0, Azure CLI)*
- Power Pages website provisioning privileges in `<YOUR_ENV_ALIAS>`.

## Standalone Option

If you skipped Section 1, `/setup-datamodel` + `/add-sample-data` in the
`power-pages` plugin can create and seed the Dataverse tables directly from
`assets/sample-data/standalone-seed-schema.json`.

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [7.1](01-scaffold-portal-and-solution.md) | Scaffold SPA Portal & Package in Solution | ~15 min | `/create-site`, `/setup-solution` |
| [7.2](02-webroles-webapi-and-permission-audit.md) | Web Roles, Dataverse Web API & Permission Grading | ~15 min | `/create-webroles`, `/integrate-webapi`, `/audit-permissions` |
| [7.3](03-cloud-flow-and-ai-summarization.md) | Wire Cloud Flow & AI Data Summarization | ~10 min | `/deploy-site`, `/add-cloud-flow`, `/add-ai-webapi` |
| [7.4](04-security-review-deploy-and-test.md) | Security Review, Deploy, Activate & Runtime Test | ~10 min | `/scan-code`, `/security-review`, `/deploy-site`, `/activate-site`, `/test-site` |

---

Start with **[Lab 7.1 — Scaffold SPA Portal & Package in Solution](01-scaffold-portal-and-solution.md)** or type `Run Lab 7.1`.
