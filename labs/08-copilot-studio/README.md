# Section 8 · Copilot Studio: MCP-First Agents, Workflows & Code-First `msagent` (Preview)

Explore the full **Copilot Studio** developer & AI-authoring lifecycle — from
**MCP-first cloud authoring** (`@microsoft/copilot-studio-mcp@latest`: agents,
inline skills, knowledge file uploads, surgical patching, agent-callable
workflows, single-node draft testing, formal evaluation suites, Copilot Credits
governance, and classic-harness upgrades) to **Public Preview code-first Git
ALM** with **`msagent` CLI** (`Microsoft.Agents.Hosting.Cli`) and the
**`msagent-assistant`** plugin!

## Quick Facts

- **Surface:** `copilot-studio` MCP (`@microsoft/copilot-studio-mcp@latest`) + Optional **Public Preview** `msagent` CLI (`Microsoft.Agents.Hosting.Cli`) & `msagent-assistant` plugin
- **Time:** ~45 min core MCP (`8.1`–`8.4`) + ~35 min optional deep dives (`8.5`–`8.7`)
- **Workflow Style:** **MCP-first cloud authoring** (`8.1`–`8.5`) with zero local YAML required — plus optional **Public Preview** Git-backed `msagent` CLI (`8.6`) and a **Hybrid MCP + `msagent`** round-trip workflow (`8.7`)!
- **Standalone:** Yes — builds a **modern (GitHub Copilot) harness** agent ready for Copilot Studio, Microsoft 365 Copilot, Teams, and `Web app` / `MCP` / `A2A` channels *(see [KNOWLEDGE.md](KNOWLEDGE.md) for the exact harness difference when embedding inside Section 5 Code Apps or Section 6 CMR Apps)*.

## Skills & Tools in This Section

| Skill / Tool | What It Does | Common Use Cases |
| --- | --- | --- |
| `agent-authoring` *(MCP)* | Authors, validates, surgically `patch`es, uploads local knowledge files, configures channels/auth, and publishes cloud agents. | Standing up a grounded helpdesk/equipment agent with `InlineAgentSkill` SOPs, Dataverse/Work IQ MCP tools, and safe `dryRun` patches. |
| `workflow-design` & `workflow-authoring` *(MCP)* | Plans and saves validated agent workflows (including agent-callable **Skills** triggers and **Inline Agent** nodes with structured outputs). | Turning multi-step triage digests into reusable `WorkflowTool` actions attached straight to your agent. |
| `workflow-troubleshooting` *(MCP)* | Tests **one node** on an unpublished draft (`test_node`), grades Inline Agent nodes, inspects runs, and applies approved repairs. | Verifying an AI prompt/connector step *before* publishing and diagnosing failed workflow runs cleanly. |
| `testing-and-credits` *(MCP)* | Runs multi-turn draft previews, generates/runs **formal evaluation suites**, and inspects real **Copilot Credits** usage & capacity (`get_consumption`). | Checking answer quality with `compareMeaning` suites and auditing credit capacity before release. |
| `classic-upgrade` *(MCP)* | Inventories classic standard-harness agents & workflows and creates **non-destructive** modern-harness copies with side-by-side evals. | Safely modernizing legacy Copilot Studio bots without ever altering or disabling the classic source. |
| `msagent` CLI & `msagent-assistant` *(Optional · Public Preview)* | Local Git-backed YAML/JSON authoring, `SKILL.md` bundles, named `dev` → `test` → `prod` deployments, CSV evals, `test playground` & in-app Chat Canvas. | Engineering teams combining cloud MCP discovery with Git PR reviews, CI/CD regression suites, and multi-env promotion. |

## Chapters

| Chapter | Topic | Time | Skills & Tools Exercised |
| --- | --- | --- | --- |
| [8.1](01-author-equipment-desk-agent.md) | Connect MCP, Discover Resources & Author the Equipment Desk Agent Draft | ~10 min | `copilot-studio` MCP (`agent-authoring`, `discover_resources`, `InlineAgentSkill`, Dataverse MCP) |
| [8.2](02-enrich-knowledge-patch-and-settings.md) | Enrich Your Agent: Knowledge Uploads, Surgical Patching & Settings | ~10 min | `manage_agents` (`get_definition` outline, `upload_knowledge_file`, `patch` + `dryRun`, Work IQ / M365 MCP, auth/memory gates) |
| [8.3](03-workflows-inline-ai-and-troubleshooting.md) | Agent Workflows: Plan, Author, Single-Node Draft Test & Troubleshoot | ~12 min | `workflow-design`, `workflow-authoring`, `workflow-troubleshooting` (`test_node`, node evals, `WorkflowTool` attach) |
| [8.4](04-preview-eval-suites-credits-and-publish.md) | Preview, Formal Evaluation Suites, Copilot Credits & Publish / Channels | ~12 min | `testing-and-credits` (multi-turn `test`, `generate/create/start_evaluation_run`, `get_consumption`), `publish` & `set_channel` |
| [8.5](05-optional-classic-harness-upgrade.md) | **Optional:** Classic-to-Modern Harness Upgrade (`classic-upgrade`) | ~10 min | `classic-upgrade` (`list_classic`, `get_upgrade_inventory`, `create_upgrade_plan/copy`, upgrade evals) |
| [8.6](06-optional-msagent-cli-and-plugin.md) | **Optional (Public Preview):** Code-First Agents with `msagent` CLI & `msagent-assistant` Plugin | ~15 min | `Microsoft.Agents.Hosting.Cli` (`msagent`), optional `msagent-assistant` (9 skills + Chat Canvas) |
| [8.7](07-optional-hybrid-mcp-and-msagent.md) | **Optional (Public Preview):** Hybrid Workflow — Using `copilot-studio` MCP & `msagent` CLI Together | ~12 min | `copilot-studio` MCP **+** `msagent` (`--mcs-clone-agent-id`, drift protection, `agent pull`, `git diff`, `get_consumption`) |

---

Open **[Lab 8.1 — Connect MCP, Discover Resources & Author the Equipment Desk Agent Draft](01-author-equipment-desk-agent.md)** to begin *(or scan **[KNOWLEDGE.md](KNOWLEDGE.md)** first for the full MCP + `msagent` architecture map)*.
