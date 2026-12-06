# Lab 8.5 — Optional: Classic-to-Modern Harness Upgrade (`classic-upgrade`)

> **Section:** 8 · Copilot Studio | **Time:** ~10 min | **Track:** Extended | **Mode:** Optional Deep Dive (MCP)
> **Plugins & Skills:** `copilot-studio` MCP (`classic-upgrade`, `manage_agents`, `manage_workflows`)

## Goal

Explore the 6th core skill built into **`copilot-studio` MCP**:
**`classic-upgrade`**. Learn how organizations safely assess and modernize
legacy **classic (standard-harness)** Copilot Studio agents and workflows into
the modern **GitHub Copilot harness** — **without ever modifying or turning off
the original classic source!**

## How It Works (Step-by-Step & Skills Breakdown)

1. **Read-only discovery & upgrade readiness (`list_classic` → `get_upgrade_inventory`):** Scans `<YOUR_ENV_ALIAS>` for classic standard-harness agents (`manage_agents(action=list_classic)`) and classic workflows (`manage_workflows(action=list_classic)`), then scores a selected candidate with **grade, confidence band, hard blockers, carry-over items, needs-review items, and unsupported components**.
2. **Interactive upgrade plan (`create_upgrade_plan`):** Generates focused clarification questions (component conversion choices, connected-agent decisions, flow-backed tool workflow upgrades) — stateless across calls, never answering for you.
3. **Non-destructive copy (`create_upgrade_copy`):** Creates a **brand-new unpublished/inactive modern-harness copy** from the approved `planHash`, leaving the original classic agent or workflow 100% intact.
4. **Side-by-side comparison & guided redesign (`copy_upgrade_evaluations`, `run_upgrade_evaluations`, `get_upgrade_report`):** Optionally copies existing evaluation test sets onto the upgraded copy, runs side-by-side comparison evaluations on both agents (advisory — surfaces regressions transparently), and tracks remaining manual/guided redesign items!

## Copy Prompt

> **How to run:** This chapter is **100% optional** and works best if `<YOUR_ENV_ALIAS>` has at least one classic (standard-harness) Copilot Studio agent or workflow. Even if none exist, Option 1 runs 100% read-only and reports cleanly!

```text
Target environment <YOUR_ENV_ALIAS> on Copilot Studio MCP and load the `classic-upgrade` skill (do NOT modify or disable any existing classic agent or workflow):

1. Read-only discovery: run `manage_agents(action=list_classic)` and `manage_workflows(action=list_classic)` to check for classic (standard-harness) upgrade candidates in <YOUR_ENV_ALIAS> (reporting `truncated` status honestly).
   - If NO classic agents or workflows exist in <YOUR_ENV_ALIAS>, stop cleanly, confirm that all discovered agents already use the modern harness, and briefly summarize the 5-step `classic-upgrade` workflow (`list_classic` → `get_upgrade_inventory` → `create_upgrade_plan` → `create_upgrade_copy` → `copy/run_upgrade_evaluations` & `get_upgrade_report`).
2. If one or more classic candidates exist, ask me which ONE candidate to inspect (read-only) with `get_upgrade_inventory`, and present its classification, grade, confidence band, hard blockers, carry-over items, needs-review items, and unsupported items.
3. Ask whether I want to run `create_upgrade_plan` for that candidate (walking me through any `focusedQuestions` / `workflowDependencies` / `connectedAgents` choices — never answering on my behalf).
4. Only if I explicitly approve creating the non-destructive unpublished copy, run `create_upgrade_copy` using the exact `planHash` and approved answers, report the new `agentId` / `workflowId` and `reviewRequired` items, and ask whether I want to run side-by-side upgrade evaluations (`copy_upgrade_evaluations` → `run_upgrade_evaluations`, noting Copilot Credits consumption) or inspect `get_upgrade_report`.
```

## What to Expect & Approvals

- **Classic source is NEVER mutated:** Every `classic-upgrade` action leaves the original classic agent/workflow completely untouched and active. The upgraded copy is always created **unpublished / inactive** so you can inspect and test it safely first.
- **No synthetic rebuild workaround:** Classic agent definitions cannot be read/edited with `get_definition` / `update` — never substitute `manage_agents(action=create)` for a real `classic-upgrade`.
- **Advisory side-by-side evals:** Running `run_upgrade_evaluations` executes test sets on *both* the classic source and upgraded copy and consumes Copilot Credits; ask approval first and keep the `planHash` / `answers` / `upgradeResolution` if continuing guided redesign via `get_upgrade_report`.

## Verify It Worked

- [ ] `list_classic` inspected `<YOUR_ENV_ALIAS>` for both agents and workflows (read-only).
- [ ] *(If a classic candidate existed)* `get_upgrade_inventory` surfaced its exact grade, blockers, and review gates — and any approved `create_upgrade_copy` produced a separate unpublished modern-harness copy while leaving the classic source untouched.

## Troubleshooting

- **`classification: notClassic` or `graphEditable`:** The selected agent or workflow already uses the modern GitHub Copilot harness — no upgrade is needed!
- **`workflowConversionRequired`:** Flow-backed tools on the classic agent must either be upgraded first via `manage_workflows` (`get_upgrade_inventory` → `create_upgrade_plan` → `create_upgrade_copy`) or mapped to `buildSkill` / `selfManage`.
- **`tooManyDecisions`:** The classic agent requires more conversion choices than MCP can carry in one plan — open the agent's native upgrade wizard in Copilot Studio instead.

## Next Step

- Ready to explore Microsoft's **Public Preview** code-first CLI & GitHub Copilot plugin for Copilot Studio? Continue to **[Lab 8.6 — Optional (Public Preview): Code-First Agents with `msagent` CLI & `msagent-assistant` Plugin](06-optional-msagent-cli-and-plugin.md)**!
