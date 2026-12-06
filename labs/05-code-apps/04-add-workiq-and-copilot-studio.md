# Lab 5.4 — AI & Agent Integration: Work IQ & Copilot Studio

> **Section:** 5 · Power Apps Code Apps | **Time:** ~10 min | **Track:** Core | **Mode:** Linked (Optional connector gates)
> **Plugins & Skills:** `code-apps-preview` (`/add-workiq`, `/add-mcscopilot`)

## Goal

Wire AI-powered knowledge search and agent orchestration right into **Contoso
Equipment Portal** using the two newest AI skills in `code-apps-preview`:
- **`/add-workiq`** — connects **Work IQ Copilot MCP** (`shared_a365copilotchatmcp`) with the skill's production `McpSession` JSON-RPC wrapper so technicians can ask natural-language M365 questions across org emails, documents, and chats.
- **`/add-mcscopilot`** *(optional)* — connects the **Microsoft Copilot Studio** connector (`microsoftcopilotstudio` → `ExecuteCopilotAsyncV2`) so the app can invoke a published **standard-harness** Copilot Studio agent directly. *(Note: **modern / GitHub Copilot harness** agents — including the agent authored via `copilot-studio` MCP in Section 8 — need one of the 3 workarounds documented below until `ExecuteCopilotAsyncV2OnAgenticRuntime` becomes public.)*

## How It Works (Step-by-Step & Skills Breakdown)

1. **Work IQ Copilot Search (`code-apps-preview` `/add-workiq`):** Adds `shared_a365copilotchatmcp`, generates `WorkIQCopilotMCPService`, and implements the stateless-tolerant JSON-RPC `McpSession` wrapper (omitting `Mcp-Session-Id` on `initialize` and retrying automatically) behind an **Ask Work IQ** panel.
2. **Copilot Studio integration (`/add-mcscopilot`, optional):** Adds the `microsoftcopilotstudio` connector (`ExecuteCopilotAsyncV2`) so the React Code App can send prompts to any published **standard-harness** Copilot Studio agent (or keeps an extensible agent panel ready for a standard-harness agent or one of the modern-harness patterns below).
3. **Build & live Local Play preview:** Validates clean TypeScript compilation with `npm run build`, updates `memory-bank.md`, and prints the **`Local Play:` URL** (`npm run dev`) so you can test **Ask Work IQ** live before pushing to production in Lab 5.5.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 5.4` also works as a shortcut).

```text
Inside workspaces/contoso-equipment-codeapp (environment <YOUR_ENV_ALIAS>), add AI & agent capabilities using the code-apps-preview AI skills:

1. Use /add-workiq to add the Work IQ Copilot MCP connector (shared_a365copilotchatmcp), generate WorkIQCopilotMCPService, implement the skill's McpSession wrapper (sending no Mcp-Session-Id on initialize, sequencing JSON-RPC ids, auto-retrying on Session not found), and add an "Ask Work IQ" slide-out panel where technicians can search internal M365 emails/docs for equipment manuals, maintenance history, or warranty notes.
2. Ask me whether I have a published standard-harness Copilot Studio agent ready. If yes, also run /add-mcscopilot (connector: microsoftcopilotstudio, ExecuteCopilotAsyncV2) and add an "Ask Equipment Agent" tab wired to invoke that agent; if not yet built (or if I plan to use a modern / GitHub Copilot harness agent from Section 8), keep the panel cleanly ready and briefly note the harness boundary (standard-harness agents work directly via ExecuteCopilotAsyncV2, while modern-harness agents require Web app iframe, MCP/A2A custom connector, or a standard-harness facade).
3. Run npm run build to confirm clean compilation and update memory-bank.md (do NOT push to the hosted app yet).
4. Ensure the local Vite dev server (npm run dev) is running in the background (starting it if not already running) and print the clickable "Local Play" URL so I can live-test the "Ask Work IQ" panel (and Agent tab, if wired) right now before the production deploy in Lab 5.5.
```

## What to Expect & Approvals

- `/add-workiq` asks approval before creating a Work IQ connection (often via `--use-sso` or browser consent). If your sandbox tenant does not have Microsoft 365 Copilot / Work IQ licensed yet, `/add-workiq` surfaces the connector/license status clearly so you can skip cleanly to `/add-mcscopilot` or Lab 5.5.
- **Standard harness vs. Modern (GitHub Copilot) harness:**
  - **Standard-harness agents** are easily supported out of the box via `/add-mcscopilot` (`ExecuteCopilotAsyncV2`).
  - **Modern / GitHub Copilot harness agents** (including the Section 8 agent built via `copilot-studio` MCP) cannot currently be invoked directly via `ExecuteCopilotAsyncV2` because `ExecuteCopilotAsyncV2OnAgenticRuntime` is internal-only (`microsoft/Copilot-Managed-Runtime#16`). To embed or call a modern-harness agent from a Code App today, use one of 3 workarounds:
    1. **MCP / A2A client channel (Preview) → Power Platform Custom Connector / MCP server** (Entra OAuth 2.0 delegated `MCS.InvokeAsMCP` / `MCS.InvokeAsA2A`, app ID `6f46e6ed-07bf-4616-80f0-47546850f654`) — works programmatically in both Code Apps and CMR with user identity passthrough.
    2. **`Web app` channel `<iframe>`** embed (where host framing/CSP permits).
    3. **Standard-harness facade agent** called via `ExecuteCopilotAsyncV2`, optionally delegating to your modern-harness agent via **A2A connected agent** or a Power Automate flow.
- Pay attention to the `McpSession` wrapper generated by `/add-workiq`: it handles the stateless-tolerant JSON-RPC `initialize` handshake automatically (never sending `Mcp-Session-Id` on `initialize`).
- Refreshing the **`Local Play:` URL** picks up the updated `power.config.json` immediately so you can run a live Work IQ query before committing to a hosted deployment in Lab 5.5.

## Verify It Worked

- [ ] `WorkIQCopilotMCPService` and the `McpSession` wrapper exist under `src/` (if Work IQ is available in your tenant), and the **Ask Work IQ** panel compiles cleanly.
- [ ] If you also enabled `/add-mcscopilot`, the Copilot Studio connector service is generated and wired to the **Ask Equipment Agent** tab.
- [ ] `npm run build` completes with zero errors.
- [ ] Refreshing or opening the printed **`Local Play:` URL** lets you open the **Ask Work IQ** panel and test a prompt live inside the Power Apps host.

## Troubleshooting

- **`-32001 Session not found` from Work IQ:** Verify the `McpSession` wrapper omits `Mcp-Session-Id` on the initial `initialize` call and uses the skill's auto-retry pattern.
- **No Work IQ or M365 Copilot license in sandbox:** Skip `/add-workiq` cleanly (or test `/add-mcscopilot` after Section 8) and continue straight to Lab 5.5 to deploy everything you built in Labs 5.1–5.3.

## Next Step

- Continue to **[Lab 5.5 — Production Build, Deploy & Cross-App Verification](05-deploy-and-verify-end-to-end.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
