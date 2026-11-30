# Power Platform & Copilot Managed Runtime — Hands-On Skills Labs

Interactive, step-by-step labs for testing Microsoft's official
[Power Platform plugins](https://github.com/microsoft/power-platform-skills),
the Dataverse plugin,
[Copilot Managed Runtime](https://github.com/microsoft/Copilot-Managed-Runtime)
(Managed Apps), and Copilot Studio MCP in **GitHub Copilot** (desktop app, VS
Code, or CLI) or **Claude Code**.

- **Built to follow [`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup):**
  reuses your saved environment bindings (`power-platform-router`) so your AI
  agent never re-asks for Environment URLs, Environment IDs, Tenant IDs, or
  sign-in emails.
- **One environment, one solution:** create **one custom publisher** and **one
  unmanaged Dataverse solution** (`ContosoEquipmentHub`) in Section 0 and build
  on top of it across Dataverse, Model-Driven Apps + Generative Pages, Power
  Automate, Canvas Apps, Code Apps, Power Pages, and PCF.
- **One realistic connected scenario (or jump in standalone):** build the
  **Contoso Equipment & Service Hub** end to end, or jump straight into any
  section using the included standalone seed assets in `assets/sample-data/`.
- **Copy-prompt & auto-next-step workflow:** copy any chapter's prompt right
  from GitHub (native one-click Copy button), personalize all prompts at once
  with the included interactive portal (`docs/index.html`), or open this folder
  in your AI agent and type **`Start lab`** / **`Next step`**.

---

## Prerequisites

Complete the local tooling, plugin installation, and environment connection
first using:

> **[danieag/power-platform-cmr-setup](https://github.com/danieag/power-platform-cmr-setup)**

At minimum, install:
1. The plugins for the lab sections you plan to run.
2. *(Recommended, optional)* The two personal routing skills
   (`power-platform-connect` and `power-platform-router`) for automatic
   environment & MCP routing across sessions. Already have your own environment
   router or CLI/MCP logins configured? Lab 0.1 treats these skills as a **soft
   check** and lets you **Continue anyway** with your existing setup.

---

## How to Run These Labs

### Option A — Guided Mode Inside Your AI Agent (Fastest)

1. Clone or download this repository and open/attach the folder in **GitHub
   Copilot** (desktop app, VS Code, or CLI) or **Claude Code**.
2. Type one short prompt:

```text
Start lab
```

The bundled workspace skill (`lab-navigator`) walks you through Section 0,
saves your chosen environment alias, publisher prefix, and solution name into a
local gitignored `.lab-state.json`, delegates all real work to your installed
Power Platform / CMR plugins, and after each chapter lets you type:

```text
Next step
```

*(You can also jump directly to any chapter with `Run Lab 2.3`, `Run Lab 5.1`,
or check progress with `Lab status`.)*

### Option B — Copy & Paste Prompts from GitHub or the Interactive Portal

- Browse any chapter below on GitHub and click the **Copy** icon in the
  top-right corner of its **Copy Prompt** box.
- Or open **`docs/index.html`** (locally in your browser, or via GitHub Pages
  when enabled), enter your **Environment Alias**, **Solution Name**, and
  **Publisher Prefix** once in the top bar, and every **Copy Prompt** button
  across all 40 chapters updates automatically with zero placeholder editing.

---

## Scenario Architecture: Contoso Equipment & Service Hub

```mermaid
flowchart TB
    ENV["Single Environment (saved via power-platform-router)"]
    SOL["Single Unmanaged Solution: ContosoEquipmentHub"]
    ENV --> SOL

    DV["Section 1 · Dataverse<br/>4 Linked Tables, N:N, Keys, Sample Data, FetchXML"]
    MDA["Section 2 · Model-Driven Apps<br/>Operations Console (/app-builder)<br/>+ Fleet Command Center (/genpage)"]
    PA["Section 3 · Power Automate<br/>Escalation Flow + Break/Diagnose Lab"]
    CA["Section 4 · Canvas Apps<br/>Field Check-In App (Live Studio Coauthoring)"]
    PP["Section 7 · Power Pages<br/>External Request Portal + AI Summary + Flow"]
    PCF["Section 9A · PCF<br/>Asset Condition Gauge Field Control"]

    CODE["Section 5 · Code Apps (pa CLI)<br/>React/Vite Portal · Dataverse + M365 + Work IQ + MCS"]
    CMR["Section 6 · Copilot Managed Runtime (ms CLI)<br/>Technician Workbench · State + Dataverse + M365"]
    MCS["Section 8 · Copilot Studio MCP<br/>Equipment Desk Agent + Workflow"]

    SOL --> DV & MDA & PA & CA & PP & PCF
    DV --> MDA & PA & CA & CODE & CMR & PP & MCS
    PA -.-> PP
    MCS -.-> CODE
    PCF -.-> MDA
```

### Understanding Solution Membership Across Workloads

| Workload | Inside `ContosoEquipmentHub` Solution? | Connected to Lab Dataverse Tables? |
| --- | --- | --- |
| Dataverse tables, columns, keys, relationships, roles | **Yes** | Source of truth |
| Model-Driven App & Generative Pages (`model-apps`) | **Yes** | **Yes** |
| Power Automate Cloud Flows (`power-automate`) | **Yes** (add to solution) | **Yes** |
| Canvas App (`canvas-apps`) | **Yes** (created in solution) | **Yes** |
| Power Pages Site (`power-pages`) | **Yes** (`/setup-solution`) | **Yes** |
| PCF Custom Control (`pcf`) | **Yes** (`pac pcf push`) | **Yes** (bound to form) |
| **Power Apps Code App (`code-apps-preview`, `pa`)** | Frontend hosted separately via `pa app push` | **Yes** (same environment & tables) |
| **Copilot Managed Runtime (`copilot-managed-runtime`, `ms`)** | Separate personal dev environment (`ms auth login`) | **Yes** (via `/add-dataverse`) |
| **Copilot Studio (`copilot-studio` MCP)** | Environment-scoped agent/workflow (can add to solution) | **Yes** (and callable from Code App) |

---

## Lab Curriculum

### Core Connected Track *(Sections 0–5 + Section 10)*

| Section | Chapters | Time | Plugin / Skills Tested | Start |
| --- | --- | --- | --- | --- |
| **0 · Setup & Solution Anchor** | 2 | ~15 min | `power-platform-router`, `dv-solution` | [Open Section 0](labs/00-setup-and-solution/README.md) |
| **1 · Dataverse** | 4 | ~35 min | `dataverse` (`dv-metadata`, `dv-data`, `dv-query`, `dv-security`) | [Open Section 1](labs/01-dataverse/README.md) |
| **2 · Model-Driven Apps & Generative Pages** | 4 | ~45 min | `model-apps` (`/app-builder`, `/genpage`) | [Open Section 2](labs/02-model-apps-genpage/README.md) |
| **3 · Power Automate** | 4 | ~35 min | `power-automate` (`/browse-flows`, `/create-flow`, `/manage-flows`, `/debug-flow`, `/diagnose-flow`) | [Open Section 3](labs/03-power-automate/README.md) |
| **4 · Canvas Apps** | 4 | ~35 min | `canvas-apps` (`/configure-canvas-mcp`, `/add-data-source`, `/canvas-app`) | [Open Section 4](labs/04-canvas-apps/README.md) |
| **5 · Power Apps Code Apps** | 5 | ~50 min | `code-apps-preview` (`/create-code-app`, `/add-dataverse`, `/list-connections`, `/add-office365`, `/add-teams`, `/add-workiq`, `/add-mcscopilot`, `/add-connector`, `/deploy`) | [Open Section 5](labs/05-code-apps/README.md) |
| **10 · ALM Export & Cleanup** | 2 | ~15 min | `dv-solution`, `pac solution export/unpack` | [Open Section 10](labs/10-alm-and-cleanup/README.md) |

### Extended & Pro-Dev Tracks *(Sections 6–9 — Connected or Standalone)*

| Section | Chapters | Time | Plugin / Skills Tested | Start |
| --- | --- | --- | --- | --- |
| **6 · Copilot Managed Runtime (Managed Apps)** | 4 | ~40 min | `copilot-managed-runtime` (`/create-app`, `/state`, `/list-connectors`, `/add-dataverse`, `/add-office365-users`, `/dev`, `/deploy`, `/play`, `/share`, `/share-link`, `/list-apps`) | [Open Section 6](labs/06-copilot-managed-runtime/README.md) |
| **7 · Power Pages** | 4 | ~50 min | `power-pages` (`/create-site`, `/setup-solution`, `/create-webroles`, `/integrate-webapi`, `/add-cloud-flow`, `/add-ai-webapi`, `/audit-permissions`, `/security-review`, `/deploy-site`, `/activate-site`, `/test-site`) | [Open Section 7](labs/07-power-pages/README.md) |
| **8 · Copilot Studio** | 3 | ~30 min | `copilot-studio` MCP (`agent-authoring`, `workflow-design`, `workflow-authoring`, `testing-and-credits`) | [Open Section 8](labs/08-copilot-studio/README.md) |
| **9 · Pro-Dev & Preview Deep Dives** | 4 | Pick any | `pcf`, `mcp-apps`, `mobile-app` (Private Preview), `process-intelligence` | [Open Section 9](labs/09-pro-dev-deep-dives/README.md) |

---

## Standalone Seed Data

Want to jump directly into Section 2, 4, 5, 6, 7, or 9 without running Section
1 first? Use the reference CSVs and schema spec in
[`assets/sample-data/`](assets/sample-data/standalone-seed-schema.json) — every
section README explains whether the lab tables are required and gives a 1-step
seed option.

---

## Contributing & Validation

After editing any lab markdown file, rebuild the interactive portal manifest and
run the repository validator:

```powershell
.\scripts\Build-DocsManifest.ps1
.\scripts\Test-Labs.ps1
```

## License

[MIT](LICENSE) — community hands-on labs for Microsoft's official Power Platform
and Copilot Managed Runtime plugins (not an official Microsoft product).
