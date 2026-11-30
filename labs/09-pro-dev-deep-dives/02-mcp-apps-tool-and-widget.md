# Lab 9.2 — Codeful MCP Tool & Single-File HTML Widget

> **Section:** 9 · Pro-Dev & Preview Deep Dives | **Time:** ~15 min | **Track:** Deep Dive | **Mode:** Linked to Section 1 (Standalone capable)
> **Plugins & Skills:** `mcp-apps` (`/generate-codeful-mcp-tool`, `/generate-mcp-app-ui`), `power-platform-router`

## Goal

Use the **`mcp-apps` plugin** to generate a matched pair of AI-native MCP
artifacts under `workspaces/equipment-mcp-app`:
1. **`/generate-codeful-mcp-tool`** — a self-contained ESM server runtime (`equipment-health-summary.tool.js`) + declarative metadata sidecar (`equipment-health-summary.tool.json`) backed by your real Dataverse `Equipment Asset` & `Service Request` schema via `runTool({ toolInput, dataApi })`.
2. **`/generate-mcp-app-ui`** — a focused single-file HTML MCP App widget (`equipment-health-summary.widget.html`) that renders the tool's structured JSON output as an interactive visual card inside a chat conversation!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Live Dataverse schema verification (`mcp-apps` `/generate-codeful-mcp-tool`):** Uses `pac model list-tables` and temporary type generation to verify exact column names (never guessing schema).
2. **Server runtime & metadata:** Generates plain ESM `equipment-health-summary.tool.js` (`runTool({ toolInput, dataApi })`) paired with declarative `equipment-health-summary.tool.json`.
3. **Single-file HTML widget (`/generate-mcp-app-ui`):** Confirms your CDN policy (self-contained / no public CDN) and generates `equipment-health-summary.widget.html` to visually render the tool's JSON output inside chat.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 9.2` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the mcp-apps plugin inside workspaces/equipment-mcp-app:

1. Invoke /generate-codeful-mcp-tool to build a read-only Dataverse-backed codeful MCP tool named "equipment-health-summary":
   - Verify exact table logical names and schema from <YOUR_ENV_ALIAS> via PAC CLI (pac model list-tables / type generation in a temp folder) for <YOUR_PREFIX>_equipmentasset, <YOUR_PREFIX>_servicerequest, and <YOUR_PREFIX>_sitelocation.
   - Input schema: optional siteCode (string) and minRiskConditionThreshold (integer, default 65).
   - Output schema: structured JSON summary with siteName, totalAssets, averageConditionScore, atRiskAssets array (assetTag, name, conditionScore, warrantyExpiry), and openCriticalRequestsCount.
   - Produce equipment-health-summary.tool.js and equipment-health-summary.tool.json matching the host dataApi contract.
2. Invoke /generate-mcp-app-ui using a representative structured output payload from equipment-health-summary to generate a clean, CDN-free self-contained single-file HTML widget (equipment-health-summary.widget.html) showing KPI tiles, a condition-score bar breakdown, and the at-risk assets table (confirm my CDN policy preference: self-contained / no public CDN imports).
```

## What to Expect & Approvals

- `/generate-codeful-mcp-tool` verifies exact Dataverse table/column schema via PAC CLI first (never guessing schema names) and outputs plain ESM JavaScript (`runTool({ toolInput, dataApi })`) plus clean JSON metadata.
- `/generate-mcp-app-ui` confirms your CDN policy (`no public CDN` vs. approved CDN) before generating the self-contained HTML widget so it renders cleanly offline or in locked-down enterprise chat hosts.

## Verify It Worked

- [ ] `workspaces/equipment-mcp-app/equipment-health-summary.tool.js` and `.tool.json` were generated with valid schemas and zero unverified Dataverse column names.
- [ ] `workspaces/equipment-mcp-app/equipment-health-summary.widget.html` renders cleanly when opened in a browser preview with representative sample JSON data and zero external CDN errors.

## Troubleshooting

- **PAC CLI table discovery returns multiple matches:** Confirm the exact `<YOUR_PREFIX>_equipmentasset` logical name when prompted — `/generate-codeful-mcp-tool` strictly avoids fuzzy substring guesses.

## Next Step

- Continue to **[Lab 9.3 — Native Mobile App & Offline Profile](03-mobile-app-native-and-offline.md)** or jump to **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)** — — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
