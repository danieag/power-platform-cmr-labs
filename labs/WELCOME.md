# Welcome — Power Platform & CMR Hands-On Skills Labs

Test Microsoft's official AI coding plugins for **Power Platform**, **Dataverse**, **Copilot Managed Runtime**, and **Copilot Studio** right inside **GitHub Copilot** or **Claude Code** — using real, ready-to-paste prompts against your own non-production environment.

## How It Works (4 Quick Steps)

1. **Install prerequisites once:** Run [`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup) to install only the CLIs and plugins for the tracks you want.
2. **Personalize the top bar:** Set your **Environment Alias**, **Solution Name** (`ContosoEquipmentHub`), and **Prefix** (`dny`) once — every **Copy Prompt** across all 49 labs updates automatically.
3. **Pick your pace in Lab 0.2:** Choose **Path A** to build the 4 Dataverse tables from scratch, or **Path B** (~1 min starter zip import) to jump straight into Apps, Flows, Portals, or Agents.
4. **Paste, review & approve:** Every prompt previews plans and dry-runs before writing to your environment — and Lab 0.1 automatically blocks `Production` environments.

## What You'll Build (Preview)

![Contoso Equipment Portal — Light-Mode Power Apps Code App with Live Dataverse KPIs, Click-to-Filter Charts & Work IQ](../docs/images/sec05-code-app-welcome-light.png)
![Fleet Health & SLA Command Center — Generative Page inside Contoso Operations Console](../docs/images/sec02-genpage-fleet-command-center.png)
![Service Request Form — Active 4-Stage Business Process Flow & Dynamic Equipment Health QuickView Card](../docs/images/sec02-form-bpf-and-quickview.png)
![Contoso Equipment Hub — Unmanaged Dataverse Solution with 4 Linked Custom Tables](../docs/images/sec01-dataverse-solution-tables.png)

## One Shared Scenario: Contoso Equipment & Service Hub

Every section connects to **one realistic business app** inside **one environment** and **one unmanaged solution** (`ContosoEquipmentHub`):

- **Shared fleet data:** Equipment assets across 5 sites (Oslo, Stockholm, Amsterdam, Munich, Seattle) with condition scores, costs, warranties, and authorized operators.
- **End-to-end service lifecycle:** Log issues, triage repairs, escalate high-cost work, and view executive health metrics.
- **See live data sync everywhere:** Create or update one record and watch it appear live across your Model-Driven App, Generative Pages, Cloud Flows, Canvas App, Code App, Managed App, Power Pages portal, and Copilot Studio agent.

## Plugins & Tracks at a Glance

| Section | Plugin | What It Lets You Build |
| --- | --- | --- |
| **0 · Setup** | `power-platform-router` *(optional)*, `pac` | Connect one safe non-Production environment and anchor `ContosoEquipmentHub`. |
| **1 · Dataverse** | `dataverse` | Tables, relationships, sample data, analytics, security roles, and solution packaging. |
| **2 · Model-Driven & GenPages** | `model-apps` | Back-office console, business process flows, custom buttons, AI summaries, and React/Fluent pages. |
| **3 · Power Automate** | `power-automate` | Automated cloud flows, live run testing, surgical edits, and root-cause failure diagnosis. |
| **4 · Canvas Apps** | `canvas-apps` | Live Power Apps Studio coauthoring to generate and refine custom low-code screens. |
| **5 · Power Apps Code Apps** | `code-apps-preview` | Full React/Vite web apps hosted in Power Apps with Dataverse, M365, and Work IQ. |
| **6 · Managed Apps (CMR)** | `copilot-managed-runtime` + `msagent` | Git-native React apps with cross-env Dataverse, cloud Preview, `play`/`edit` sharing, `ms app clone`, Fabric BaaS (Preview), CI/CD, and `msagent` CLI. |
| **7 · Power Pages** | `power-pages` | External-facing customer/vendor portals with role security, Web API, and AI summaries. |
| **8 · Copilot Studio** | `copilot-studio` MCP | Cloud AI agents and agent workflows with built-in evaluation and credit tracking. |
| **9 · Pro-Dev Deep Dives** | `pcf`, `mcp-apps`, `mobile-app`, `process-intelligence` | Custom UI controls, MCP widgets, native mobile apps, and process mining analysis. |
| **10 · ALM & Cleanup** | `dataverse`, `pac` | Solution audit, managed/unmanaged export, source-control unpack, and safe cleanup. |
