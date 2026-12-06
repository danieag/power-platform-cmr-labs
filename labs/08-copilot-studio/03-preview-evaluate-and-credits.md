# Lab 8.3 — Preview, Evaluate, Check Credits & Publish

> **Section:** 8 · Copilot Studio | **Time:** ~10 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-studio` MCP (`testing-and-credits`, `agent-authoring`), `power-platform-router`

## Goal

Preview your draft **Contoso Equipment Desk Agent**, test **Equipment Triage
Digest Workflow**, inspect real **Copilot Credits** consumption and capacity
with **`testing-and-credits`**, and (optionally) publish your agent so it is
ready for Microsoft 365 Copilot, Teams, Web app embed, or MCP/A2A channels!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Draft preview & workflow testing (`copilot-studio` MCP `testing-and-credits`):** Runs 3 realistic conversation tests against the draft agent and executes a live test payload against the workflow.
2. **Copilot Credits inspection (`get_consumption`):** Reports real Copilot Credits usage and capacity honestly without claiming zero consumption.
3. **Optional publish (`agent-authoring`):** Publishes the modern (GitHub Copilot) harness agent only if you approve — unlocking live channels (M365 Copilot, Teams, `Web app` iframe, `MCP`/`A2A` preview channels).

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 8.3` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the Copilot Studio MCP testing-and-credits skill on "Contoso Equipment Desk Agent" and "Equipment Triage Digest Workflow":

1. Run 3 realistic preview test prompts against "Contoso Equipment Desk Agent" (for example: asking what to do for a Critical gas detector drift with estimated cost 1,450; asking for a low-cost 150 firmware update; and asking how warranty expiry risk is triaged).
2. Test "Equipment Triage Digest Workflow" with a sample input (Asset Tag: EQ-1002, Estimated Cost: 1450, Issue: O2 sensor drift on cold storage test) and inspect the actual returned triage brief.
3. Check environment Copilot Credits consumption and capacity (get_consumption) and explain the actual usage metrics clearly without assuming zero usage.
4. Ask me whether I want to publish "Contoso Equipment Desk Agent" now (if yes, publish cleanly and briefly explain the harness boundary for embedding it in Section 5 Code Apps or Section 6 CMR Apps: standard-harness agents work directly via `/add-mcscopilot` `ExecuteCopilotAsyncV2`, while this modern GitHub Copilot harness agent embeds via `Web app` iframe + CSP `frame-src`, `MCP`/`A2A` preview channel + Custom Connector, or a standard-harness facade agent).
```

## What to Expect & Approvals

- `testing-and-credits` distinguishes draft preview results from published runtime behavior and reports real Copilot Credits capacity/consumption accurately.
- Publishing the agent requires your explicit approval.
- **Embedding in Code Apps (Lab 5.4) or CMR Apps (Lab 6.7):** Because `copilot-studio` MCP authors **modern (GitHub Copilot) harness** agents, `/add-mcscopilot` (`ExecuteCopilotAsyncV2`) does **not** invoke this agent directly today (`microsoft/Copilot-Managed-Runtime#16` — `ExecuteCopilotAsyncV2` supports **standard-harness** agents out of the box, while `ExecuteCopilotAsyncV2OnAgenticRuntime` is internal-only). To embed or call this modern-harness agent from a Code App or CMR App, use its **`Web app` iframe channel** (with admin CSP `frame-src` in CMR), its **`MCP`/`A2A` client channel (Preview)** wrapped as a Power Platform Custom Connector/MCP server, or a **standard-harness facade agent** delegating via A2A.

## Verify It Worked

- [ ] Preview conversations confirm the agent enforces the > 1,000 approval justification rule accurately.
- [ ] Workflow test run returned a structured triage brief (or if any step failed, you can also exercise `workflow-troubleshooting`!).
- [ ] Copilot Credits consumption & capacity were inspected and summarized.
- [ ] *(Optional)* Agent published and added to `<YOUR_SOLUTION_NAME>` (ready for Teams, M365 Copilot, `Web app` iframe, or `MCP`/`A2A` channels!).

## Troubleshooting

- **Workflow test run fails:** Ask the agent to load the Copilot Studio MCP `workflow-troubleshooting` skill to inspect run evidence and apply an approved repair.

## Next Step

- Section 8 complete! Explore **[Section 9 · Pro-Dev & Preview Deep Dives](../09-pro-dev-deep-dives/README.md)** (PCF, MCP Apps, Native Mobile, Process Intelligence) or finish up with **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)** — — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
