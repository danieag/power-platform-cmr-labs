# Section 4 · Canvas Apps with Live Studio Coauthoring

Build and iteratively enhance a responsive **Contoso Field Check-In** Canvas App
inside solution `<YOUR_SOLUTION_NAME>` using the **`canvas-apps` plugin** and
the **Canvas Authoring MCP server** — watching `.pa.yaml` screens compile live
straight into your open Power Apps Studio session.

## What You'll Build (Visual Preview)

![Contoso Field Check-In — Responsive Multi-Screen Asset Directory Generated Live in Power Apps Studio via Canvas Authoring MCP (Labs 4.3–4.4)](../../docs/images/sec04-canvas-app-field-checkin-directory.png)
![Live Coauthoring Session — Canvas Authoring Agent Editing via MCP with All 3 Lab Dataverse Tables Bound in Studio (Labs 4.1–4.2)](../../docs/images/sec04-mcp-coauthoring-and-dataverse-tables.png)

## Required Plugin & Prerequisites

- `canvas-apps` *(from `microsoft/power-platform-skills` — requires Git and **.NET 10 SDK**)*
- An open **Power Apps Studio** browser tab for a saved Canvas App created inside `<YOUR_SOLUTION_NAME>` with **Settings → Updates → Coauthoring** enabled.
- **Important:** keep that Power Apps Studio browser tab open for the entire section; closing it ends the MCP coauthoring session.

## Standalone Option

If you skipped Section 1, you can still run Labs 4.1, 4.3, and 4.4 using
in-memory sample data (or connect any existing Dataverse/SharePoint table in
Lab 4.2).

## Skills You'll Test in This Section

| Installed Skill | What It Does Behind the Scenes |
| --- | --- |
| `/configure-canvas-mcp` | Parses `ENV_ID`, `APP_ID`, and `ENVIRONMENT_CATEGORY` from your open Power Apps Studio URL and connects the `.NET 10` Canvas Authoring MCP server to your live coauthoring tab. |
| `/add-data-source` | Guides you through adding Dataverse tables inside Power Apps Studio's Data panel (since coding agents cannot add Canvas connections programmatically) and verifies live schemas via `list_data_sources` + `get_data_source_schema`. |
| `/canvas-app` (CREATE) | Syncs into a clean `.pa.yaml`-only directory (`sync_canvas`), runs 5 staged design specialists (`functionality` → `screens` → `layout` → `discovery` → `builder`), and compiles live into Studio (`compile_canvas`). |
| `/canvas-app` (EDIT) | Pulls fresh YAML state, selects Direct/Partitioned/Planned edits while preserving control names and live bindings, and runs `check_accessibility` and `check_app` diagnostics. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [4.1](01-create-app-and-connect-coauthoring.md) | Create Solution Canvas App & Connect MCP | ~5 min | `canvas-apps` (`/configure-canvas-mcp`) |
| [4.2](02-bind-dataverse-tables.md) | Bind Lab Dataverse Tables in Studio & Verify Schema | ~5 min | `canvas-apps` (`/add-data-source`) |
| [4.3](03-generate-field-checkin-screens.md) | Generate Multi-Screen Field Check-In Experience | ~15 min | `canvas-apps` (`/canvas-app` CREATE workflow) |
| [4.4](04-edit-screens-and-check-accessibility.md) | Targeted Edit, Accessibility & App Diagnostics | ~10 min | `canvas-apps` (`/canvas-app` EDIT + `check_accessibility`, `check_app`) |

---

Open **[Lab 4.1 — Create Solution Canvas App & Connect MCP](01-create-app-and-connect-coauthoring.md)** to read the full step breakdown and copy its prompt into your agent.
