# Section 5 · Power Apps Code Apps: Full Skill Showcase

Build a modern React + Vite web app (**Contoso Equipment & Dispatch Portal**) hosted directly inside Power Apps using the **`code-apps-preview` plugin** (`pa` CLI) — with live local hot reload, Dataverse CRUD, Outlook/Teams actions, and Work IQ search.

## Quick Facts

- **Plugin:** `code-apps-preview` *(Power Apps `pa` CLI from `microsoft/power-platform-skills`)*
- **Time:** ~50 min *(plus optional Lab 5.6 UI Polish Studio)*
- **Solution Membership:** **Yes** — `pa app push --solution-id <guid>` packages the app right inside `<YOUR_SOLUTION_NAME>`
- **Local Preview Loop:** Run `npm run dev` to get a clickable `Local Play` URL that renders inside the real Power Apps host with live connectors!

## What You'll Build (Visual Preview)

![Contoso Equipment Portal — Light-Mode Power Apps Code App with Live Dataverse KPIs, Fleet Insights Charts & Work IQ](../../docs/images/sec05-code-app-welcome-light.png)
![Service Requests CRUD — Log New Service Requests Against Dataverse & Notify via Outlook or Teams (Labs 5.2–5.3)](../../docs/images/sec05-code-app-service-requests-crud.png)
![Ask Work IQ Slide-Out Panel — M365 Copilot MCP Search for Equipment Manuals, Maintenance Notes & Warranties (Lab 5.4)](../../docs/images/sec05-code-app-ask-workiq-panel.png)
![First-Launch Connector Consent — Outlook, Teams, Office 365 Users & Work IQ Copilot MCP Wired Inside the Power Apps Host (Lab 5.5)](../../docs/images/sec05-code-app-connector-consent.png)
![Optional Lab 5.6 — Light Mode, Click-to-Filter Fleet Insights Charts, Export CSV & Impeccable Visual Craft Pass](../../docs/images/sec05-lab56-impeccable-polished-light-mode.png)
![Optional Lab 5.6 — Slide-Over Asset Inspector Drawer with Warranty Countdown & Linked Service Request History](../../docs/images/sec05-lab56-asset-inspector-drawer.png)

## Skills in This Plugin (`code-apps-preview`)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `/create-code-app` | Scaffolds a React/Vite Power Apps Code App, links it to your environment (`power.config.json`), and pushes an initial hosted version. | Starting a full custom React app that runs inside Power Apps governance and Entra SSO. |
| `/add-dataverse` | Connects your app to Dataverse tables and generates ready-to-use TypeScript data services. | Building rich custom grids, dashboards, and CRUD forms on top of live Dataverse tables. |
| `/list-connections`, `/add-office365`, `/add-teams`, `/add-connector` | Finds existing M365 connections and wires Outlook, Teams, Office 365 Users, SharePoint, Excel, or custom connectors. | Sending dispatch emails, posting Teams escalations, or showing the signed-in user's profile badge. |
| `/add-workiq`, `/add-mcscopilot` | Connects **Work IQ Copilot Search** (M365 emails/docs) and **Copilot Studio agents** directly into your React UI. | Adding an "Ask Work IQ" drawer for manuals/history or invoking a custom Copilot Studio agent. |
| `/deploy` | Verifies a clean production build and pushes your app directly into your Power Platform solution. | Shipping tested UI changes to users with a single Power Apps play link. |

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

Open **[Lab 5.1 — Scaffold, Initialize & Baseline Push](01-scaffold-init-and-baseline-push.md)** to begin.
