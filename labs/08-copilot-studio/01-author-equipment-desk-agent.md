# Lab 8.1 — Connect MCP, Discover Resources & Author the Equipment Desk Agent Draft

> **Section:** 8 · Copilot Studio | **Time:** ~10 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-studio` MCP (`agent-authoring`, `discover_resources`, `manage_agents`), `power-platform-router`

## Goal

Connect to your saved environment `<YOUR_ENV_ALIAS>` via **`copilot-studio`
MCP**, discover live connector/MCP tools and available AI models, and author a
rich saved draft of the **Contoso Equipment Desk Agent** using MCP-first
**`agent-authoring`** (modern GitHub Copilot harness) — complete with an
**`InlineAgentSkill`** SOP enforcing your > 1,000 approval justification rule
and verified **Dataverse MCP** (`shared_commondataserviceforapps` → `InvokeMCP`)
or connector read bindings!

## How It Works (Step-by-Step & Skills Breakdown)

1. **MCP environment binding & capability discovery (`copilot_studio_status` → `copilot_studio_select_environment` → `discover_resources`):** Binds `<YOUR_ENV_ALIAS>` directly without cloning classic `agent.mcs.yml` files, inspects `agent-authoring/models.json` and `schema.json`, and queries `discover_resources(action=list_connections)` + `search_operations` to find real verified connection references.
2. **Rich cloud draft authoring (`agent-authoring`):** Authors a complete modern-harness draft with system persona/instructions, greeting & conversation starters, an embedded **`InlineAgentSkill`** (`equipment-triage-sop` procedural checklist), and approved **Dataverse MCP (`InvokeMCP`)** or connector tools — saving a revision-protected **draft** without publishing prematurely.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 8.1` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active Copilot Studio MCP setup), verify `copilot_studio_status` and select <YOUR_ENV_ALIAS>'s EnvironmentId automatically with `copilot_studio_select_environment`, then use Copilot Studio MCP `agent-authoring` (read `SKILL.md`, `schema.json`, and `models.json` first — MCP-first cloud authoring on the modern GitHub Copilot harness, do NOT clone classic `agent.mcs.yml` files) to create a saved draft agent named "Contoso Equipment Desk Agent":

1. First run read-only discovery (`discover_resources(action=list_connections)` and `manage_agents(action=list)`) to confirm available verified connection references in <YOUR_ENV_ALIAS> — especially Dataverse MCP (`shared_commondataserviceforapps` / `InvokeMCP`) — and report the available model choices from `models.json` (using the default model unless I pick another).
2. Design a rich saved draft with:
   - Clear system instructions as the Contoso Equipment & Service Hub operations assistant (concise field-technician checklists, warranty risk triage, and strict adherence to verified data).
   - An embedded `InlineAgentSkill` named `equipment-triage-sop` containing a concrete step-by-step triage procedure enforcing Contoso's approval rule (service requests estimated over 1,000 require an Approval Justification before repair).
   - A friendly greeting and 3 practical conversation starters (whose title and text match identically per schema rules).
   - Proposed verified Dataverse MCP (`InvokeMCP`, `authMode: Invoker`) or connector tool bindings for our Equipment Assets & Service Requests tables (present for my approval before attaching!).
3. Optionally validate first (`manage_agents(action=validate)`), then after my approval save the complete **draft** agent (`manage_agents(action=create)` — do NOT publish yet!) and confirm its saved `agentId`, `revision`, and verified readback.
```

## What to Expect & Approvals

- `power-platform-router` checks `copilot_studio_status` and selects `<YOUR_ENV_ALIAS>` automatically without making you browse an environment picker again.
- `agent-authoring` prefers **MCP tools** (`shared_commondataserviceforapps` → `InvokeMCP`) over duplicating granular connector actions when available, uses exact Dataverse logical `connectionReference` names (never guessed IDs), and saves a revision-protected **draft** first while keeping publishing as an explicit decision in Lab 8.4.

## Verify It Worked

- [ ] `copilot_studio_status` confirms active sign-in to `<YOUR_ENV_ALIAS>`.
- [ ] **Contoso Equipment Desk Agent** exists as a saved modern-harness draft with verified `agentId`, `revision`, greeting/starters, `InlineAgentSkill` (`equipment-triage-sop`), and approved Dataverse MCP / connector bindings.
- [ ] *(Optional ALM tip)* You can add the Copilot Studio agent to `<YOUR_SOLUTION_NAME>` in Maker Portal → Solutions → **Add existing → Agent**.

## Troubleshooting

- **Copilot Studio MCP needs sign-in:** Select the inline **Sign in** action or open **Customize > Installed**, locate the `copilot-studio` MCP server, and click **Sign in** (do not run CLI-only slash commands in the desktop app).
- **No Dataverse connection reference discovered yet:** Create/authorize a Dataverse connection in `<YOUR_ENV_ALIAS>` (or start with an instructions + `InlineAgentSkill` draft first and attach Dataverse MCP via `patch` in Lab 8.2!).

## Next Step

- Continue to **[Lab 8.2 — Enrich Your Agent: Knowledge Uploads, Surgical Patching & Settings](02-enrich-knowledge-patch-and-settings.md)** — upload a real local Contoso SOP file and practice surgical `patch` edits with `dryRun: true`!
