# Section 4 · Canvas Apps with Live Studio Coauthoring

Build and iteratively enhance a responsive **Contoso Field Check-In** Canvas App
inside solution `<YOUR_SOLUTION_NAME>` using the **`canvas-apps` plugin** and
the **Canvas Authoring MCP server** — watching `.pa.yaml` screens compile live
straight into your open Power Apps Studio session.

## Required Plugin & Prerequisites

- `canvas-apps` *(from `microsoft/power-platform-skills` — requires Git and **.NET 10 SDK**)*
- An open **Power Apps Studio** browser tab for a saved Canvas App created inside `<YOUR_SOLUTION_NAME>` with **Settings → Updates → Coauthoring** enabled.
- **Important:** keep that Power Apps Studio browser tab open for the entire section; closing it ends the MCP coauthoring session.

## Standalone Option

If you skipped Section 1, you can still run Labs 4.1, 4.3, and 4.4 using
in-memory sample data (or connect any existing Dataverse/SharePoint table in
Lab 4.2).

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [4.1](01-create-app-and-connect-coauthoring.md) | Create Solution Canvas App & Connect MCP | ~5 min | `canvas-apps` (`/configure-canvas-mcp`) |
| [4.2](02-bind-dataverse-tables.md) | Bind Lab Dataverse Tables in Studio & Verify Schema | ~5 min | `canvas-apps` (`/add-data-source`) |
| [4.3](03-generate-field-checkin-screens.md) | Generate Multi-Screen Field Check-In Experience | ~15 min | `canvas-apps` (`/canvas-app` CREATE workflow) |
| [4.4](04-edit-screens-and-check-accessibility.md) | Targeted Edit, Accessibility & App Diagnostics | ~10 min | `canvas-apps` (`/canvas-app` EDIT + `check_accessibility`, `check_app`) |

---

Start with **[Lab 4.1 — Create Solution Canvas App & Connect MCP](01-create-app-and-connect-coauthoring.md)** or type `Run Lab 4.1`.
