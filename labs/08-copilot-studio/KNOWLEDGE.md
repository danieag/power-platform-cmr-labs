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
- Once verified and published, your **Equipment Desk Agent** works natively in Copilot Studio, Microsoft 365 Copilot, Teams, and `Web app` / `MCP` / `A2A` channels!

## 4. Copilot Credits & Standard vs. Modern Harness Integration

- **Live Consumption Visibility (`get_consumption`):** Before rolling an agent out to a team, inspect real Copilot Credits usage and remaining environment capacity directly through the MCP server.
- **Embedding inside Section 5 Code Apps & Section 6 CMR Apps:**
  - **Standard-harness agents** are easily supported out of the box via **`/add-mcscopilot`** (`shared_microsoftcopilotstudio` → `ExecuteCopilotAsyncV2`).
  - **Modern / GitHub Copilot harness agents** — including the **Contoso Equipment Desk Agent** created by `copilot-studio` MCP in Section 8 — cannot currently be invoked via `ExecuteCopilotAsyncV2` because `ExecuteCopilotAsyncV2OnAgenticRuntime` is internal-only (`microsoft/Copilot-Managed-Runtime#16`), and `@microsoft/agents-copilotstudio-client` currently supports standard-harness agents only.
  - **Three working patterns for modern-harness agents today:**
    1. **`Web app` channel `<iframe>` + CMR CSP:** Enable the agent's `Web app` channel and have an admin allow its origin in `frame-src` / `child-src` (**M365 Admin Center → Apps → Settings → Environment groups → Content security policy**).
    2. **`MCP client` or `A2A client` channel (Preview) → Power Platform Custom Connector / MCP server:** Register Entra delegated permissions (`MCS.InvokeAsMCP` / `MCS.InvokeAsA2A`, app ID `6f46e6ed-07bf-4616-80f0-47546850f654`), wrap the endpoint in a Power Platform Custom Connector / MCP server, allow it in ACP, and call it programmatically from **both** Code Apps and CMR with full user identity passthrough and no CSP changes.
    3. **Standard-harness facade agent:** Invoke a standard-harness agent via `ExecuteCopilotAsyncV2`, optionally delegating to your modern-harness agent via **A2A connected agent** or a Power Automate flow.

<details>
<summary>See more: Expanding Section 8 Later</summary>

Section 8 is structured so additional optional deep-dive chapters (advanced knowledge grounding, MCP tool bindings, autonomous triggers, multi-agent orchestration, channel publishing to Teams/M365 Copilot, and evaluation suites) can plug straight in right after Lab 8.3!

</details>
