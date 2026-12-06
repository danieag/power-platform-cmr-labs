# Lab 6.7 — Optional: AI & Connector Power Pack — Work IQ, Copilot Studio, Power BI ACP & Shared Connections

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~5–15 min (pick any) | **Track:** Extended | **Mode:** Optional Bonus (Pick Any)
> **Plugins & Skills:** `copilot-managed-runtime` (`/add-workiq`, `/add-mcscopilot`, `/add-data-source`, `/add-sharepoint`, `/add-excel`, `/add-onedrive`, `/add-azuredevops`, `/list-connectors`)

## Goal

Exercise the rest of the **`copilot-managed-runtime`** connector & AI skill
catalog inside **Technician Shift Workbench** — wiring **Work IQ Copilot
Search**, calling a **Copilot Studio agent**, discovering real-world **Power BI
ACP differences** across environments, auditing **Shared Connections
(`allowedActions`) & CSP**, or adding **SharePoint / Excel / OneDrive / Azure
DevOps**!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Work IQ Copilot Search (`/add-workiq`):** Wires `shared_a365copilotchatmcp` with the plugin's production `McpSession` wrapper for stateful JSON-RPC M365 search (emails, Teams, SharePoint manuals).
2. **Copilot Studio Agent Invocation (`/add-mcscopilot`):** Connects `microsoftcopilotstudio` (`ExecuteCopilotAsyncV2`) so the Workbench can query any published **standard-harness** Copilot Studio agent directly — and outlines the 3 supported integration patterns for **modern / GitHub Copilot harness** agents (like the Section 8 Equipment Desk Agent).
3. **Power BI ACP Live Governance Lab (`/list-connectors`):** Compares `ms connector list-actions --connector shared_powerbi` between your Personal Developer Environment (Default Environment Group ACP) and a shared environment (`<YOUR_ENV_ALIAS>`) to see firsthand how ACP blocks DAX queries (`ExecuteDatasetQuery`) in default groups while allowing Scorecards/Goals/Refresh/Export!
4. **Shared Connections (`allowedActions`) & CSP Audit (`/add-data-source`):** Inspects how CMR's connection proxy enforces least-privilege `allowedActions` on `sharedConnectionId` references and verifies default 15-directive CSP (`connect-src 'self'`, `frame-ancestors`).
5. **Additional M365 & DevOps Connectors (`/add-sharepoint`, `/add-excel`, `/add-onedrive`, `/add-azuredevops`):** Demonstrates adding any extra tabular or action connector via the canonical `/add-data-source` flow.

## Copy Prompt

> **How to run:** This chapter is **100% optional** — pick any option(s) below and paste them one at a time into your AI agent!

### Option 1 — Add "Ask Work IQ" M365 Knowledge Search (`/add-workiq`)

Connect Work IQ Copilot MCP (`shared_a365copilotchatmcp`) with the plugin's stateful `McpSession` class so shift technicians can search internal M365 emails, Teams chats, and equipment manuals.

```text
Inside workspaces/technician-shift-workbench, use the copilot-managed-runtime `/add-workiq` skill:

1. Check `ms connector list --search workiq` to verify whether `shared_a365copilotchatmcp` (Work IQ Copilot MCP) is Allowed in my CMR environment (note: Work IQ API calls are billed separately from standard 0.1-credit CMR calls).
2. Add `shared_a365copilotchatmcp` via `/add-workiq`, implement the skill's `McpSession` wrapper (handling `initialize`, `Mcp-Session-Id`, `conversationId`, and `-32001` session auto-retry), and add a clean "Ask Work IQ" slide-out panel to Technician Shift Workbench with 3 starter equipment/shift prompts.
3. Preserve all existing Dataverse, M365, and Checklist features, run `npm run build`, restart `ms app dev`, and print my Local App Player URL for live testing.
(Note: If my tenant uses the newer unified `shared_workiqmcp` SSE endpoint and hits GitHub Issue #49 "Invalid response format", report that transparently without hacking `generated/`.)
```

### Option 2 — Invoke a Published Copilot Studio Agent (`/add-mcscopilot`)

