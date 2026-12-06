# Section 8 · Copilot Studio: MCP-First Agent & Workflow Authoring

Create, test, and publish a cloud **Contoso Equipment Desk Agent** and an automated **Agent Workflow** directly through the official **Copilot Studio MCP server** — no local YAML cloning required.

## Quick Facts

- **Surface:** `copilot-studio` MCP (`@microsoft/copilot-studio-mcp@latest`)
- **Time:** ~30 min
- **Workflow Style:** **MCP-first cloud authoring** — builds & saves drafts straight in your environment (no `pac copilot clone` needed). *(Want Git-backed code-first SDLC & `dev`/`test`/`prod` deployments for Copilot Studio agents instead? Try **[Lab 6.9 — Optional: `msagent` CLI (Ignite Preview)](../06-copilot-managed-runtime/09-optional-msagent-cli-copilot-studio.md)**!)*
- **Standalone:** Yes — builds a **modern (GitHub Copilot) harness** agent ready for Copilot Studio, Microsoft 365 Copilot, Teams, and `Web app` / `MCP` / `A2A` channels *(see [KNOWLEDGE.md](KNOWLEDGE.md) for the exact harness difference when embedding inside Section 5 Code Apps or Section 6 CMR Apps)*.

## Skills in This Server (`copilot-studio` MCP)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `agent-authoring` | Creates, configures, and publishes Copilot Studio AI agents directly in the cloud with verified knowledge & tools. | Standing up an internal helpdesk, IT/field support assistant, or equipment Q&A agent from plain English. |
| `workflow-design` | Plans clean, reliable agent workflows before building — clarifying triggers, data sources, AI steps, and outputs. | Designing multi-step triage digests or escalation routines without over-complicating them. |
| `workflow-authoring` | Validates and saves agent workflows directly into your Copilot Studio environment. | Turning a workflow plan into an executable, versioned agent flow. |
| `testing-and-credits` | Tests draft agents & workflows before publishing and checks real **Copilot Credits** usage and remaining capacity. | Verifying agent answers and estimating real credit cost before rolling out to users. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [8.1](01-author-equipment-desk-agent.md) | Author the Equipment Desk Agent Draft | ~10 min | `copilot-studio` MCP (`agent-authoring`), `power-platform-router` |
| [8.2](02-design-and-author-workflow.md) | Plan & Author a Copilot Studio Workflow | ~10 min | `copilot-studio` MCP (`workflow-design`, `workflow-authoring`) |
| [8.3](03-preview-evaluate-and-credits.md) | Preview, Evaluate, Check Credits & Publish | ~10 min | `copilot-studio` MCP (`testing-and-credits`) |

---

Open **[Lab 8.1 — Author the Equipment Desk Agent Draft](01-author-equipment-desk-agent.md)** to begin.
