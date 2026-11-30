# Lab 8.3 — Preview, Evaluate, Check Credits & Publish

> **Section:** 8 · Copilot Studio | **Time:** ~10 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-studio` MCP (`testing-and-credits`, `agent-authoring`), `power-platform-router`

## Goal

Preview your draft **Contoso Equipment Desk Agent**, test **Equipment Triage
Digest Workflow**, inspect real **Copilot Credits** consumption and capacity
with **`testing-and-credits`**, and (optionally) publish your agent so it can
be called straight from your Section 5 Power Apps Code App (`/add-mcscopilot`)!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Draft preview & workflow testing (`copilot-studio` MCP `testing-and-credits`):** Runs 3 realistic conversation tests against the draft agent and executes a live test payload against the workflow.
2. **Copilot Credits inspection (`get_consumption`):** Reports real Copilot Credits usage and capacity honestly without claiming zero consumption.
3. **Optional publish (`agent-authoring`):** Publishes the agent only if you approve — immediately unlocking `/add-mcscopilot` inside your Section 5 Power Apps Code App.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 8.3` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the Copilot Studio MCP testing-and-credits skill on "Contoso Equipment Desk Agent" and "Equipment Triage Digest Workflow":

1. Run 3 realistic preview test prompts against "Contoso Equipment Desk Agent" (for example: asking what to do for a Critical gas detector drift with estimated cost 1,450; asking for a low-cost 150 firmware update; and asking how warranty expiry risk is triaged).
2. Test "Equipment Triage Digest Workflow" with a sample input (Asset Tag: EQ-1002, Estimated Cost: 1450, Issue: O2 sensor drift on cold storage test) and inspect the actual returned triage brief.
3. Check environment Copilot Credits consumption and capacity (get_consumption) and explain the actual usage metrics clearly without assuming zero usage.
4. Ask me whether I want to publish "Contoso Equipment Desk Agent" now (if yes, publish cleanly and remind me that I can now wire it into my Section 5 Code App with /add-mcscopilot!).
```

## What to Expect & Approvals

- `testing-and-credits` distinguishes draft preview results from published runtime behavior and reports real Copilot Credits capacity/consumption accurately.
- Publishing the agent requires your explicit approval.

## Verify It Worked

- [ ] Preview conversations confirm the agent enforces the > 1,000 approval justification rule accurately.
- [ ] Workflow test run returned a structured triage brief (or if any step failed, you can also exercise `workflow-troubleshooting`!).
- [ ] Copilot Credits consumption & capacity were inspected and summarized.
- [ ] *(Optional)* Agent published and added to `<YOUR_SOLUTION_NAME>` (ready for `/add-mcscopilot` in Lab 5.4!).

## Troubleshooting

- **Workflow test run fails:** Ask the agent to load the Copilot Studio MCP `workflow-troubleshooting` skill to inspect run evidence and apply an approved repair.

## Next Step

- Section 8 complete! Explore **[Section 9 · Pro-Dev & Preview Deep Dives](../09-pro-dev-deep-dives/README.md)** (PCF, MCP Apps, Native Mobile, Process Intelligence) or finish up with **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)** — — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
