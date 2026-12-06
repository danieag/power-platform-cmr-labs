# Lab 8.4 — Preview, Formal Evaluation Suites, Copilot Credits & Publish / Channels

> **Section:** 8 · Copilot Studio | **Time:** ~12 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-studio` MCP (`testing-and-credits`, `agent-authoring`, `get_consumption`, `manage_agents`)

## Goal

Put **Contoso Equipment Desk Agent** through full pre-release QA, financial
governance, and controlled release using `copilot-studio` MCP:
1. **Multi-turn draft preview (`manage_agents(action=test)`):** Test realistic multi-turn triage conversations passing `conversationId` — verifying your SOP knowledge, `InlineAgentSkill`, Dataverse MCP tool, and attached `WorkflowTool`!
2. **Formal Evaluation Suites:** Use **`generate_evaluation_cases`** → review cases → **`create_evaluation_suite`** (selecting a grading method like `compareMeaning` or `General quality`) → **`start_evaluation_run`** (using a connected `shared_microsoftcopilotstudio` `connectionId`) → poll **`get_evaluation_run`** and analyze pass/fail verdicts!
3. **Full Copilot Credits Governance (`get_consumption`):** Inspect **`environment_capacity`** (entitlements), **`agent_usage`**, **`workflow_usage`**, **`workflow_inline_agent_node_usage`**, and **`environment_insights`** without ever mistaking `noRecords`/`unreported` for zero usage!
4. **Publish, Channels & Sharing:** Explicitly publish (`publish` + poll `get_publish_status` until `Finished`), optionally configure a channel (`set_channel`), and review published-agent sharing & the Standard vs. Modern Harness app-embedding boundary.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Multi-turn draft preview (`testing-and-credits`):** Runs `manage_agents(action=test)` on the persisted draft, continuing the same conversation via `conversationId` and inspecting status/errors (`agentRuntimeError` / `runtimeErrorCode`, not just response text).
2. **Formal evaluation suites (`manage_agents` evaluation actions):**
   - `generate_evaluation_cases` proposes 1–25 single-turn test cases without saving or running them.
   - `create_evaluation_suite` persists reviewed cases (up to 25 cases; grading methods: `General quality`, or `compareMeaning` / `textSimilarity` / `exactMatch` for single-turn `expectedResponse` checks).
   - `start_evaluation_run` requires a connected `shared_microsoftcopilotstudio` **`connectionId`** from `discover_resources(action=list_connections)` — then `get_evaluation_run` polls until terminal verdicts return.
3. **Copilot Credits & capacity (`get_consumption`):** Separates historical consumption (UTC date ranges up to 366 days, with reporting lag) from point-in-time `environment_capacity` (`unlimited`, `notEntitled`, `unknown`, `metered`), and reminds you that `workflow_inline_agent_node_usage` includes both consumed and nonbillable quantities.
4. **Controlled publication & channels (`agent-authoring`):** Runs `publish` only after explicit confirmation, verifies completion via `get_publish_status` (`state: Finished`), and optionally configures channels (`set_channel`) or published-agent sharing.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed Lab 8.3 here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 8.4` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> on Copilot Studio MCP, load the `testing-and-credits` skill, and run pre-release verification, formal evaluations, credit governance, and optional publish for "Contoso Equipment Desk Agent" and "Equipment Triage Digest Workflow":

1. Draft Preview (ask approval before invoking live tools): run a 2-turn conversation with `manage_agents(action=test)` (reusing `conversationId` on turn 2) testing:
   - Turn 1: "We have a Critical O2 gas detector drift on EQ-1002 estimated at 1,450 — what approval steps and SOP checks apply?"
   - Turn 2: "Now compare that with a routine 150 firmware update — does it require Approval Justification?"
   Inspect status, `runtimeErrorCode` (if any), and whether the uploaded SOP / `WorkflowTool` behaved as expected.
2. Formal Evaluation Suite:
   - Call `manage_agents(action=generate_evaluation_cases)` to propose 5 concise single-turn test cases covering the > 1,000 approval rule, warranty risk triage, and safety checklists (proposal only — do NOT save or run yet).
   - Show me the proposed cases and ask my approval to save the suite (`create_evaluation_suite` using `compareMeaning` with passScore 75, or `General quality`), discover a Connected `shared_microsoftcopilotstudio` `connectionId` (`discover_resources(action=list_connections)`), start `start_evaluation_run`, and poll `get_evaluation_run` until terminal verdicts return.
