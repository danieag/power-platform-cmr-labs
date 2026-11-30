# Section 0 · Setup, Environment Verification & Single-Solution Anchor

Before building any apps, flows, or tables, verify that your local tools,
installed plugins, and saved environment connection from
[`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup)
work together — and create **one unmanaged Dataverse solution** with a **custom
publisher prefix** that every Dataverse-backed lab will reuse.

## Why One Environment & One Solution?

- *(Recommended, optional)* **`power-platform-router`** reads your saved
  binding in `%LOCALAPPDATA%\PowerPlatformSetup\connections\<alias>.json`, so
  you confirm **Environment X + Solution Y** once instead of repeatedly looking
  up URLs, Environment IDs, or Tenant IDs. If you already use your own custom
  routing skill or direct CLI/MCP logins, Lab 0.1 treats this as a **soft
  check** and lets you **Continue anyway**.
- Keeping every table, form, view, Model-Driven App, Generative Page, Cloud
  Flow, Canvas App, Power Pages site, and PCF control inside **one unmanaged
  solution** (`ContosoEquipmentHub`) mirrors real Power Platform ALM and makes
  Section 10 (solution export, unpack, and cleanup) effortless.
- Never use the built-in `Default` solution or the `new_` publisher prefix —
  every table and column permanently inherits its publisher prefix.

## Which Sign-Ins Are Needed When?

You do **not** need to sign into every CLI and MCP server up front in Lab 0.1.
Once **PAC CLI** is signed in and pointed at your chosen environment, most
solution/metadata/app steps work right away — additional sign-ins happen **just
in time** only when you reach a section that uses them:

| Tool / Auth Surface | Used By | When Sign-In Happens |
| --- | --- | --- |
| **PAC CLI (`pac auth`)** | Sections 0, 2 (`model-apps`), 7 (`power-pages`), 9A (`pcf`), 9B (`mcp-apps`), 10 (`dv-solution`) | Lab 0.1 (device code or existing profile) |
| **Azure CLI (`az login`)** | Sections 2 (`model-apps`), 3 (`power-automate`), 7 (`power-pages`), 9A (`pcf`), 9C (`mobile-app`), 9D (`process-intelligence`) | Once, when you first run a section that needs `az` |
| **Dataverse CLI / MCP** | Section 1 (`dataverse`) — shares one MSAL cache with Python SDK | Section 1 (if not already connected) |
| **Power Apps Code CLI (`pa`)** | Section 5 (`code-apps-preview`) | First `pa app init` in Lab 5.1 (browser login) |
| **Managed Runtime CLI (`ms`)** | Section 6 (`copilot-managed-runtime`) | `ms auth login` in Lab 6.1 |
| **Workload MCPs** | Section 3 (FlowAgent), Section 4 (Canvas Studio tab), Section 8 (Copilot Studio) | Host-managed sign-in when you open that section |

## Two Ways to Set Up Your Lab Tables (Path A vs. Path B)

After **Lab 0.1** confirms your target environment, choose the pace that fits
your goal:

- **Path A — Full Build (Tests the Dataverse plugin):** Complete **Lab 0.2** and
  **[Section 1 · Dataverse](../01-dataverse/README.md)** (`Labs 1.1–1.4`) to
  build the publisher, unmanaged solution, 4 custom tables, relationships,
  alternate keys, and sample data hands-on with `dv-solution`, `dv-metadata`,
  `dv-data`, `dv-query`, and `dv-security`.
- **Path B — Fast-Track Starter Solution (~2 min):** Import the pre-built
  unmanaged starter solution (see
  [`assets/starter-solution/README.md`](../../assets/starter-solution/README.md))
  and seed the CSVs in Lab 1.3 — then jump straight into **Model-Driven Apps +
  Generative Pages**, **Power Automate**, **Canvas Apps**, **Code Apps**,
  **Copilot Managed Runtime**, or **Power Pages**!

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [0.1](01-preflight-and-environment.md) | Pick Your Target Environment & Quick Preflight | ~5 min | `power-platform-router` *(optional)* or `pac auth create --deviceCode` + `pac env list` |
| [0.2](02-create-publisher-and-solution.md) | Create Custom Publisher & Single Lab Solution | ~10 min | `dv-solution` (or `pac` fallback), `lab-navigator` |

---

Open **[Lab 0.1 — Pick Your Target Environment & Quick Preflight](01-preflight-and-environment.md)** to read the step breakdown and copy its prompt, or type `Start lab`.
