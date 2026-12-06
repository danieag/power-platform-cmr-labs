# Lab 8.3 — Agent Workflows: Plan, Author, Single-Node Draft Test & Troubleshoot

> **Section:** 8 · Copilot Studio | **Time:** ~12 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-studio` MCP (`workflow-design`, `workflow-authoring`, `workflow-troubleshooting`, `agent-authoring`)

## Goal

Master the full **Copilot Studio Agent Workflow lifecycle** in MCP — going far
beyond simple creation:
1. **Design before building (`workflow-design`):** Plan a clean **agent-callable workflow** (Skills trigger) named **Equipment Triage Digest Workflow** using an **Inline Agent node** with declared structured output (`riskLevel`, `approvalRequired`, `nextAction`).
2. **Author & save draft (`workflow-authoring`):** Save the validated workflow draft with verified connector bindings.
3. **Test & grade ONE node on the unpublished draft (`test_node` + node evaluations):** Run **`manage_workflows(action=test_node)`** directly against the Inline Agent node *before publishing*, and optionally grade its output with **`generate_node_evaluation` / `run_node_evaluation`**!
4. **Publish, test, troubleshoot & attach as `WorkflowTool`:** Enable/publish with approval, run **`manage_workflows(action=test)`**, practice **`workflow-troubleshooting`** (`list_runs`, `inspect_run`, `list_run_actions`), and attach the callable workflow onto **Contoso Equipment Desk Agent** via **`discover_resources(action=callable_workflows)`**!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Structured workflow planning (`workflow-design`):** Chooses the smallest reliable design — using a Skills trigger (so your agent can call it directly as a `WorkflowTool`), an Inline Agent node with a declared `structuredOutput` schema (rather than fragile text parsing), and zero redundant steps.
2. **Validated draft authoring (`workflow-authoring`):** Reads `schema.json` and `resources/requests/agent-callable.json` / `ai-nodes.json`, validates connections, and saves a revision-protected draft.
3. **Draft node testing & grading (`workflow-troubleshooting`):**
   - `manage_workflows(action=test_node)` executes a single connector, prompt, M365 Copilot, or Inline Agent node on the **current saved draft** without publishing or starting the whole workflow.
   - `generate_node_evaluation` / `set_node_evaluations` / `run_node_evaluation` apply judge-model grading criteria directly to an Inline Agent node's `evaluationEvidence`.
4. **Live run inspection & agent wiring (`manage_workflows` + `manage_agents`):** Publishes/enables on approval, runs `manage_workflows(action=test)`, inspects `get_run` / `list_run_actions`, and discovers the durable `workflowId` via `discover_resources(action=callable_workflows)` to attach as a `WorkflowTool` on **Contoso Equipment Desk Agent** via `manage_agents(action=patch)`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed Lab 8.2 here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 8.3` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> on Copilot Studio MCP, and walk me through the full workflow design, draft node-test, troubleshoot, and agent-attachment loop:

1. Load `workflow-design` first and propose a concise, agent-callable workflow named "Equipment Triage Digest Workflow" (Skills trigger accepting `assetTag`, `estimatedCost`, and `issueSummary`) with an Inline Agent node that declares structured outputs (`riskLevel`, `approvalRequired` = true when cost > 1000, and `recommendedAction`) and returns them to the calling agent. Present the design plan for my approval before writing any JSON.
2. After approval, load `workflow-authoring` (`SKILL.md`, `schema.json`, and `resources/requests/agent-callable.json` / `ai-nodes.json`) and save the validated workflow draft (do NOT publish yet).
3. Load `workflow-troubleshooting` and demonstrate draft-level verification BEFORE publishing:
   - Ask my approval to run `manage_workflows(action=test_node)` on the Inline Agent node using sample inputs (`assetTag: "EQ-1002"`, `estimatedCost: 1450`, `issueSummary: "O2 sensor drift during cold storage test"`) and show the returned structured output.
   - Optionally ask if I want to propose & run a judge-model node evaluation (`generate_node_evaluation` → `run_node_evaluation` on `data.evaluationEvidence`).
4. Ask my approval to publish/enable "Equipment Triage Digest Workflow", run one live `manage_workflows(action=test)` invocation, and inspect its run telemetry (`get_run` / `list_run_actions` — if anything fails, diagnose with `workflow-troubleshooting` and propose a minimal draft repair).
5. Finally, discover the published workflow's durable `workflowId` via `discover_resources(action=callable_workflows)` and ask my approval to attach it onto "Contoso Equipment Desk Agent" as a `WorkflowTool` using `manage_agents(action=patch)`.
```

## What to Expect & Approvals

- **Real calls on `test_node`:** `manage_workflows(action=test_node)` does not publish the workflow, **but it executes a real call** (sending messages, modifying records if a write connector is tested, and consuming Copilot Credits for AI/Inline Agent nodes) — so the agent asks your approval first.
- **Draft vs. published clarity:** `workflow-troubleshooting` strictly separates *Diagnosed only*, *Fix saved as draft*, *Published*, and *Runtime verified* (citing the actual `runId`) so you never mistake a draft save for a live fix.
- **Durable `workflowId` binding:** Attaching a workflow to an agent requires publishing it first and reading its durable `workflowId` from `discover_resources(action=callable_workflows)` (never guessing placeholders).

## Verify It Worked

- [ ] **Equipment Triage Digest Workflow** passed validation and saved as a draft with an Inline Agent node & structured outputs.
- [ ] `manage_workflows(action=test_node)` verified the Inline Agent node on the unpublished draft (correctly flagging `estimatedCost: 1450` as requiring approval).
- [ ] After approved publish, `manage_workflows(action=test)` succeeded and run history (`get_run` / `list_run_actions`) was inspected cleanly.
- [ ] The published workflow is attached as a `WorkflowTool` on **Contoso Equipment Desk Agent**.

## Troubleshooting

- **`test_node` refuses a trigger or control-flow step:** By design, `test_node` targets connector, prompt, M365 Copilot, Inline Agent, code, or Decision nodes — inspect triggers and branches through run history (`list_runs` / `inspect_run`).
- **Node evaluation daily limit reached:** `generate_node_evaluation` and `run_node_evaluation` share a daily quota with the Copilot Studio designer — skip node evaluations cleanly and rely on `test_node` output inspection.

## Next Step

- Continue to **[Lab 8.4 — Preview, Formal Evaluation Suites, Copilot Credits & Publish / Channels](04-preview-eval-suites-credits-and-publish.md)** — test your enriched agent, create & run a formal evaluation suite, audit Copilot Credits, and publish!
