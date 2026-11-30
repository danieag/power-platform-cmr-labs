# Lab 9.4 — Process Intelligence Investigation

> **Section:** 9 · Pro-Dev & Preview Deep Dives | **Time:** ~15 min | **Track:** Deep Dive | **Mode:** Standalone (requires Process Mining dataset)
> **Plugins & Skills:** `process-intelligence` (`/setup`, `/investigate-process`, `/analyze-performance`, `/analyze-variants`, `/analyze-drivers`, `/compare-cohorts`)

## Goal

Test the **`process-intelligence` plugin** on a real Power Automate Process
Mining dataset in your environment (such as a Service Request lifecycle log,
Order-to-Cash, or Procure-to-Pay process): run an evidence-based investigation
loop that separates **observed correlations** from **causal claims** across
performance, process variants, root-cause drivers, and cohort comparisons.

## Prerequisites

- `process-intelligence` plugin enabled (requires Git, Node.js, Azure CLI).
- At least one ingested Process Mining process/view in `<YOUR_ENV_ALIAS>` (or any environment you select). *(If you don't have a Process Mining dataset yet, upload a sample event log in Power Automate → Process Mining first, or skip directly to Section 10.)*

## How It Works (Step-by-Step & Skills Breakdown)

1. **Process discovery (`process-intelligence` `/setup` + `/investigate-process`):** Connects read-only to your Process Mining environment and lets you choose an ingested process/view.
2. **Specialist routing (`/analyze-performance`, `/analyze-variants`, `/analyze-drivers`, `/compare-cohorts`):** Freezes baseline filters, builds separately labeled comparison filters, and tests rework/bottleneck hypotheses.
3. **Disciplined evidence reporting:** Labels every finding strictly as `observation`, `supported-within-scope`, `contradicted`, or `inconclusive` — never overstating correlation as causation.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 9.4` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the process-intelligence plugin (/setup if not yet initialized, followed by /investigate-process):

1. Discover available Process Mining processes and views in <YOUR_ENV_ALIAS> and ask me which process to investigate.
2. Run a structured, read-only evidence investigation answering: "Which process variants and rework loops contribute most to long case durations, and do high-cost / high-priority cases behave differently from standard cases?"
3. Route to the matching specialists (/analyze-performance, /analyze-variants, /analyze-drivers, /compare-cohorts) using consistent frozen baseline filters and clearly labeled comparison filters.
4. Present a concise executive findings brief labeling each claim strictly as observation, supported-within-scope, contradicted, or inconclusive — never overstating correlation as causation.
```

## What to Expect & Approvals

- `process-intelligence` runs completely **read-only** analytics and enforces strict scientific rigor: it refuses to conflate missing activities with closure, checks compatible complete counts (never overlapping top-N totals), and explicitly distinguishes observation from causal proof.

## Verify It Worked

- [ ] Your Process Mining environment & process view were connected and inspected.
- [ ] Performance, variant, driver, and cohort findings were returned with frozen baseline metrics and explicit evidence labels.

## Troubleshooting

- **No Process Mining processes found in `<YOUR_ENV_ALIAS>`:** Process Mining requires an ingested event log (Case ID, Activity, Timestamp). You can upload Microsoft's built-in sample event log in **Power Automate → Process Mining → Start here** in ~2 minutes, then re-run this prompt.

## Next Step

- Continue to **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)** → **[Lab 10.1 — Solution Audit, Export & Unpack](../10-alm-and-cleanup/01-solution-audit-export-and-unpack.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
