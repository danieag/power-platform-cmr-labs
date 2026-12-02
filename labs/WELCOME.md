# Welcome — Power Platform & CMR Hands-On Skills Labs

Welcome! This hands-on lab series walks you through **testing Microsoft's
official Power Platform, Dataverse, Copilot Managed Runtime, and Copilot Studio
AI plugins and skills** inside **GitHub Copilot** (desktop app, VS Code, or CLI)
or **Claude Code** — using real, verified prompts against your own
non-production environment.

## What These Labs Are For

Instead of isolated toy snippets, every core section builds on one realistic,
cross-industry business scenario — **Contoso Equipment & Service Hub** — inside
**one Power Platform environment** and **one unmanaged Dataverse solution**
(`ContosoEquipmentHub`):

- **Track fleet equipment** across five operating sites (Oslo, Stockholm, Amsterdam, Munich, Seattle) with condition scores, purchase costs, warranty expiry dates, and authorized operators.
- **Manage service requests** from logging through triage, repair, verification, escalation, and executive reporting.
- **See the same live Dataverse records appear simultaneously** across a Model-Driven App, a custom React/Fluent Generative Page, Power Automate flows, a Canvas App, a Power Apps Code App, a Copilot Managed Runtime app, a Power Pages portal, and a Copilot Studio agent!

## How to Use These Labs

