# Lab 8.1 — Author the Equipment Desk Agent Draft

> **Section:** 8 · Copilot Studio | **Time:** ~10 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-studio` MCP (`agent-authoring`), `power-platform-router`

## Goal

Connect to your saved environment `<YOUR_ENV_ALIAS>` via Copilot Studio MCP and
author a complete saved draft of the **Contoso Equipment Desk Agent** using
MCP-first `agent-authoring` — giving technicians an AI assistant that helps
triage equipment issues, explains warranty & cost-approval thresholds (> 1,000
requires approval justification), and connects to your Dataverse / operational
tools.

## How It Works (Step-by-Step & Skills Breakdown)

1. **MCP environment binding (`copilot-studio` MCP):** Verifies `copilot_studio_status` and binds your environment directly via `copilot_studio_select_environment` (no local `agent.mcs.yml` clone needed).
2. **Cloud draft authoring (`agent-authoring`):** Uses `discover_resources` to inspect real tools/connections, authors instructions enforcing Contoso's > 1,000 approval rule, and saves a revision-protected **draft** agent without publishing prematurely.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 8.1` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active Copilot Studio MCP setup), verify copilot_studio_status and select <YOUR_ENV_ALIAS>'s EnvironmentId automatically with copilot_studio_select_environment, then use the Copilot Studio MCP agent-authoring skill (MCP-first cloud authoring — do NOT try to clone classic agent.mcs.yml files) to create a saved draft agent named "Contoso Equipment Desk Agent":

1. Clear system instructions: act as the Contoso Equipment & Service Hub operations assistant; triage equipment condition & warranty risks, enforce our approval rule (service requests estimated over 1,000 require an Approval Justification before repair), and provide concise, actionable checklists for field technicians.
2. Discover available connections/tools in <YOUR_ENV_ALIAS> (discover_resources) and propose attaching relevant read/query capabilities for our Equipment Assets & Service Requests data (only attaching verified bindings after my approval).
3. Save the complete draft agent (do NOT publish yet — we will test and preview first in Lab 8.3) and confirm its saved agent ID.
```

## What to Expect & Approvals

- `power-platform-router` checks `copilot_studio_status` and selects `<YOUR_ENV_ALIAS>` automatically without making you browse an environment picker again.
- `agent-authoring` saves a revision-protected **draft** agent first and keeps publishing as a separate explicit decision in Lab 8.3.

## Verify It Worked

- [ ] `copilot_studio_status` confirms active sign-in to `<YOUR_ENV_ALIAS>`.
- [ ] **Contoso Equipment Desk Agent** exists as a saved draft in Copilot Studio with clear instructions and verified components.
- [ ] *(Optional ALM tip)* You can add the Copilot Studio agent to `<YOUR_SOLUTION_NAME>` in Maker Portal → Solutions → **Add existing → Agent**.

## Troubleshooting

- **Copilot Studio MCP needs sign-in:** Select the inline **Sign in** action or open **Customize > Installed**, locate the `copilot-studio` MCP server, and click **Sign in** (do not run CLI-only slash commands in the desktop app).

## Next Step

- Continue to **[Lab 8.2 — Plan & Author a Copilot Studio Workflow](02-design-and-author-workflow.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
