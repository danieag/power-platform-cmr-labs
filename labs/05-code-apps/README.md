# Section 5 · Power Apps Code Apps: Full Skill Showcase

Build a modern React + Vite + TypeScript **Contoso Equipment & Dispatch
Portal** using the **`code-apps-preview` plugin** (`pa` CLI) — systematically
exercising **every skill** in the Code Apps plugin: scaffolding, Dataverse CRUD
codegen, connection discovery, M365 connectors, Work IQ Copilot Search, Copilot
Studio invocation, generic connectors, and production deployment.

## Required Plugin & Prerequisites

- `code-apps-preview` *(from `microsoft/power-platform-skills` — requires Git and Node.js 22+; installs `@microsoft/power-apps-cli@^1.3.0` locally in the project)*
- **Solution & Product Boundary Note:**
  - **Code Apps (`pa`, `power.config.json`)** are distinct from **Copilot Managed Runtime Managed Apps (`ms`, `ms.config.json` — covered in Section 6)**.
  - Code App frontend hosting via `pa app push` targets `<YOUR_ENV_ALIAS>` directly (outside Dataverse solution membership), while reading and writing the custom Dataverse tables inside `<YOUR_SOLUTION_NAME>`.

## Standalone Option

If you skipped Section 1, `/add-dataverse` in Lab 5.2 can either create the
tables from `assets/sample-data/standalone-seed-schema.json` or bind to standard
`account` / `contact` tables so you can still exercise every Code App skill.

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [5.1](01-scaffold-init-and-baseline-push.md) | Scaffold, Initialize & Baseline Push | ~10 min | `/create-code-app`, `power-platform-router` |
| [5.2](02-connect-dataverse-tables.md) | Connect Lab Dataverse Tables & Build CRUD UI | ~10 min | `/add-dataverse` |
| [5.3](03-add-m365-and-generic-connectors.md) | Connections, Outlook, Teams & Generic Connectors | ~10 min | `/list-connections`, `/add-datasource`, `/add-office365`, `/add-teams`, `/add-connector` |
| [5.4](04-add-workiq-and-copilot-studio.md) | AI & Agent Integration: Work IQ & Copilot Studio | ~10 min | `/add-workiq`, `/add-mcscopilot` |
| [5.5](05-deploy-and-verify-end-to-end.md) | Production Build, Deploy & Cross-App Verification | ~10 min | `/deploy` |

---

Start with **[Lab 5.1 — Scaffold, Initialize & Baseline Push](01-scaffold-init-and-baseline-push.md)** or type `Run Lab 5.1`.
