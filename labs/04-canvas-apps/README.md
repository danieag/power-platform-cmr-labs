# Section 4 · Canvas Apps with Live Studio Coauthoring

Co-build a responsive **Contoso Field Check-In** Canvas App live inside your open **Power Apps Studio** tab using the **`canvas-apps` plugin** — watching screens, filters, and forms appear in real time as your AI agent edits the app with you.

## Quick Facts

- **Plugin:** `canvas-apps` *(Canvas Authoring MCP from `microsoft/power-platform-skills` — needs .NET 10 SDK)*
- **Time:** ~35 min
- **Key Tip:** Keep your Power Apps Studio browser tab open with **Coauthoring** enabled for the whole section
- **Standalone:** Yes — works with sample data or any Dataverse/SharePoint table if you skipped Section 1

## What You'll Build (Visual Preview)

![Contoso Field Check-In — Responsive Multi-Screen Asset Directory Generated Live in Power Apps Studio via Canvas Authoring MCP (Labs 4.3–4.4)](../../docs/images/sec04-canvas-app-field-checkin-directory.png)
![Live Coauthoring Session — Canvas Authoring Agent Editing via MCP with All 3 Lab Dataverse Tables Bound in Studio (Labs 4.1–4.2)](../../docs/images/sec04-mcp-coauthoring-and-dataverse-tables.png)

## Skills in This Plugin (`canvas-apps`)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `/configure-canvas-mcp` | Links your AI agent directly to your open Power Apps Studio coauthoring session from the Studio URL. | Connecting your agent to any existing or blank Canvas App so changes appear live in Studio. |
| `/add-data-source` | Walks you through binding tables in Studio's Data panel and verifies the exact live column schemas. | Preparing Dataverse or SharePoint tables so generated Power Fx formulas never guess column names. |
| `/canvas-app` *(Create)* | Plans screens, layouts, and controls in stages, then generates responsive multi-screen Canvas experiences live into Studio. | Rapidly scaffolding tablet or mobile field apps (directories, check-in forms, inspection screens). |
| `/canvas-app` *(Edit & Diagnostics)* | Syncs your latest Studio changes, makes targeted UI/formula updates, and runs App Checker & Accessibility checks. | Adding KPI banners, filter pills, or fixing performance and accessibility warnings on existing apps. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [4.1](01-create-app-and-connect-coauthoring.md) | Create Solution Canvas App & Connect MCP | ~5 min | `canvas-apps` (`/configure-canvas-mcp`) |
| [4.2](02-bind-dataverse-tables.md) | Bind Lab Dataverse Tables in Studio & Verify Schema | ~5 min | `canvas-apps` (`/add-data-source`) |
| [4.3](03-generate-field-checkin-screens.md) | Generate Multi-Screen Field Check-In Experience | ~15 min | `canvas-apps` (`/canvas-app` CREATE workflow) |
| [4.4](04-edit-screens-and-check-accessibility.md) | Targeted Edit, Accessibility & App Diagnostics | ~10 min | `canvas-apps` (`/canvas-app` EDIT + `check_accessibility`, `check_app`) |

---

Open **[Lab 4.1 — Create Solution Canvas App & Connect MCP](01-create-app-and-connect-coauthoring.md)** to begin.