Wire the Microsoft Copilot Studio connector so technicians can ask questions directly to a published **standard-harness** Copilot Studio agent *(see the Standard vs. Modern Harness note below if you want to embed the Section 8 GitHub Copilot harness agent instead)*.

```text
Inside workspaces/technician-shift-workbench, use the copilot-managed-runtime `/add-mcscopilot` skill (`microsoftcopilotstudio`, action mode):

1. Inspect allowed actions via `ms connector list-actions --connector shared_microsoftcopilotstudio` (confirming `ExecuteCopilot` / `ExecuteCopilotAsyncV2` — noting that standard-harness agents work out of the box via `ExecuteCopilotAsyncV2`, while modern / GitHub Copilot harness agents like the Section 8 MCP agent cannot use `ExecuteCopilotAsyncV2OnAgenticRuntime` yet because it is internal-only per GitHub Issue #16).
2. Ask me for the published standard-harness agent name/identifier I want to invoke (or if I want to embed a modern-harness agent from Section 8 instead, walk me through the 3 supported workarounds: Web app channel iframe + admin CSP `frame-src`, MCP/A2A client channel wrapped in a Custom Connector/MCP server, or a standard-harness facade agent — while scaffolding a clean "Ask Equipment Agent" panel wired to the generated service).
3. Run `npm run build`, restart `ms app dev`, and print my Local App Player URL.
```

### Option 3 — Live ACP Governance Discovery with Power BI (`shared_powerbi`)

Experience firsthand how **Environment Group ACP** governs individual connector actions differently across environments — without making any risky admin changes!

```text
Inside workspaces/technician-shift-workbench, run a 100% READ-ONLY connector action governance comparison across my environments:

1. Run `ms connector list-actions --connector shared_powerbi` against my app's Personal Developer Environment (Default Environment Group) and summarize which actions are Allowed (e.g., Goals/Scorecards, `RefreshDataset`, `AddRows`, Export) vs. Blocked (`ExecuteDatasetQuery`, `ExecuteDatasetQueriesJson`).
2. Also run `ms connector list-actions --connector shared_powerbi --environment-id <YOUR_ENV_ALIAS-EnvironmentId>` against my shared lab environment `<YOUR_ENV_ALIAS>` (if in the same Entra tenant) and compare the two policy tables side by side!
3. Explain clearly why Default Environment Group rules only govern environments placed inside that group — and how an admin can either adjust ACP on a team Environment Group or host analytics apps in a shared Managed Environment when DAX queries are needed.
4. Ask me if I want to wire `/add-data-source` (`shared_powerbi`) to display a Power BI dataset refresh / scorecard panel (optional).
```

### Option 4 — Shared Connections (`allowedActions`) & Content Security Policy (CSP) Audit

Learn how CMR protects shared service credentials and browser network calls at runtime.

```text
Inside workspaces/technician-shift-workbench, perform a read-only security & governance review of my CMR app:

1. Inspect `ms.config.json` using the `/deploy` shared-connection policy check script to verify whether any `connectionReferences` use `sharedConnectionId`, and explain with a concrete JSON snippet how `allowedActions` (table `["get"]` vs. exact case-sensitive Action IDs from `ms connector list-actions`) restricts what the platform connection proxy permits.
2. Audit `src/` for any raw external `fetch()`, external script/font CDNs, or `<iframe>` embeds that would violate CMR's default 15-directive Content Security Policy (`connect-src 'self'`, `script-src 'self'`, `frame-ancestors 'self' https://*.powerapps.com`), and show the exact steps to diagnose a CSP error in Browser DevTools (`F12 > Console`) and request a narrow origin exception (e.g., for Application Insights telemetry via `setConfig({ logger: { logMetric } })` or SharePoint iframe embedding).
```

### Option 5 — Add Any Extra Enterprise Connector (`/add-sharepoint`, `/add-excel`, `/add-onedrive`, or `/add-azuredevops`)

Test any additional M365 or DevOps connector skill your organization uses!

```text
Inside workspaces/technician-shift-workbench, ask me which ONE additional enterprise connector I want to test right now:
- SharePoint (`/add-sharepoint` — bind an existing SharePoint List or Document Library of equipment manuals)
- Excel Online (`/add-excel` — read/write rows in a OneDrive/SharePoint workbook table; note Office Scripts "Run script" is blocked by default ACP)
- OneDrive for Business (`/add-onedrive` — attach or browse shift inspection files)
- Azure DevOps (`/add-azuredevops` — log or view maintenance engineering work items; note "Send an HTTP request" is blocked by default ACP)

