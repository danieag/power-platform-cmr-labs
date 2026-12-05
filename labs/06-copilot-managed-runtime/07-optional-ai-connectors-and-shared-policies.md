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
2. **Copilot Studio Agent Invocation (`/add-mcscopilot`):** Connects `microsoftcopilotstudio` (`ExecuteCopilotAsyncV2`) so the Workbench can query a published **standard-harness** Copilot Studio agent (like your Section 8 Equipment Desk Agent).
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

Wire the Microsoft Copilot Studio connector so technicians can ask questions directly to a published standard-harness Copilot Studio agent (such as your Section 8 **Contoso Equipment Desk Agent**).

```text
Inside workspaces/technician-shift-workbench, use the copilot-managed-runtime `/add-mcscopilot` skill (`microsoftcopilotstudio`, action mode):

1. Inspect allowed actions via `ms connector list-actions --connector shared_microsoftcopilotstudio` (confirming `ExecuteCopilot` / `ExecuteCopilotAsyncV2` — and noting GitHub Issue #16: standard-harness agents work via `ExecuteCopilotAsyncV2`, while new Agentic Runtime / GitHub Copilot harness `ExecuteCopilotAsyncV2OnAgenticRuntime` is currently internal-only).
2. Ask me for the published standard-harness agent name/identifier I want to invoke (or if I haven't completed Section 8 yet, scaffold a clean "Ask Equipment Agent" panel wired to the generated service with a configurable agent selector so I can plug in my Section 8 agent right away).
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
- **Copilot Studio agent doesn't respond via `/add-mcscopilot`:** Confirm the target agent is **published** and uses the **standard Copilot Studio harness** (see GitHub Issue #16).

## Next Step

- Continue to **[Lab 6.8 — Optional: Enterprise GitHub Integration & Multi-Environment CI/CD (GitHub Actions)](08-optional-github-and-cicd-actions.md)**, **[Lab 6.9 — Optional: Code-First Copilot Studio Agents (`msagent`)](09-optional-msagent-cli-copilot-studio.md)**, or move on to **[Section 7 · Power Pages](../07-power-pages/README.md)**!
