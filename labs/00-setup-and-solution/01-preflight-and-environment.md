# Lab 0.1 — Preflight & Verify Target Environment

> **Section:** 0 · Setup & Solution Anchor | **Time:** ~5 min | **Track:** Core | **Mode:** Foundation (required first)
> **Plugins & Skills:** `power-platform-router`, `power-platform-connect` *(recommended, optional soft check)*

## Goal

Verify your installed Power Platform / CMR plugins and confirm the **one
non-production Power Platform environment** you will use across this lab series.
If you installed `power-platform-router` and `power-platform-connect` from
[`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup),
this step reuses your saved connection automatically; if you already have your
own custom environment router or CLI/MCP logins configured, this step runs as a
**soft check** and lets you **Continue anyway**.

## Prerequisites

- Official plugins installed for the lab tracks you want to test (via `danieag/power-platform-cmr-setup` or manually).
- *(Recommended, optional)* `power-platform-connect` and `power-platform-router` installed and enabled for automatic environment routing — **not required** if you already manage connections yourself.
- Access to a **non-production** Power Platform developer or sandbox environment with System Customizer or System Administrator permissions.

## Copy Prompt

> **Shortcut (inside this repo):** type `Start lab` or `Run Lab 0.1`.

```text
Run a read-only preflight check for my target lab environment <YOUR_ENV_ALIAS> (without mutating any cloud resources):
1. Soft check: check whether power-platform-router / power-platform-connect (and saved bindings in %LOCALAPPDATA%\PowerPlatformSetup\connections\) are installed.
   - If installed, inspect my saved connections and confirm <YOUR_ENV_ALIAS> (or let me pick one).
   - If NOT installed, DO NOT block the lab: note that we recommend installing power-platform-connect and power-platform-router via danieag/power-platform-cmr-setup, detect any existing environment setup I already have (custom router skills, active Dataverse/FlowAgent/Copilot Studio MCP servers, or signed-in pac / dataverse / az / ms profiles), and offer me a "Continue anyway" option to confirm my target environment right now.
2. Summarize which Power Platform, Dataverse, Copilot Managed Runtime, and Copilot Studio plugins/MCP servers/CLIs are ready in this session.
3. Once I confirm my target environment (or choose "Continue anyway"), save my non-sensitive envAlias and routingMode ("power-platform-router" or "custom-or-direct") into local gitignored .lab-state.json, and give me the exact prompt for Lab 0.2.
```

## What to Expect & Approvals

- **Soft check, never a hard block:** if `power-platform-router` / `power-platform-connect` are not installed, the agent briefly recommends them and immediately offers **Continue anyway** using your existing custom router or active CLI/MCP sign-ins.
- If `power-platform-router` *is* installed, it reads your token-free binding records in `%LOCALAPPDATA%\PowerPlatformSetup\connections\*.json` and proposes your saved environment(s) for confirmation.
- No cloud resources are created or modified in this chapter.

## Verify It Worked

- [ ] Your target non-production developer/sandbox environment (`<YOUR_ENV_ALIAS>`) is confirmed (either via `power-platform-router` or via **Continue anyway** with your existing setup).
- [ ] You can see which CLIs and MCP servers (PAC, Azure CLI, Dataverse CLI/MCP, FlowAgent MCP, Copilot Studio MCP, `ms` CLI) are ready for the tracks you want to run.
- [ ] If running inside this repo, `.lab-state.json` exists locally (with `envAlias` and `routingMode`) and is ignored by `git status`.

## Troubleshooting

- **Want to use `power-platform-connect` / `power-platform-router` in GitHub Copilot Desktop App, but they didn't appear?** Fully quit Copilot via **Task Manager (`Ctrl+Shift+Esc`) → End task on GitHub Copilot**, reopen the app, and confirm both skills are toggled **on** under **Customize > Installed > Skills** — or choose **Continue anyway** to use your own routing/CLI setup.
- **Expired token on one CLI:** Re-authenticate only that single CLI (`pac auth create`, `dataverse auth create`, or `az login`) — never run `auth clear` or delete working profiles.

## Next Step

- Continue to **[Lab 0.2 — Create Custom Publisher & Single Lab Solution](02-create-publisher-and-solution.md)** or type `Next step`.