Wire my chosen connector using its dedicated `copilot-managed-runtime` skill, add a compact tab or card in the Workbench without breaking existing views, run `npm run build`, restart `ms app dev`, and print my Local App Player URL.
```

## What to Expect & Approvals

- **MCP & AI billing note:** Work IQ MCP calls (`shared_a365copilotchatmcp`) and Copilot Studio agent executions are billed separately from standard `0.1`-credit CMR runtime calls (even if you hold a Power Apps Premium license).
- **ACP/DLP transparency:** Every `/add-*` skill automatically skips actions blocked by org policy and tells you how many were omitted rather than letting you ship broken runtime calls.

## Verify It Worked

- [ ] Every optional module you chose compiled cleanly with `npm run build` (0 TypeScript errors) and preserved all Lab 6.1–6.4 features.
- [ ] Previewing in `ms app dev` showed live data/responses (or clean read-only ACP/CSP inspection results for Options 3 & 4).

## Troubleshooting

- **`shared_workiqmcp` SSE response error (GitHub Issue #49):** Prefer `/add-workiq` (`shared_a365copilotchatmcp`) with the plugin's `McpSession` class; if your tenant routes to `shared_workiqmcp`, check the latest `@microsoft/cmr-cli` release or track `microsoft/Copilot-Managed-Runtime#49`.
- **Standard harness vs. Modern (GitHub Copilot) harness (`microsoft/Copilot-Managed-Runtime#16`):**
  - **Standard-harness Copilot Studio agents** work easily out of the box with `/add-mcscopilot` (`ExecuteCopilotAsyncV2`).
  - **Modern / GitHub Copilot harness agents** (including the **Contoso Equipment Desk Agent** built with `copilot-studio` MCP in Section 8!) cannot currently be called via `ExecuteCopilotAsyncV2` because `ExecuteCopilotAsyncV2OnAgenticRuntime` is internal-only (and `@microsoft/agents-copilotstudio-client` currently supports standard-harness agents only). To embed or call a modern-harness agent in CMR today, use one of 3 workarounds:
    1. **`Web app` channel `<iframe>` + CMR CSP:** Enable the agent's `Web app` iframe channel and have an admin add its origin to `frame-src` / `child-src` in **M365 Admin Center → Apps → Settings → Environment groups → Content security policy**.
    2. **`MCP client` or `A2A client` channel (Preview) → Power Platform Custom Connector / MCP server:** Expose the agent via its Entra-authenticated MCP/A2A endpoint (`MCS.InvokeAsMCP` / `MCS.InvokeAsA2A`, app ID `6f46e6ed-07bf-4616-80f0-47546850f654`), wrap it in a Power Platform Custom Connector or MCP server, allow it in ACP, and bind it in CMR — zero CSP changes needed and full user identity passthrough!
    3. **Standard-harness facade agent:** Invoke a standard-harness agent via `ExecuteCopilotAsyncV2` that delegates to your modern-harness agent via **A2A connected agent** or a Power Automate flow.
- **Copilot Studio agent doesn't respond via `/add-mcscopilot`:** Confirm the target agent is **published** and uses the **standard Copilot Studio harness** (see above and GitHub Issue #16).

## Next Step

- Continue to **[Lab 6.8 — Optional: Enterprise GitHub Integration & Multi-Environment CI/CD (GitHub Actions)](08-optional-github-and-cicd-actions.md)**, **[Lab 6.9 — Optional: Code-First Copilot Studio Agents (`msagent`)](09-optional-msagent-cli-copilot-studio.md)**, or move on to **[Section 7 · Power Pages](../07-power-pages/README.md)**!
