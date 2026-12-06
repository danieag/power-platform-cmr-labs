# Copilot Studio — Knowledge & Authoring Guide

Copilot Studio supports **three distinct AI-assisted authoring families** today — and you can even combine **MCP-first cloud authoring** with the **Public Preview `msagent` CLI** on the exact same agent! Spend 2 minutes scanning how the MCP toolset, workflows, evaluations, `msagent`, and harness boundaries fit together before starting Section 8.

## 1. Three Copilot Studio Authoring Families Compared

| Authoring Path | Where Used in These Labs | How It Works | Best For |
| --- | --- | --- | --- |
| **MCP-First Cloud Authoring** ([`@microsoft/copilot-studio-mcp`](https://github.com/microsoft/copilot-studio-mcp)) | **Section 8** *(Labs 8.1–8.5)* | Launches via `npx -y @microsoft/copilot-studio-mcp@latest` (stdio); authors modern-harness agents & workflows directly in the cloud with **zero local YAML required** | Fastest cloud iteration, live connection/model discovery, local knowledge file uploads, surgical `patch`ing, single-node draft tests, formal eval suites, credit analytics & classic upgrades |
| **`msagent` CLI & `msagent-assistant` Plugin (Public Preview)** ([`microsoft/AgentHosting.Cli`](https://github.com/microsoft/AgentHosting.Cli)) | **Section 8** *(Optional Labs 8.6–8.7)* & **Lab 6.9** | `.NET 10` global tool (`dotnet tool install microsoft.agents.hosting.cli --prerelease -g`) + optional 9-skill plugin & in-app Chat Canvas; stores local Git-backed YAML/JSON & `SKILL.md` bundles | Engineering teams wanting Git PR diffs, `dev` → `test` → `prod` deployment slots, per-slot connection bindings, automated CSV CI/CD eval suites & local Playground testing |
| **Classic Local YAML Plugin** (`agent.mcs.yml` + Manage/Advisor/Author/Test) | Legacy / existing cloned classic agents | Clones classic standard-harness agents locally, edits YAML, pushes back, and tests via DirectLine/Kit | Maintaining existing classic-YAML repositories (or use **Lab 8.5 `classic-upgrade`** to non-destructively copy them to the modern harness!) |

> [!TIP] Best Together — The Hybrid MCP + `msagent` Loop (Lab 8.7)
> You don't have to pick only one! Prototype, upload knowledge files, wire workflows, and audit Copilot Credits in the cloud with **`copilot-studio` MCP** (`8.1`–`8.4`), then **clone** that exact agent into Git with **`msagent` CLI** (`8.7`) for PR reviews, reusable `SKILL.md` bundles, CSV regression suites, and multi-environment promotion — pulling cloud changes safely via `msagent agent pull`!

## 2. Full `copilot-studio` MCP Tool & Skill Catalog

Once signed in and bound to an environment, `@microsoft/copilot-studio-mcp@latest` exposes **5 core tools** and **6 guidance skills**:

| MCP Tool | Key Capabilities Explored in Section 8 |
| --- | --- |
| **`discover_resources`** | `describe_actions` (exact side-effect contracts), `list_connections` (verified Dataverse logical `connectionReference` names & `connectionId`s), `search_operations`, `get_operation_schema`, `callable_workflows`, `connectable_agents`, `foundry_knowledge_bases` |
| **`manage_agents`** | `list`, `get_summary`, `get_definition` (`view: "outline"` & component reads), `validate`, `create`, `update`, **`patch`** (`dryRun: true` + `expectedRevision`), **`upload_knowledge_file`**, multi-turn **`test`** (`conversationId`), **`generate/create/start/get_evaluation_*`**, **`publish`** / `get_publish_status`, `set_channel`, sharing, and **`classic-upgrade`** (`list_classic` → `create_upgrade_copy`) |
| **`manage_workflows`** | `list`, `get_summary`, `get_definition`, `validate`, `create`, `update`, **`test_node`** (test one AI/connector step on an *unpublished* draft!), **`generate/set/run_node_evaluation`** (judge-model grading on Inline Agent nodes), `publish`, `test`, `list_runs`, `inspect_run`, `list_run_actions`, and classic workflow upgrades |
| **`get_consumption`** | `environment_capacity` (entitlements), `agent_usage`, `workflow_usage`, `workflow_inline_agent_node_usage` (includes nonbillable quantities), `agents_and_workflows_breakdown`, and `environment_insights` |
| **`get_copilot_studio_skills`** | Loads authoritative guidance & schemas: `agent-authoring` (+ `configuration.md`, `models.json`, `resources/patch.md`), `workflow-design`, `workflow-authoring`, `workflow-troubleshooting`, `testing-and-credits`, and `classic-upgrade` |

> [!IMPORTANT] Always Prefer MCP Tools & Surgical `patch` on Modern Agents
> - When wiring M365 or Dataverse tools in `agent-authoring`, prefer **first-party MCP tools** (`shared_commondataserviceforapps` → `InvokeMCP`, Teams/Outlook/SharePoint/OneDrive MCP, or Work IQ MCP requiring **both** `shared_a365copilotchatmcp` + `shared_a365memcp`) over duplicating granular connector actions.
> - Use **`manage_agents(action=patch)`** (with `view: "outline"` and `dryRun: true`) for day-2 edits — `update` replaces the whole definition and deletes omitted tools or knowledge sources!

## 3. Drafts, Evaluations, Drift Protection & Explicit Gates

- **Drafts vs. Published Versions:** Saving an agent or workflow via MCP writes a **cloud draft** only — live users are unaffected until you explicitly approve `publish` (and verify `get_publish_status` = `Finished`).
- **Real Side Effects & Copilot Credits:** Draft previews (`manage_agents(action=test)`), single-node draft tests (`manage_workflows(action=test_node)`), formal evaluation runs, and `msagent` `deploy` / `eval run` / `test ask` / `playground` invoke real cloud services, can trigger connected tools, and **consume Copilot Credits**.
- **Public Preview `msagent` Drift & Pull Safety (Labs 8.6–8.7):** When combining MCP cloud edits with local `msagent` Git workspaces, `msagent agent deploy` refuses if the cloud changed since your last sync. Always commit/back up local changes and run **`msagent agent pull`** to reconcile via `git diff` rather than blindly passing `--overwrite`.

## 4. Copilot Credits & Standard vs. Modern Harness Integration

- **Live Consumption Visibility (`get_consumption`):** Inspect real Copilot Credits usage (UTC date ranges with reporting lag — `noRecords`/`unreported` is not measured zero!) and point-in-time `environment_capacity` (`unlimited`, `notEntitled`, `unknown`, `metered`) directly through MCP.
- **Embedding inside Section 5 Code Apps & Section 6 CMR Apps:**
  - **Standard-harness agents** are easily supported out of the box via **`/add-mcscopilot`** (`shared_microsoftcopilotstudio` → `ExecuteCopilotAsyncV2`).
  - **Modern / GitHub Copilot harness agents** — including the **Contoso Equipment Desk Agent** created by `copilot-studio` MCP in Section 8 — cannot currently be invoked via `ExecuteCopilotAsyncV2` because `ExecuteCopilotAsyncV2OnAgenticRuntime` is internal-only (`microsoft/Copilot-Managed-Runtime#16`), and `@microsoft/agents-copilotstudio-client` currently supports standard-harness agents only.
  - **Three working patterns for modern-harness agents today:**
    1. **`Web app` channel `<iframe>` + CMR CSP:** Enable the agent's `Web app` channel and have an admin allow its origin in `frame-src` / `child-src` (**M365 Admin Center → Apps → Settings → Environment groups → Content security policy**).
    2. **`MCP client` or `A2A client` channel (Preview) → Power Platform Custom Connector / MCP server:** Register Entra delegated permissions (`MCS.InvokeAsMCP` / `MCS.InvokeAsA2A`, app ID `6f46e6ed-07bf-4616-80f0-47546850f654`), wrap the endpoint in a Power Platform Custom Connector / MCP server, allow it in ACP, and call it programmatically from **both** Code Apps and CMR with full user identity passthrough and no CSP changes.
    3. **Standard-harness facade agent:** Invoke a standard-harness agent via `ExecuteCopilotAsyncV2`, optionally delegating to your modern-harness agent via **A2A connected agent** or a Power Automate flow.

<details>
<summary>See more: Official Documentation & Public Preview Links</summary>

- [Connect to Microsoft Copilot Studio with MCP (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/copilot-studio-mcp)
- [microsoft/copilot-studio-mcp on GitHub](https://github.com/microsoft/copilot-studio-mcp)
- [microsoft/AgentHosting.Cli (`msagent` CLI — Public Preview)](https://github.com/microsoft/AgentHosting.Cli)
- [`msagent-assistant` Copilot Studio CLI Plugin (Public Preview)](https://github.com/microsoft/AgentHosting.Cli/blob/main/.github/plugins/msagent-assistant/README.md)

</details>
