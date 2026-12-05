# Copilot Studio — Knowledge & Authoring Guide

Copilot Studio supports **three distinct AI-assisted authoring families** today. Spend 2 minutes understanding when to use each one — plus how drafts, workflows, and Copilot Credits work — before running Section 8.

## 1. Three Copilot Studio Authoring Families Compared

| Authoring Path | Where Used in These Labs | How It Works | Best For |
| --- | --- | --- | --- |
| **MCP-First Cloud Authoring** (`@microsoft/copilot-studio-mcp`) | **Section 8** *(Labs 8.1–8.3)* | Authors agents & workflows directly in the cloud via MCP — **zero local YAML cloning required** | Fastest cloud iteration, natural-language agent & workflow creation, instant draft preview & credit checks |
| **`msagent` CLI (Ignite Preview)** (`Microsoft.Agents.Hosting.Cli`) | **Section 6** *(Optional Lab 6.9)* | Local Git-backed YAML/JSON files, PR diffs, CSV/generated evaluations, named `dev` → `test` → `prod` deployments | Engineering teams wanting full Git SDLC, regression test sets, and multi-environment promotion |
| **Classic Local YAML Plugin** (`agent.mcs.yml` + Manage/Advisor/Author/Test) | Legacy / existing cloned agents | Clones an existing cloud agent locally (`agent.mcs.yml`), edits YAML, pushes back, and tests via DirectLine/Kit | Maintaining existing classic-YAML repositories or migrating legacy topic trees |

> [!TIP] Why Section 8 Starts MCP-First
> MCP-first authoring lets you go from plain English to a grounded cloud **Equipment Desk Agent** + **Agent Workflow** in minutes with zero local file drift — and you can combine it anytime with **`msagent` (Lab 6.9)** when you want Git-based multi-environment ALM!

## 2. Conversational Agents vs. Agent Workflows

- **Agents (`agent-authoring` — Lab 8.1):** Open-ended conversational assistants combining system instructions, grounded knowledge sources (Dataverse, SharePoint, web), and callable tools/connectors.
- **Agent Workflows (`workflow-design` → `workflow-authoring` — Lab 8.2):** Deterministic, repeatable multi-step routines (like a scheduled triage digest or structured escalation pipeline) where you design triggers, inputs, AI steps, and outputs upfront before authoring.

> [!IMPORTANT] Always Plan Workflows Before Authoring
> Running `workflow-design` before `workflow-authoring` validates triggers, data sources, and connector references upfront so your saved workflow compiles cleanly on the first pass.

## 3. Draft Preview, Evaluations & Explicit Publishing Gate

Editing an agent via MCP saves changes to a **cloud draft** — live users are unaffected until you explicitly publish!
- Use **`testing-and-credits` (Lab 8.3)** to run preview conversations and verify grounded responses against your draft *before* publishing.
- Once verified and published, your **Equipment Desk Agent** can also be invoked directly from your **Section 5 Code App** (`/add-mcscopilot`) and **Section 6 CMR App** (Lab 6.7)!

## 4. Copilot Credits & Harness Nuances

- **Live Consumption Visibility (`get_consumption`):** Before rolling an agent out to a team, inspect real Copilot Credits usage and remaining environment capacity directly through the MCP server.
- **Standard vs. Agentic Harness Note:** When calling a published Copilot Studio agent from external apps via the `microsoftcopilotstudio` connector (`ExecuteCopilotAsyncV2`), **standard-harness** agents work out of the box *(new Agentic Runtime / GitHub Copilot harness invocation is currently internal-only per `microsoft/Copilot-Managed-Runtime#16`)*.

<details>
<summary>See more: Expanding Section 8 Later</summary>

Section 8 is structured so additional optional deep-dive chapters (advanced knowledge grounding, MCP tool bindings, autonomous triggers, multi-agent orchestration, channel publishing to Teams/M365 Copilot, and evaluation suites) can plug straight in right after Lab 8.3!

</details>
