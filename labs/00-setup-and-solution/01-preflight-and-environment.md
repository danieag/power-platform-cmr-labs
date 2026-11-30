# Lab 0.1 — Preflight & Verify Saved Environment

> **Section:** 0 · Setup & Solution Anchor | **Time:** ~5 min | **Track:** Core | **Mode:** Foundation (required first)
> **Plugins & Skills:** `power-platform-router`, `power-platform-connect`

## Goal

Verify your installed plugins and confirm the **one Power Platform environment**
you will use across this lab series using your saved connection alias from
[`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup)
— without re-entering Environment URLs, Tenant IDs, or sign-in emails.

## Prerequisites

- Completed `danieag/power-platform-cmr-setup` (selected plugins + `power-platform-connect` + `power-platform-router`).
- Access to a **non-production** Power Platform developer or sandbox environment with System Customizer or System Administrator permissions.

## Copy Prompt

> **Shortcut (inside this repo):** type `Start lab` or `Run Lab 0.1`.

```text
Use power-platform-router to inspect my saved Power Platform connections and verify my target lab environment <YOUR_ENV_ALIAS> (or list my saved aliases if I haven't picked one yet).
Check which Power Platform, Dataverse, Copilot Managed Runtime, and Copilot Studio plugins/MCP servers are currently active, confirm my active identity on the connected CLIs/MCPs without mutating any cloud resources, and record my chosen envAlias in a local gitignored .lab-state.json file.
When verified, summarize what is ready and give me the exact prompt for Lab 0.2.
```

## What to Expect & Approvals

- `power-platform-router` reads your token-free binding records in `%LOCALAPPDATA%\PowerPlatformSetup\connections\*.json`.
- If you have **one** saved environment, the agent proposes it directly for confirmation. If you have **several**, pick your lab sandbox/developer environment once.
- If no saved connection exists yet, the agent offers `power-platform-connect` so you connect once and reuse it for every remaining chapter.
- No cloud resources are created or modified in this chapter.

## Verify It Worked

- [ ] Your chosen environment alias, URL, and signed-in account are confirmed (non-production dev/sandbox environment).
- [ ] You can see which CLIs and MCP servers (PAC, Azure CLI, Dataverse CLI/MCP, FlowAgent MCP, Copilot Studio MCP, `ms` CLI) are ready for the tracks you want to run.
- [ ] If running inside this repo, `.lab-state.json` exists locally and is ignored by `git status`.

## Troubleshooting

- **Personal skills don't appear in GitHub Copilot Desktop App:** Fully quit Copilot via **Task Manager (`Ctrl+Shift+Esc`) → End task on GitHub Copilot**, reopen the app, and confirm `power-platform-connect` and `power-platform-router` are toggled **on** under **Customize > Installed > Skills**.
- **Expired token on one CLI:** Re-authenticate only that single CLI (`pac auth create`, `dataverse auth create`, or `az login`) — never run `auth clear` or delete your saved connection JSON.

## Next Step

- Continue to **[Lab 0.2 — Create Custom Publisher & Single Lab Solution](02-create-publisher-and-solution.md)** or type `Next step`.
