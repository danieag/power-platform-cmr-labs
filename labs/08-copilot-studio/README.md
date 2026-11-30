# Section 8 · Copilot Studio: MCP-First Agent & Workflow Authoring

Build and test an AI **Contoso Equipment Desk Agent** and a companion **Agent
Escalation Workflow** in your lab environment `<YOUR_ENV_ALIAS>` using the
official **Copilot Studio MCP server** (`@microsoft/copilot-studio-mcp@latest`)
installed by `danieag/power-platform-cmr-setup`.

## MCP-First vs. Classic Local YAML

- **This section uses the MCP-first cloud workflow** (`agent-authoring`,
  `workflow-design`, `workflow-authoring`, `testing-and-credits`) — no local
  `pac copilot clone` or `agent.mcs.yml` files are required!
- If you are maintaining a classic YAML-cloned agent instead, use the separate
  Copilot Studio YAML plugin (`Advisor` / `Author` / `Manage` / `Test`
  sub-agents).

## Required Setup

- `@microsoft/copilot-studio-mcp@latest` registered via `danieag/power-platform-cmr-setup` (`MCP` stage) and linked to `<YOUR_ENV_ALIAS>` via `power-platform-router`.
- **Standalone capable:** works completely standalone, and once published in Lab 8.3 it also unlocks `/add-mcscopilot` inside your Section 5 Power Apps Code App!

## Skills You'll Test in This Section

| Installed Skill | What It Does Behind the Scenes |
| --- | --- |
| `agent-authoring` | Authors revision-protected saved Copilot Studio agent drafts directly in the cloud via Copilot Studio MCP (`discover_resources`, verified bindings, explicit publish gate) — no local `agent.mcs.yml` clone needed. |
| `workflow-design`, `workflow-authoring` | Plans clean, reliable Copilot Studio workflows (steps, data coverage, AI usage, destination outputs) and saves validated workflow drafts with verified bindings. |
| `testing-and-credits` | Previews draft agents, runs workflow tests, and reports real Copilot Credits capacity & consumption via `get_consumption` without assuming zero usage. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [8.1](01-author-equipment-desk-agent.md) | Author the Equipment Desk Agent Draft | ~10 min | `copilot-studio` MCP (`agent-authoring`), `power-platform-router` |
| [8.2](02-design-and-author-workflow.md) | Plan & Author a Copilot Studio Workflow | ~10 min | `copilot-studio` MCP (`workflow-design`, `workflow-authoring`) |
| [8.3](03-preview-evaluate-and-credits.md) | Preview, Evaluate, Check Credits & Publish | ~10 min | `copilot-studio` MCP (`testing-and-credits`) |

---

Open **[Lab 8.1 — Author the Equipment Desk Agent Draft](01-author-equipment-desk-agent.md)** to read the full step breakdown and copy its prompt into your agent.
