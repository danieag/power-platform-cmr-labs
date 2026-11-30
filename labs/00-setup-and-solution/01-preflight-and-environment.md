# Lab 0.1 — Pick Your Target Environment & Quick Preflight

> **Section:** 0 · Setup & Solution Anchor | **Time:** ~5 min | **Track:** Core | **Mode:** Foundation (required first)
> **Plugins & Skills:** `power-platform-router` *(recommended, optional soft check)* or `pac` CLI

## Goal

Pick the **one Power Platform environment** you will use throughout this lab
series with minimal friction:
- If you installed `power-platform-router` (or have your own custom router /
  existing `pac auth` profile), reuse it right away.
- If not, sign in quickly via **`pac auth create --deviceCode`** (the agent
  displays the device-login URL and code directly in the prompt), view **all
  your accessible environments with their Type right next to them**, and choose
  whichever environment you want to build in.

## Prerequisites

- Official plugins installed for the lab tracks you want to test (via [`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup) or manually).
- *(Recommended, optional)* `power-platform-connect` and `power-platform-router` for automatic cross-session environment routing — **not required** if you already manage connections yourself or want to sign in directly with PAC CLI.
- Access to a non-Production Power Platform environment with System Customizer or System Administrator permissions (**Developer**, **Sandbox**, **Trial / Subscription-based Trial**, or **Default** environments are all supported; only **Production** environments are blocked as a safety guardrail).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Soft check for routing skills (`lab-navigator` + optional `power-platform-router`):** Checks whether `power-platform-connect` / `power-platform-router` is installed; if not, recommends them gently and immediately lets you **Continue anyway**.
2. **Sign-in & environment discovery (`pac` CLI / custom router):** Reuses an existing signed-in profile, or runs `pac auth create --deviceCode` (showing the login URL and code directly in chat) followed by `pac env list` displaying every environment with its exact `(Type)`.
3. **Production-only safety guardrail:** Allows `Developer`, `Sandbox`, `Trial` / `SubscriptionBasedTrial`, and `Default` environments freely while blocking `Production` environments.
4. **Local state handoff (`.lab-state.json`):** Selects the chosen environment via `pac env select` and saves non-sensitive `envAlias`, `environmentUrl`, `environmentId`, and `routingMode` locally (gitignored) without touching any cloud resources.

## Copy Prompt

> **How to run:** Open this Markdown guide alongside your AI agent, then copy the prompt below into chat (or simply type `Start lab` inside this repo).

```text
Run a lightweight, non-blocking preflight to pick my target lab environment <YOUR_ENV_ALIAS>:

1. Soft check (never block): check if power-platform-router / power-platform-connect is installed. If not, briefly mention they are recommended from danieag/power-platform-cmr-setup and immediately offer to Continue anyway.
2. Check for existing saved environments (from power-platform-router, my own custom router/registry, or existing pac auth list profiles).
   - If I am not signed into PAC CLI yet (or want a different account), ask for my sign-in email and run pac auth create --deviceCode, displaying BOTH the login URL (https://microsoft.com/devicelogin) and the exact device code directly inside your question so I can sign in and confirm.
3. List ALL environments available to my signed-in account (for example via pac env list) with the environment Type shown right next to each name — e.g., "Contoso Demo (Trial)", "My Dev (Developer)", "Lab Env (Sandbox)", "Default (Default)". Allow Developer, Sandbox, Trial / Subscription-based Trial, and Default environments freely; block only Production environments as a safety guardrail.
4. Select my chosen environment (pac env select when using PAC CLI), summarize briefly what CLIs/MCPs are already active (without forcing extra logins up front — later sections will handle Azure CLI or specific MCP sign-ins just in time), save envAlias, environmentUrl, environmentId, and routingMode to local gitignored .lab-state.json, and stop here to show me Lab 0.2 (do NOT ask for solution name or publisher prefix yet — Lab 0.2 will query existing publishers & solutions in this environment first).
```

## What to Expect & Approvals

- **Soft check, never a hard block:** missing `power-platform-router` / `power-platform-connect` shows a brief recommendation and lets you **Continue anyway** immediately.
- **Environment-type guardrail (Production only):** every accessible environment appears with its `(Type)` label (`Developer`, `Sandbox`, `Trial`, `SubscriptionBasedTrial`, `Default`, `Production`). You can freely pick any non-Production environment (including Trial/demo tenants); only `Production` is blocked.
- **One clean step at a time:** Lab 0.1 only picks and connects your environment; Lab 0.2 automatically queries existing publishers/prefixes and unmanaged solutions in that environment before asking you to pick or create one.
- **Just-in-time sign-in:** getting PAC CLI connected to your chosen environment is enough to move straight into Lab 0.2 — you won't be forced to sign into Azure CLI, `pa`, `ms`, or optional MCPs until you reach a section that actually needs them.

## Verify It Worked

- [ ] Your chosen target environment (`<YOUR_ENV_ALIAS>`) is confirmed and selected (and `pac env who` / your router reflects it).
- [ ] You have a brief summary of active plugins/CLIs/MCPs without being blocked by unused workloads.
- [ ] If running inside this repo, `.lab-state.json` exists locally (with `envAlias`, `environmentUrl`, `environmentId`, and `routingMode`) and is ignored by `git status`.

## Troubleshooting

- **Device-code prompt expired before you signed in:** Simply ask the agent to run `pac auth create --deviceCode` again for a fresh code.
- **Want to use `power-platform-connect` / `power-platform-router` in GitHub Copilot Desktop App, but they didn't appear?** Fully quit Copilot via **Task Manager (`Ctrl+Shift+Esc`) → End task on GitHub Copilot**, reopen the app, and confirm both skills are toggled **on** under **Customize > Installed > Skills** — or choose **Continue anyway**.
- **Expired token on one CLI later:** Re-authenticate only that single CLI (`pac auth create`, `dataverse auth create`, or `az login`) — never run `auth clear` or delete working profiles.

## Next Step

- **Path A (Full Build — tests the Dataverse plugin):** Open **[Lab 0.2 — Create Custom Publisher & Single Lab Solution](02-create-publisher-and-solution.md)** and copy its full prompt into your agent (the agent will also print it pre-filled for you).
- **Path B (Fast-Track Starter Solution — skip building 4 tables):** Open **[Fast-Track Starter Solution Guide](../../assets/starter-solution/README.md)** to import the unmanaged starter solution and jump straight to Lab 1.3 + Sections 2–7.
