# Lab 7.3 — Wire Cloud Flow & AI Data Summarization

> **Section:** 7 · Power Pages | **Time:** ~10 min | **Track:** Extended | **Mode:** Linked
> **Plugins & Skills:** `power-pages` (`/deploy-site`, `/add-cloud-flow`, `/add-ai-webapi`), `power-platform-router`

## Goal

Add two high-value Power Pages backend capabilities on top of your SPA portal:
1. **`/add-cloud-flow`** — connect your Section 3 Power Automate flow (`Contoso Service Request Escalation Summary`) so authorized portal users can trigger an escalation summary with CSRF-authenticated client code.
2. **`/add-ai-webapi`** *(Preview)* — add Power Pages **Data Summarization API** (`POST /_api/summarization/data/v1.0/...`) to render an instant AI-generated executive overview on any Service Request detail view!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Baseline site upload check (`/deploy-site`):** Ensures `.powerpages-site` exists before registering flow metadata.
2. **Cloud Flow wiring (`power-pages` `/add-cloud-flow`):** Presents an HTML plan mapping web roles, creates `adx_cloudflowconsumer` metadata YAML, and generates CSRF-authenticated trigger code.
3. **AI Data Summarization (`/add-ai-webapi` — Preview):** Displays Microsoft's preview disclaimer, validates underlying Web API settings, creates `Summarization/Data/Enable` and `Summarization/prompt/service_request_summary`, and wires the AI summary card into the Service Request detail page.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 7.3` also works as a shortcut).

```text
Inside workspaces/contoso-service-portal (environment <YOUR_ENV_ALIAS>, solution <YOUR_SOLUTION_NAME>, prefix <YOUR_PREFIX>):

1. Check whether the site has been uploaded at least once (.powerpages-site exists). If not yet deployed, run an initial /deploy-site first (with my approval) because /add-cloud-flow expects an uploaded site context.
2. Use /add-cloud-flow to discover and register my Section 3 flow ("Contoso Service Request Escalation Summary" — or another eligible cloud flow in <YOUR_ENV_ALIAS>), present the HTML plan with appropriate authenticated Web Role assignment, create the adx_cloudflowconsumer YAML metadata, and wire a "Trigger Escalation Digest" button on the Service Requests page.
3. Use /add-ai-webapi to integrate the Power Pages Data Summarization API (PREVIEW) on the Service Request detail view for <YOUR_PREFIX>_servicerequest (selecting title, priority, estimatedcost, issuesummary, and resolutionnotes with a custom maker prompt site setting Summarization/prompt/service_request_summary), presenting the required preview disclaimer and site-setting plan for my approval before writing YAML & frontend service code.
```

## What to Expect & Approvals

- `/add-cloud-flow` shows a visual HTML plan mapping the flow to its authorized Web Role(s) before creating `.powerpages-site/cloud-flow-consumer/` metadata and CSRF-safe client code.
- `/add-ai-webapi` explicitly displays Microsoft's preview-feature note, verifies your underlying `Webapi/<table>/enabled` and `fields` settings from Lab 7.2, and creates `Summarization/Data/Enable` plus `Summarization/prompt/service_request_summary` site settings.

## Verify It Worked

- [ ] `.powerpages-site/cloud-flow-consumer/` metadata YAML and client-side CSRF trigger service were generated cleanly.
- [ ] `Summarization/Data/Enable` and `Summarization/prompt/service_request_summary` site settings exist alongside the AI summary UI component on the Service Request detail page.
- [ ] The React SPA builds cleanly with zero TypeScript or Vite errors.

## Troubleshooting

- **Flow not eligible for Power Pages trigger:** Power Pages cloud flow integration requires a flow triggered by the Power Pages trigger ("When Power Pages calls a flow"); if your Section 3 flow uses a manual Button trigger, `/add-cloud-flow` will explain the trigger requirement and let you pick or create a Power Pages-triggered companion flow.

## Next Step

- Continue to **[Lab 7.4 — Security Review, Deploy, Activate & Runtime Test](04-security-review-deploy-and-test.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
