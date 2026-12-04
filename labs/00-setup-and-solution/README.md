# Section 0 · Setup, Environment Verification & Single-Solution Anchor

Pick **one safe non-Production environment** and anchor **one unmanaged solution** (`<YOUR_SOLUTION_NAME>`) so every app, table, flow, and portal you build stays neatly grouped and easy to export or clean up later.

## Quick Facts

- **Plugin / Tools:** `power-platform-router` *(optional)*, `pac` CLI, `dv-solution`
- **Time:** ~7–15 min *(~2 min with Path B starter zip)*
- **Safety Gate:** Automatically blocks `Production` environments
- **Sign-In Model:** Just-in-time — only sign into PAC CLI here; other tools authenticate when their section starts

## Two Ways to Start (Inside Lab 0.2)

1. **Path A — Full Build (learn Dataverse too):** Create an empty unmanaged solution with your own prefix in Lab 0.2, then build all 4 tables hands-on in [Section 1 · Dataverse](../01-dataverse/README.md).
2. **Path B — Fast-Track Starter Import (~1 min):** Import [`ContosoEquipmentHub_Starter_Unmanaged.zip`](../../assets/starter-solution/README.md) in Lab 0.2 (all 4 tables, lookups, and keys pre-built with prefix `dny_`), seed sample data in Lab 1.3, and jump straight into Apps, Flows, Portals, or Agents.

## Skills in This Section

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `power-platform-router` *(optional)* | Remembers your environment alias, URL, and MCP server links across sessions so you don't repeat them. | Switching safely between Dev, Test, and Demo environments without typing URLs. |
| `pac` CLI | Connects to Power Platform, lists environments, and imports/exports solutions. | Quick environment checks, device-code login, and fast starter solution imports. |
| `dv-solution` | Creates publishers and unmanaged solutions and tracks solution components cleanly. | Starting a new project with a dedicated custom publisher prefix (avoiding `new_` / `Default`). |
| `lab-navigator` | Saves your chosen environment, solution, prefix, and lab progress locally across sessions. | Picking up right where you left off tomorrow with auto-filled copy prompts. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [0.1](01-preflight-and-environment.md) | Pick Your Target Environment & Quick Preflight | ~5 min | `power-platform-router` *(optional)* or `pac auth create --deviceCode` + `pac env list` |
| [0.2](02-create-publisher-and-solution.md) | Solution Setup: Create Empty Solution (Path A) or Import Starter Zip (Path B) | ~2–10 min | `dv-solution`, `pac solution import`, `lab-navigator` |

---

Open **[Lab 0.1 — Pick Your Target Environment & Quick Preflight](01-preflight-and-environment.md)** to begin, or type `Start lab`.
