# Section 5 · Power Apps Code Apps: Full Skill Showcase

Build a modern React + Vite + TypeScript **Contoso Equipment & Dispatch
Portal** using the **`code-apps-preview` plugin** (`pa` CLI) — systematically
exercising **every skill** in the Code Apps plugin: scaffolding, Dataverse CRUD
codegen, connection discovery, M365 connectors, Work IQ Copilot Search, Copilot
Studio invocation, generic connectors, and production deployment.

## What You'll Build (Visual Preview)

![Contoso Equipment Portal — Live Dataverse KPI Bar, Filterable Equipment Assets Grid & Office 365 Profile Badge (Labs 5.2–5.3)](../../docs/images/sec05-code-app-equipment-assets-dashboard.png)
![Service Requests CRUD — Log New Service Requests Against Dataverse & Notify via Outlook or Teams (Labs 5.2–5.3)](../../docs/images/sec05-code-app-service-requests-crud.png)
![Ask Work IQ Slide-Out Panel — M365 Copilot MCP Search for Equipment Manuals, Maintenance Notes & Warranties (Lab 5.4)](../../docs/images/sec05-code-app-ask-workiq-panel.png)
![First-Launch Connector Consent — Outlook, Teams, Office 365 Users & Work IQ Copilot MCP Wired Inside the Power Apps Host (Lab 5.5)](../../docs/images/sec05-code-app-connector-consent.png)
![Optional Lab 5.6 — Light Mode, Click-to-Filter Fleet Insights Charts, Export CSV & Impeccable Visual Craft Pass](../../docs/images/sec05-lab56-impeccable-polished-light-mode.png)
![Optional Lab 5.6 — Slide-Over Asset Inspector Drawer with Warranty Countdown & Linked Service Request History](../../docs/images/sec05-lab56-asset-inspector-drawer.png)

## Required Plugin & Prerequisites

- `code-apps-preview` *(from `microsoft/power-platform-skills` — requires Git and Node.js 22+; installs `@microsoft/power-apps-cli@^1.3.0` locally in the project)*
- **Solution & Product Boundary Note:**
  - **Code Apps (`pa`, `power.config.json`)** are distinct from **Copilot Managed Runtime Managed Apps (`ms`, `ms.config.json` — covered in Section 6)**.
  - Unlike Managed Apps (`ms`), **Power Apps Code Apps *do* support Dataverse solution membership:** passing **`--solution-id <solution-guid>`** (the Dataverse `solutionid` GUID of `<YOUR_SOLUTION_NAME>`) to `pa app push` adds the Code App directly into `<YOUR_SOLUTION_NAME>` instead of dropping it into your Default/preferred solution!
- **Live Local Preview Loop (Labs 5.2–5.4):**
  - Lab 5.1 pushes the blank Vite template once to verify hosting and solution membership; during Labs **5.2, 5.3, and 5.4**, you don't push unfinished builds to the hosted app.
  - Instead, the Vite template includes **`@microsoft/power-apps-vite`**, so running **`npm run dev`** prints a clickable **`Local Play:` URL** (`https://apps.powerapps.com/play/e/<environmentId>/a/local?_localAppUrl=...&_localConnectionUrl=...`). Opening that URL in the browser profile signed into `<YOUR_ENV_ALIAS>` renders your local app **inside the real Power Apps host** with hot reload and live Dataverse/M365/Work IQ connectors — and auto-restarts whenever `power.config.json` gains a new connector!

## Standalone Option

If you skipped Section 1, `/add-dataverse` in Lab 5.2 can either create the
tables from `assets/sample-data/standalone-seed-schema.json` or bind to standard
`account` / `contact` tables so you can still exercise every Code App skill.

## Skills You'll Test in This Section

| Installed Skill | What It Does Behind the Scenes |
| --- | --- |
| `/create-code-app` | Scaffolds official React/Vite template via `npx degit`, installs project-local `@microsoft/power-apps-cli@^1.3.0` (`pa`), initializes `power.config.json`, runs baseline `pa app push --solution-id <solution-guid>` into `<YOUR_SOLUTION_NAME>`, and creates `memory-bank.md`. |
| `/add-dataverse` | Runs `pa app add data-source --connector dataverse --table ...` to generate typed TypeScript `*Model.ts` and `*Service.ts` CRUD clients for your existing lab Dataverse tables. |
| `/list-connections`, `/add-datasource`, `/add-office365`, `/add-teams`, `/add-connector` | Discovers environment connections, wires dedicated M365 connectors (`office365`, `teams`) via inline connection resolution (`PA_INLINE_CONNECTIONS=yes`), and shows the generic `/add-connector` path (`shared_office365users`). |
| `/add-workiq`, `/add-mcscopilot` | Adds **Work IQ Copilot MCP** (`shared_a365copilotchatmcp`) with a stateless-tolerant JSON-RPC `McpSession` wrapper, and optionally wires **Microsoft Copilot Studio** (`microsoftcopilotstudio`) to invoke your Section 8 agent. |
| `/deploy` | Validates `npm run build` (blocking deploy on TypeScript errors) and pushes production bundles into `<YOUR_SOLUTION_NAME>` via `pa app push --solution-id <solution-guid>`. |
| **Optional UI & Design Skills** *(Lab 5.6)* | Pick-any React/Vite polish prompts: Light/Dark theme toggle, click-to-filter Fleet Insights charts, slide-over Asset Inspector + CSV export, and an optional `impeccable` / `design-taste-frontend` visual craft pass. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [5.1](01-scaffold-init-and-baseline-push.md) | Scaffold, Initialize & Baseline Push | ~10 min | `/create-code-app`, `power-platform-router` |
| [5.2](02-connect-dataverse-tables.md) | Connect Lab Dataverse Tables & Build CRUD UI | ~10 min | `/add-dataverse` |
| [5.3](03-add-m365-and-generic-connectors.md) | Connections, Outlook, Teams & Generic Connectors | ~10 min | `/list-connections`, `/add-datasource`, `/add-office365`, `/add-teams`, `/add-connector` |
| [5.4](04-add-workiq-and-copilot-studio.md) | AI & Agent Integration: Work IQ & Copilot Studio | ~10 min | `/add-workiq`, `/add-mcscopilot` |
| [5.5](05-deploy-and-verify-end-to-end.md) | Production Build, Deploy & Cross-App Verification | ~10 min | `/deploy` |
| [5.6](06-optional-ui-polish-and-design-skills.md) | **Optional Bonus:** UI Polish Studio (Theme Toggle, Charts & Design Skills) | ~5–15 min | React/Vite flexibility + optional `impeccable` / `design-taste-frontend` + `/deploy` |

---

Open **[Lab 5.1 — Scaffold, Initialize & Baseline Push](01-scaffold-init-and-baseline-push.md)** to read the full step breakdown and copy its prompt into your agent.
