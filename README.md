# Power Platform & Copilot Managed Runtime — Hands-On Skills Labs

[![Animated gallery of the lab guide, GitHub Copilot experience, and Power Platform apps](assets/power-platform-cmr-labs-gallery.webp)](https://danieag.github.io/power-platform-cmr-labs/)

> **Interactive Lab Guide:** The labs can be found here: **[https://danieag.github.io/power-platform-cmr-labs/](https://danieag.github.io/power-platform-cmr-labs/)**

> **Only want to learn about Copilot Managed Runtime?** Check out the **[detailed CMR Lab](https://danieag.github.io/copilot-managed-runtime-lab/)** and its **[dedicated repository](https://github.com/danieag/copilot-managed-runtime-lab)**.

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
  in your AI agent and type **`Start lab`** (auto-opens the interactive guide in
  Copilot's side pane and tracks progress across sessions via
  `~/.copilot/power-platform-cmr-labs-state.json`).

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

### Option A — Open the Repo in Your AI Agent (Recommended)

1. Clone or download this repository and open/attach the folder in **GitHub
   Copilot** (desktop app, VS Code, or CLI) or **Claude Code**.
2. Type:

```text
Start lab
```

The bundled workspace skill (`lab-navigator`) auto-opens the interactive guide
in Copilot's side pane, runs Lab 0.1 to pick your target environment, links you
to each section & chapter **Markdown guide** so you can read what each step does
and which installed skills run, and after every chapter gives you the **full,
personalized prompt** (pre-filled with your exact environment, solution, and
prefix) to copy and paste — either right in the same chat or in a fresh session!
Type **`Lab status`** to check progress or **`Reset lab`** to start fresh. *(You
can also open any chapter `.md` file directly and copy its prompt block
yourself.)*

### Option B — Fast-Track Starter Solution (Skip Building Dataverse Tables)

Want to jump straight into **Model-Driven Apps + Generative Pages**, **Power
Automate**, **Canvas Apps**, **Code Apps**, **Managed Apps**, **Power Pages**,
or **Copilot Studio** without spending ~10 minutes creating the 4 Dataverse
tables from scratch?

- **Path A (Full Build — includes Dataverse plugin test):** Complete **Section
  0 + Section 1** (`Labs 1.1–1.4`) to test `dv-metadata`, `dv-data`, `dv-query`,
  and `dv-security`.
- **Path B (Fast-Track Starter — ~2 min):** Use **Path B** right inside
  [Lab 0.2](labs/00-setup-and-solution/02-create-publisher-and-solution.md) (or
  follow [`assets/starter-solution/README.md`](assets/starter-solution/README.md))
  to import the unmanaged starter solution (`ContosoEquipmentHub`) + seed the
  sample CSVs in Lab 1.3, then jump directly to Section 2, 3, 4, 5, 6, 7, 8, or
  9!

### Option C — Interactive Web Portal (Copy Pre-Filled Prompts in Browser)

- Open the live interactive portal at
  **[danieag.github.io/power-platform-cmr-labs](https://danieag.github.io/power-platform-cmr-labs/)**
  *(or open `docs/index.html` locally)*, enter your **Environment Alias**,
  **Solution Name**, and **Publisher Prefix** once in **Settings** (top right), filter by
  **All**, **Core**, **Extended**, or **CMR**, and every **Copy Prompt** button
  across all **57 chapters** (plus 7 Knowledge Guides) updates automatically
  with zero placeholder editing.

---

## Scenario Architecture: Contoso Equipment & Service Hub

```mermaid
flowchart TB
    ENV["Single Environment (saved via power-platform-router)"]
    SOL["Single Unmanaged Solution: ContosoEquipmentHub"]
    ENV --> SOL

    DV["Section 1 · Dataverse<br/>4 Linked Tables, N:N, Keys, Sample Data, FetchXML"]
    MDA["Section 2 · Model-Driven Apps<br/>Operations Console (/app-builder)<br/>+ Fleet Command Center (/genpage)"]
    PA["Section 3 · Power Automate<br/>Escalation Flow, Templates & Break/Diagnose Lab"]
    CA["Section 4 · Canvas Apps<br/>Field Check-In App (Live Studio Coauthoring)"]
    PP["Section 7 · Power Pages<br/>External Request Portal + AI Summary + Flow"]
    PCF["Section 9.1 · PCF<br/>Asset Condition Gauge Field Control"]

    CODE["Section 5 · Code Apps (pa CLI)<br/>React/Vite Portal · Dataverse + M365 + Work IQ + MCS"]
    CMR["Section 6 · Copilot Managed Runtime (ms CLI)<br/>Technician Workbench · Git Preview + Dataverse + M365 + Fabric"]
    MCS["Section 8 · Copilot Studio (MCP + msagent)<br/>Equipment Desk Agent + Workflow + Evals"]

    SOL --> DV & MDA & PA & CA & CODE & PP & PCF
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
| **Power Apps Code App (`code-apps-preview`, `pa`)** | **Yes** (`pa app push --solution-id <guid>`) | **Yes** (same environment & tables) |
| Power Pages Site (`power-pages`) | **Yes** (`/setup-solution`) | **Yes** |
| PCF Custom Control (`pcf`) | **Yes** (`pac pcf push`) | **Yes** (bound to form) |
| **Copilot Managed Runtime (`copilot-managed-runtime`, `ms`)** | **No** — separate Managed Env (personal dev env by default, or `--environment-id`) | **Yes** (via `/add-dataverse`) |
| **Copilot Studio (`copilot-studio` MCP + optional `msagent` CLI)** | Environment-scoped modern-harness agent/workflow (can add to solution; optional Git ALM via `msagent`) | **Yes** (Teams / M365 Copilot / `Web app` / `MCP` / `A2A`) |

---

## Lab Curriculum

> **New here?** Start with the **[Welcome & Lab Overview](labs/WELCOME.md)** (also the default landing page on the [interactive web portal](https://danieag.github.io/power-platform-cmr-labs/)) for a full tour of the scenario, plugins, and visual previews of what you'll build!

### Core Connected Track *(Sections 0–5, Section 8 & Section 10)*

| Section | Chapters | Time | Plugin / Skills Tested | Start |
| --- | --- | --- | --- | --- |
| **0 · Setup & Solution Anchor** | 2 | ~7–15 min *(~2 min Path B)* | `power-platform-router` *(optional)*, `pac` CLI, `dv-solution`, `lab-navigator` | [Open Section 0](labs/00-setup-and-solution/README.md) |
| **1 · Dataverse** | 5 *(4 + 1 opt.)* | ~35 min *(~5 min Path B)* | `dataverse` (`dv-overview`, `dv-metadata`, `dv-data`, `dv-query`, `dv-security`, `dv-admin`, `dv-solution`) + Knowledge Guide | [Open Section 1](labs/01-dataverse/README.md) |
| **2 · Model-Driven Apps & Generative Pages** | 6 *(5 + 1 opt.)* | ~35 min+ | `model-apps` (`/app-builder`, `/genpage`, `genpage-connector-builder`) + Knowledge Guide | [Open Section 2](labs/02-model-apps-genpage/README.md) |
| **3 · Power Automate** | 7 *(4 + 3 opt.)* | ~35 min+ | `power-automate` (`/route-environments`, `/browse-flows`, `/create-flow`, `/build-flow`, `/manage-flows`, `/debug-flow`, `/diagnose-flow`, `/manage-desktop-flows`) + Knowledge Guide | [Open Section 3](labs/03-power-automate/README.md) |
| **4 · Canvas Apps** | 4 | ~35 min | `canvas-apps` (`/configure-canvas-mcp`, `/add-data-source`, `/canvas-app`) | [Open Section 4](labs/04-canvas-apps/README.md) |
| **5 · Power Apps Code Apps** | 6 *(5 + 1 opt.)* | ~50 min+ | `code-apps-preview` (`/create-code-app`, `/add-dataverse`, `/list-connections`, `/add-datasource`, `/add-office365`, `/add-teams`, `/add-workiq`, `/add-mcscopilot`, `/add-connector`, `/deploy`) + optional UI Polish Studio + Knowledge Guide | [Open Section 5](labs/05-code-apps/README.md) |
| **8 · Copilot Studio** | 7 *(4 + 3 opt.)* | ~45 min+ *(~80 min w/ opt.)* | `copilot-studio` MCP (`agent-authoring`, `workflow-design`, `workflow-authoring`, `workflow-troubleshooting`, `testing-and-credits`, `classic-upgrade`) + optional Public Preview `msagent` CLI & `msagent-assistant` + Knowledge Guide | [Open Section 8](labs/08-copilot-studio/README.md) |
| **10 · ALM Export & Cleanup** | 2 *(1 + 1 opt.)* | ~15 min | `dv-solution`, `pac solution export/unpack`, `Remove-LabSolution.ps1` | [Open Section 10](labs/10-alm-and-cleanup/README.md) |

### Extended & Pro-Dev Tracks *(Sections 6, 7 & 9 — Connected or Standalone)*

| Section | Chapters | Time | Plugin / Skills Tested | Start |
| --- | --- | --- | --- | --- |
| **6 · Copilot Managed Runtime (CMR Apps)** | 10 *(5 + 5 opt.)* | ~55 min+ | `copilot-managed-runtime` (all 25 skills: `/create-app`, `/init-app`, `/dev`, `/list-connectors`, `/add-dataverse`, `/add-office365-users`, `/add-office365`, `/add-teams`, `/add-backend` Fabric database, `/state`, `/play`, `/deploy`, `/share`, `/share-link`, `/list-apps`, `/add-workiq`, `/add-mcscopilot`, `/add-data-source`, `/troubleshoot`, `/delete-app`, `ms app clone` Maker→Pro-Dev handoff, GitHub Actions) + optional Preview `msagent` CLI + Knowledge Guide | [Open Section 6](labs/06-copilot-managed-runtime/README.md) |
| **7 · Power Pages** | 4 | ~50 min | `power-pages` (`/create-site`, `/setup-solution`, `/create-webroles`, `/integrate-webapi`, `/add-cloud-flow`, `/add-ai-webapi`, `/audit-permissions`, `/scan-code`, `/security-review`, `/deploy-site`, `/activate-site`, `/test-site`) + Knowledge Guide | [Open Section 7](labs/07-power-pages/README.md) |
| **9 · Pro-Dev & Preview Deep Dives** | 4 *(pick any)* | ~15–25 min each | `pcf`, `mcp-apps`, `mobile-app` *(Private Preview)*, `process-intelligence` | [Open Section 9](labs/09-pro-dev-deep-dives/README.md) |

---

## Standalone Seed Data (3 Loading Options)

Want to jump directly into Section 2, 3, 4, 5, 6, 7, 8, or 9 without running
Section 1 first? Use the bundled unmanaged starter solution in
[`assets/starter-solution/`](assets/starter-solution/README.md) plus any of the
**3 sample-data options** in [`assets/sample-data/README.md`](assets/sample-data/README.md):

1. **Agentic (`dv-data` skill)** — run Lab 1.3 to test the Dataverse plugin end to end.
2. **One-command CLI script** — run `.\scripts\Seed-SampleData.ps1` (supports both Dataverse CLI and Azure CLI, idempotent via Alternate Keys).
3. **Manual Maker Portal import** — upload [`ContosoEquipmentHub-SampleData.xlsx`](assets/sample-data/ContosoEquipmentHub-SampleData.xlsx) or the 4 individual CSVs in `make.powerapps.com`.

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