3. Copilot Credits Governance (`get_consumption` — read-only): inspect `environment_capacity`, `agent_usage`, `workflow_usage`, `workflow_inline_agent_node_usage` (ending yesterday UTC), and `environment_insights`, summarizing real capacity, reporting cutoff/lag, and usage accurately without calling `noRecords` zero.
4. Publish & Channels: ask my explicit approval to publish "Contoso Equipment Desk Agent" (`publish` + poll `get_publish_status` until `Finished`), ask whether I want to configure any channel (`set_channel`) or sharing, and briefly note the Standard vs. Modern (GitHub Copilot) harness embedding boundary for Code Apps (Lab 5.4) and CMR Apps (Lab 6.7).
```

## What to Expect & Approvals

- **Real account & Copilot Credits:** Draft previews and evaluation runs execute as your real account, can invoke connected tools, and consume Copilot Credits — always confirm before running them.
- **No isolated test memory:** If you enabled `agentMemory` in Lab 8.2, preview and evaluation turns can read/write persistent memory across all channels — avoid putting personal test data or "remember/forget" prompts in test cases unless intentionally testing memory.
- **Embedding in Code Apps (Lab 5.4) or CMR Apps (Lab 6.7):** Because `copilot-studio` MCP authors **modern (GitHub Copilot) harness** agents, `/add-mcscopilot` (`ExecuteCopilotAsyncV2`) supports **standard-harness** agents out of the box, while this modern-harness agent embeds via:
  1. **`Web app` channel `<iframe>`** (+ admin CSP `frame-src`/`child-src` in CMR),
  2. **`MCP client` / `A2A client` channel (Preview)** wrapped as a Power Platform Custom Connector / MCP server (zero CSP changes, full Entra user passthrough), or
  3. A **standard-harness facade agent** delegating via A2A or Power Automate.

## Verify It Worked

- [ ] Multi-turn draft preview (`conversationId` reused) accurately enforced the > 1,000 approval justification rule and SOP guidance.
- [ ] Proposed evaluation cases were reviewed, saved into an evaluation suite, executed via `start_evaluation_run`, and graded cleanly via `get_evaluation_run` (or missing `shared_microsoftcopilotstudio` connection was transparently reported).
- [ ] `get_consumption` summarized live environment capacity and historical usage with honest reporting cutoffs.
- [ ] *(Optional)* Agent published with confirmed `get_publish_status` = `Finished` and added to `<YOUR_SOLUTION_NAME>`.

## Troubleshooting

- **No `shared_microsoftcopilotstudio` connection found for `start_evaluation_run`:** `shared_agentnode` and `shared_logicflows` cannot substitute for `shared_microsoftcopilotstudio`. Create/connect a `Microsoft Copilot Studio` connection in `<YOUR_ENV_ALIAS>` first, then re-discover its `connectionId`.
- **`resultTooLarge` on `get_evaluation_run`:** Inspect the known `runId` directly in Copilot Studio — a large result is not zero failures.
- **Suite deletion needed:** Evaluation suite/run deletion is not exposed by MCP today; manage or delete old suites in Copilot Studio's native evaluation UI (never delete the agent as a workaround).

## Next Step

- **Core Copilot Studio MCP Journey (`Labs 8.1–8.4`) complete!**
- Continue with any of Section 8's optional power labs:
  - **[Lab 8.5 — Optional: Classic-to-Modern Harness Upgrade (`classic-upgrade`)](05-optional-classic-harness-upgrade.md)**
  - **[Lab 8.6 — Optional (Public Preview): Code-First Agents with `msagent` CLI & `msagent-assistant` Plugin](06-optional-msagent-cli-and-plugin.md)**
  - **[Lab 8.7 — Optional (Public Preview): Hybrid Workflow — Using `copilot-studio` MCP & `msagent` CLI Together](07-optional-hybrid-mcp-and-msagent.md)**
- Or move on to **[Section 9 · Pro-Dev & Preview Deep Dives](../09-pro-dev-deep-dives/README.md)** or **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)**!
