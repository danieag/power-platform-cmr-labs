# Section 2 · Model-Driven Apps & Generative Pages

Build an enterprise-grade back-office **Operations Console** on top of your
Dataverse tables using the **`model-apps` plugin** in **fast, bite-sized
steps** — starting with a lean working app in ~3 minutes, then layering on a
dynamic QuickView form card, a 4-stage Business Process Flow, a modern
command-bar button, a dynamic HTML Web Resource widget, app branding, and
finally custom **React 17 + Fluent UI v9 + D3.js Generative Pages** (`/genpage`).

## What You'll Build (Visual Preview)

![Fleet Health & SLA Command Center — React 17 + Fluent UI v9 + D3.js Generative Page (Labs 2.4–2.5)](../../docs/images/sec02-genpage-fleet-command-center.png)
![Service Request Form — Active 4-Stage Business Process Flow & Dynamic Equipment Health QuickView Card (Lab 2.2)](../../docs/images/sec02-form-bpf-and-quickview.png)
![Equipment Asset Form — Modern Command-Bar Button (Flag Needs Service) & Related Sub-Grid (Labs 2.1 & 2.3)](../../docs/images/sec02-form-command-bar-flag-service.png)
![Live Fleet Pulse — Dynamic HTML Web Resource Widget Querying Live Dataverse KPIs (Lab 2.3)](../../docs/images/sec02-html-widget-live-fleet-pulse.png)
![Optional Lab 2.6 (Option 1) — Live MSN Weather Site Field Weather Card Inside Fleet Health & SLA Command Center](../../docs/images/sec02-lab26-weather-connector.png)
![Optional Lab 2.6 (Options 2 & 4) — Embedded Record-Linked Asset Pulse Form Tab, Form Assist & Copilot Row Summary Card](../../docs/images/sec02-lab26-asset-pulse-tab-and-copilot-summary.png)
![Optional Lab 2.6 (Option 3) — 420px Request Triage Side Pane Launched via Client API Command Button on Service Request](../../docs/images/sec02-lab26-triage-side-pane.png)

## Required Plugin

- `model-apps` *(from `microsoft/power-platform-skills` — requires Git, Node.js 22+, .NET 10 SDK, PAC CLI > 2.10.0, Azure CLI)*

## Standalone Option

If you skipped Section 1, **`/app-builder` can create the 4 tables and seed
sample data for you in Lab 2.1** — just tell the agent in Lab 2.1 that the
tables don't exist yet and point it to `assets/sample-data/standalone-seed-schema.json`.
If you completed Section 1 (or imported the starter zip), `/app-builder`
automatically detects and **reuses** your existing tables inside `<YOUR_SOLUTION_NAME>`.

## Skills You'll Test in This Section

| Installed Skill | What It Does Behind the Scenes |
| --- | --- |
| `model-apps` (`/app-builder`) | Authors a lean declarative **App Spec JSON**, renders ASCII preview wireframes in chat for review before deploying, and then incrementally layers on a **dynamic QuickView card** (`forms[].quickViews[]`), a linear **Business Process Flow**, **modern command-bar buttons** (`commands[]`), a **dynamic HTML Web Resource** (`$webresource:`), and **app header themes** (`app.theme`) via `cds-maker-sdk`. |
| `model-apps` (`/genpage`) | Orchestrates `genpage-planner`, `genpage-page-builder`, and `genpage-edit-planner` to generate, type-check (`RuntimeTypes.ts`), deploy, and iteratively edit single-file **React 17 + Fluent UI v9 + D3.js** Generative Pages directly inside your Model-Driven App. |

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

Open **[Lab 2.1 — Plan & Build a Lean Operations Console](01-build-operations-console.md)** to read the step breakdown and copy Prompt 1 into your agent.