1. **Install prerequisites first:** Run [`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup) to install only the Windows CLIs and official Microsoft plugins needed for the tracks you want to test.
2. **Keep this guide open beside your AI agent:**
   - **In the GitHub Copilot desktop app:** Open `danieag/power-platform-cmr-labs` as a repository session and open this interactive guide right in your side pane (type `Start lab` or `Open lab guide`).
   - **In VS Code, Copilot CLI, or Claude Code:** Browse this web portal (or the Markdown files under `labs/`) side by side with your chat window.
3. **Personalize once in the top bar:** Enter your **Environment Alias**, **Solution Name** (default `ContosoEquipmentHub`), and **Prefix** (default `dny` when importing the starter solution). Every **Copy Prompt** button across all 42 chapters updates automatically!
4. **Pick your starting pace in Lab 0.2:**
   - **Path A — Full Build (includes Dataverse plugin testing):** Create an empty unmanaged solution in Lab 0.2 and build the 4 custom tables, lookups, N:N relationship, and Alternate Keys hands-on in **Section 1** (`Labs 1.1–1.2`).
   - **Path B — Fast-Track Starter Import (~1 min):** Copy the **Path B** prompt right inside **Lab 0.2** to import our clean unmanaged starter zip (`assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip`), seed the 30 demo records + 2 dedicated technician Contacts in **Lab 1.3**, and jump straight into **Apps, Flows, Portals, or Agents**!
5. **Follow every approval gate:** Every lab prompt previews plans, dry-runs, or wireframes before mutating Dataverse, deploying apps, or publishing flows — and Lab 0.1 blocks `Production`-type environments automatically so you can experiment safely.

## Plugins & Skills Used Throughout These Labs

| Section | Plugin / Surface | Marketplace / Source | What You'll Build & Test |
| --- | --- | --- | --- |
| **0 · Setup & Solution Anchor** | `power-platform-router` *(optional)*, `dv-solution`, `pac` CLI | `danieag/power-platform-cmr-setup` | Pick one non-Production environment (device-code or saved router) and set up `ContosoEquipmentHub` (Path A empty or Path B starter import). |
| **1 · Dataverse** | `dataverse` (`dv-overview`, `dv-metadata`, `dv-data`, `dv-query`, `dv-security`) | `microsoft/power-platform-skills` | 4 dependency-tiered custom tables, 1:N lookups, N:N `Authorized Operators`, 4 Alternate Keys, idempotent CSV upserts, and FetchXML analytics. |
| **2 · Model-Driven Apps & GenPages** | `model-apps` (`/app-builder`, `/genpage`) | `microsoft/power-platform-skills` | Lean Operations Console, dynamic QuickView form card, 4-stage BPF, modern command-bar button, dynamic HTML web resource, app theme, and React 17 + Fluent UI v9 + D3.js Generative Page (create & iterative edit). |
| **3 · Power Automate** | `power-automate` (FlowAgent MCP: `/browse-flows`, `/create-flow`, `/manage-flows`, `/debug-flow`, `/diagnose-flow`) | `microsoft/power-platform-skills` | Validated `OpenApiConnection` escalation flow, live run-and-wait testing, surgical `edit_flow` + backups, and a controlled Break → Diagnose → Repair drill. |
| **4 · Canvas Apps** | `canvas-apps` (Canvas Authoring MCP: `/configure-canvas-mcp`, `/add-data-source`, `/canvas-app`) | `microsoft/power-platform-skills` | Live Studio coauthoring `.pa.yaml` Field Check-In app (CREATE + targeted EDIT + `check_accessibility` & `check_app`). |
| **5 · Power Apps Code Apps** | `code-apps-preview` (`pa` CLI: `/create-code-app`, `/add-dataverse`, `/list-connections`, `/add-office365`, `/add-teams`, `/add-connector`, `/add-workiq`, `/add-mcscopilot`, `/deploy`) | `microsoft/power-platform-skills` | Full React/Vite Code App connected to Dataverse CRUD, Outlook, Teams, Office 365 Users, Work IQ Copilot Search, and Copilot Studio. |
| **6 · Copilot Managed Runtime** | `copilot-managed-runtime` (`ms` CLI: `/create-app`, `/state`, `/list-connectors`, `/add-dataverse`, `/add-office365-users`, `/dev`, `/deploy`, `/play`, `/share-link`) | `microsoft/Copilot-Managed-Runtime` | Local-dev-first Microsoft Managed App (`Technician Shift Workbench`) with built-in NoSQL `/state` (`localGateway`), org DLP check, Dataverse binding, and JIT share links. |
| **7 · Power Pages** | `power-pages` (`/create-site`, `/setup-solution`, `/create-webroles`, `/integrate-webapi`, `/audit-permissions`, `/add-cloud-flow`, `/add-ai-webapi`, `/security-review`, `/deploy-site`, `/activate-site`, `/test-site`) | `microsoft/power-platform-skills` | External React SPA Vendor & Service Portal with least-privilege Web API, deterministic 1–5 permission grading, cloud flow trigger, AI Data Summarization, and Playwright runtime testing. |
| **8 · Copilot Studio** | `copilot-studio` MCP (`agent-authoring`, `workflow-design`, `workflow-authoring`, `testing-and-credits`) | `@microsoft/copilot-studio-mcp` | MCP-first cloud Equipment Desk Agent & Triage Digest Workflow with preview testing and real Copilot Credits inspection. |
| **9 · Pro-Dev & Preview Deep Dives** | `pcf`, `mcp-apps`, `mobile-app` *(Private Preview)*, `process-intelligence` | `microsoft/power-platform-skills` | Pick-your-own modules: React PCF Condition Gauge control, Codeful MCP Tool + HTML widget, Expo Native Mobile App + Offline Profile, and Process Mining investigation. |
| **10 · ALM Export & Cleanup** | `dataverse` (`dv-solution`), `pac solution export/unpack` | `microsoft/power-platform-skills` | Full component audit of `ContosoEquipmentHub`, unmanaged + managed `.zip` export, source-control unpack, and optional safe teardown. |

## What You'll Build (Preview)

![Fleet Health & SLA Command Center — Generative Page inside Contoso Operations Console](../docs/images/sec02-genpage-fleet-command-center.png)
![Contoso Equipment Portal — React/Vite Power Apps Code App with Live Dataverse CRUD, M365 Connectors & Work IQ](../docs/images/sec05-code-app-equipment-assets-dashboard.png)
![Service Request Form — Active 4-Stage Business Process Flow & Dynamic Equipment Health QuickView Card](../docs/images/sec02-form-bpf-and-quickview.png)
![Contoso Equipment Hub — Unmanaged Dataverse Solution with 4 Linked Custom Tables](../docs/images/sec01-dataverse-solution-tables.png)
