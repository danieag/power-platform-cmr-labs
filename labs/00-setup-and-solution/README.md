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

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [0.1](01-preflight-and-environment.md) | Preflight & Verify Target Environment | ~5 min | `power-platform-router` *(recommended / optional)*, active CLI/MCP checks |
| [0.2](02-create-publisher-and-solution.md) | Create Custom Publisher & Single Lab Solution | ~10 min | `dv-solution` (or `pac` fallback), `lab-navigator` |

---

Start with **[Lab 0.1 — Preflight & Verify Saved Environment](01-preflight-and-environment.md)** or type `Start lab`.
