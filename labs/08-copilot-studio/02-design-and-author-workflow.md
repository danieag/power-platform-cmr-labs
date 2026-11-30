# Lab 8.2 — Plan & Author a Copilot Studio Workflow

> **Section:** 8 · Copilot Studio | **Time:** ~10 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-studio` MCP (`workflow-design`, `workflow-authoring`), `power-platform-router`

## Goal

Exercise the two-step Copilot Studio workflow skills: first plan a simple,
reliable escalation workflow with **`workflow-design`**, then author and save a
validated, revision-protected workflow draft with **`workflow-authoring`**
using verified connector bindings.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Structured workflow planning (`copilot-studio` MCP `workflow-design`):** Designs a simple, reliable triage workflow (inputs, AI summarization prompt, structured 3-bullet output, verified connections) for your approval before authoring.
2. **Validated draft creation (`workflow-authoring`):** Saves the complete workflow definition with verified bindings and revision protection (keeping activation/publish as an explicit gate).

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 8.2` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed or selecting <YOUR_ENV_ALIAS> on Copilot Studio MCP), then use the Copilot Studio MCP workflow-design skill followed by workflow-authoring:

1. Plan a concise, reliable Copilot Studio workflow named "Equipment Triage Digest Workflow" that takes an equipment asset tag and issue description (or queries open high-priority requests), uses an AI summarization step to generate a structured 3-bullet technician triage brief (Risk Level, Approval Needed Yes/No for cost > 1000, Recommended Next Action), and returns the formatted output cleanly.
2. Present the workflow design plan (steps, data coverage, AI usage, verified connection bindings) for my approval first.
3. After approval, author and save the complete workflow draft using verified bindings (keep unpublished/inactive until we test in Lab 8.3, unless testing requires explicit activation — ask me first).
```

## What to Expect & Approvals

- `workflow-design` keeps the workflow deliberately simple and verifies destination-appropriate outputs before authoring begins.
- `workflow-authoring` validates all bindings and saves a revision-protected draft — never silently publishing or activating without your explicit approval.

## Verify It Worked

- [ ] A clear design plan was reviewed and approved before saving.
- [ ] **Equipment Triage Digest Workflow** is saved cleanly in Copilot Studio with verified bindings and zero schema validation errors.

## Troubleshooting

- **Missing connection binding:** Copilot Studio MCP exposes `copilot_studio_prepare_connection` / `copilot_studio_setup_connection` to wire up a missing connector connection cleanly with your approval.

## Next Step

- Continue to **[Lab 8.3 — Preview, Evaluate, Check Credits & Publish](03-preview-evaluate-and-credits.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
