# Lab 8.2 — Enrich Your Agent: Knowledge Uploads, Surgical Patching & Settings

> **Section:** 8 · Copilot Studio | **Time:** ~10 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-studio` MCP (`agent-authoring`, `manage_agents` `patch` / `upload_knowledge_file`, `discover_resources`)

## Goal

Go beyond basic agent creation and exercise the day-2 authoring capabilities of
**`copilot-studio` MCP**:
1. Inspect your agent cleanly with **outline & component reads** (`manage_agents(action=get_definition, view="outline")`) instead of dumping huge JSON payloads.
2. Upload a real local **Contoso Equipment SOP & Warranty Guide** file straight into the agent with **`upload_knowledge_file`**.
3. Apply **surgical edits with `manage_agents(action=patch)`** (previewing with `dryRun: true` and `expectedRevision` first!) — adding a second `InlineAgentSkill`, optionally binding **Work IQ MCP** or **Teams/Outlook MCP**, pinning a `ConnectorTool` input (`fixed` vs. `agent` mode), and reviewing **`authentication`** & opt-in **`agentMemory`** guardrails!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Outline inspection (`manage_agents(action=get_definition)`):** Reads `view: "outline"` first to retrieve stable component names (`component_...`) and the exact `expectedRevision` without losing untouched fields.
2. **Local knowledge file upload (`upload_knowledge_file`):** Generates a concise local Markdown SOP (`workspaces/contoso-agent-docs/contoso-equipment-sop.md`) covering safety escalation, warranty cutoffs, and approval thresholds, then uploads it directly as grounded agent knowledge.
3. **Surgical `patch` with dry-run preview (`agent-authoring/resources/patch.md`):** Adds/updates only the requested settings and components (`upsertComponents` / `settings`) with `dryRun: true` first so you review exact `changes` and diagnostics before saving the new draft revision.
4. **Governance-aware configuration (`agent-authoring/configuration.md`):** Reviews opt-in `agentMemory` tradeoffs (memory persists across preview and published channels!) and `definition.authentication` (`confirmAuthenticationChange: true` required before any sign-in/access change).

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed Lab 8.1 here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 8.2` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> on Copilot Studio MCP, load agent-authoring (including resources/patch.md and configuration.md), and enrich my saved draft "Contoso Equipment Desk Agent" without publishing yet:

1. Inspect the agent using `manage_agents(action=get_definition)` with `view: "outline"` and report its current `revision`, settings, and stable component names.
2. Create a concise local SOP file at `workspaces/contoso-agent-docs/contoso-equipment-sop.md` (covering Contoso's > 1,000 approval justification rule, 180-day warranty risk escalation, and bay lockout/tagout steps), ask my approval, and upload it directly to the agent using `upload_knowledge_file`.
3. Ask me which optional enrichments I want to apply via `manage_agents(action=patch)`:
   - Add a second `InlineAgentSkill` named `warranty-risk-check` (step-by-step warranty triage checklist)
   - Update `greetingText` and 3 matching conversation starters
   - Optionally attach Work IQ MCP (requires BOTH `shared_a365copilotchatmcp`/`mcp_m365copilot` AND `shared_a365memcp`/`mcp_MeServer` with verified references) or Outlook/Teams MCP (`shared_a365outlookmailmcp` / `shared_a365teamsmcp`) if connected in <YOUR_ENV_ALIAS>
   - Optionally inspect current `authentication` settings (keep defaults unless I explicitly approve `confirmAuthenticationChange: true`) and explain why `agentMemory` is opt-in before enabling it.
4. Run `manage_agents(action=patch)` with `dryRun: true` and `expectedRevision` first so I can review `changes` and diagnostics, then after my approval save the patch and confirm the new draft revision (do NOT publish yet).
```

## What to Expect & Approvals

- **`patch` vs. `update`:** `update` replaces the entire definition (omitting a tool or knowledge source deletes it!), whereas `patch` updates only what you name while still validating the whole merged agent.
- **Work IQ MCP rule:** Attaching Work IQ requires **both** `shared_a365copilotchatmcp` (`mcp_m365copilot`) and `shared_a365memcp` (`mcp_MeServer`) with `authMode: Invoker` and separate verified connection references — SharePoint/OneDrive Work IQ is not a substitute.
- **Authentication & Memory safety gates:** Any change to `definition.authentication` fails unless you explicitly approve it (`confirmAuthenticationChange: true`). If you turn on `agentMemory`, remember there is no isolated test memory — preview messages can read/write persistent memory!

## Verify It Worked

- [ ] `get_definition` (`view: "outline"`) surfaced stable component names and `expectedRevision`.
- [ ] `contoso-equipment-sop.md` uploaded cleanly via `upload_knowledge_file` as grounded knowledge.
- [ ] `manage_agents(action=patch)` passed `dryRun: true`, saved cleanly with `persisted: true`, and preserved all Lab 8.1 tools/skills!

## Troubleshooting

- **`revisionConflict` on patch:** Someone (or the Copilot Studio portal) saved a newer draft — re-read `get_definition(view="outline")` to get the latest `expectedRevision` and re-apply the patch without overwriting newer edits.
- **`componentSlotTaken`:** An existing component already has that display name — upsert that component by its existing stable `component_...` name or pick a distinct name.

## Next Step

- Continue to **[Lab 8.3 — Agent Workflows: Plan, Author, Single-Node Draft Test & Troubleshoot](03-workflows-inline-ai-and-troubleshooting.md)** — build an agent-callable workflow with an Inline Agent node, test a single node on the draft before publishing, and wire it onto your agent as a `WorkflowTool`!
