# Section 2 · Model-Driven Apps & Generative Pages

Build a polished back-office **Operations Console** in bite-sized steps using the **`model-apps` plugin** — starting with forms and views, then layering on process bars, custom buttons, branding, AI summaries, and interactive **React + Fluent UI Generative Pages**.

## Quick Facts

- **Plugin:** `model-apps` *(from `microsoft/power-platform-skills`)*
- **Time:** ~35 min *(plus optional Lab 2.6 bonus tracks)*
- **What You'll Build:** Contoso Operations Console, 4-stage Service Lifecycle BPF, QuickView card, custom command buttons, live HTML widget, and custom Generative Pages
- **Standalone:** Yes — if you skipped Section 1, `/app-builder` can create and seed the 4 tables for you in Lab 2.1

## What You'll Build (Visual Preview)

![Fleet Health & SLA Command Center — React 17 + Fluent UI v9 + D3.js Generative Page (Labs 2.4–2.5)](../../docs/images/sec02-genpage-fleet-command-center.png)
![Service Request Form — Active 4-Stage Business Process Flow & Dynamic Equipment Health QuickView Card (Lab 2.2)](../../docs/images/sec02-form-bpf-and-quickview.png)
![Equipment Asset Form — Modern Command-Bar Button (Flag Needs Service) & Related Sub-Grid (Labs 2.1 & 2.3)](../../docs/images/sec02-form-command-bar-flag-service.png)
![Live Fleet Pulse — Dynamic HTML Web Resource Widget Querying Live Dataverse KPIs (Lab 2.3)](../../docs/images/sec02-html-widget-live-fleet-pulse.png)
![Optional Lab 2.6 (Option 1) — Live MSN Weather Site Field Weather Card Inside Fleet Health & SLA Command Center](../../docs/images/sec02-lab26-weather-connector.png)
![Optional Lab 2.6 (Options 2 & 4) — Embedded Record-Linked Asset Pulse Form Tab, Form Assist & Copilot Row Summary Card](../../docs/images/sec02-lab26-asset-pulse-tab-and-copilot-summary.png)
![Optional Lab 2.6 (Option 3) — 420px Request Triage Side Pane Launched via Client API Command Button on Service Request](../../docs/images/sec02-lab26-triage-side-pane.png)

## Skills in This Plugin (`model-apps`)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `/app-builder` | Designs, previews (as wireframes), builds, and updates complete Model-Driven Apps — forms, views, charts, process bars, buttons, branding, roles, and AI summaries. | Standing up a back-office operations app, adding guided stages or custom toolbar buttons, or turning on Copilot Row Summaries. |
| `/genpage` | Creates and iteratively edits custom React + Fluent UI **Generative Pages** inside your Model-Driven App, with live Dataverse data and D3.js charts. | Executive KPI dashboards, interactive watchlists, record-linked form tabs, or slide-out triage side panes. |
| `genpage-connector-builder` *(via `/genpage`)* | Connects a Generative Page to external Power Platform connectors (like MSN Weather or SharePoint) using Dataverse connection references. | Blending external data (weather, SharePoint docs, REST APIs) right next to your Dataverse records *(Optional Lab 2.6)*. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [2.1](01-build-operations-console.md) | Plan & Build a Lean Operations Console *(2 short prompts: Plan → Deploy)* | ~5 min | `model-apps` (`/app-builder` lean create) |
| [2.2](02-quickview-and-business-process-flow.md) | Dynamic Equipment QuickView Card & Business Process Flow *(1 batched deploy)* | ~6 min | `model-apps` (`/app-builder` `QuickView` + `businessProcessFlows[]`) |
| [2.3](03-command-button-html-widget-and-branding.md) | Command Button, Dynamic HTML Widget & App Branding *(1 batched deploy)* | ~5 min | `model-apps` (`/app-builder` `commands[]`, HTML `webResources[]`, `app.theme`) |
| [2.4](04-create-generative-page.md) | Create a Data-Bound Generative Page (`Fleet Command Center`) *(2 short prompts: Plan → Deploy)* | ~10 min | `model-apps` (`/genpage` create + `RuntimeTypes` + D3.js) |
| [2.5](05-edit-generative-page-data.md) | Edit the Generative Page to Add Specific Data & Actions | ~10 min | `model-apps` (`/genpage` edit) |
| [2.6](06-optional-genpage-connectors-navigation-and-ai.md) | *(Optional)* Deep Dive: External Connectors (MSN Weather), Form-Tab Embeds, Client API Side Panes & Copilot Summaries | ~5–15 min | `model-apps` (`genpage-connector-builder`, `/genpage`, `/app-builder`), `dv-metadata` |

---

Open **[Lab 2.1 — Plan & Build a Lean Operations Console](01-build-operations-console.md)** to begin.
