# Lab 8.6 — Optional (Public Preview): Code-First Agents with `msagent` CLI & `msagent-assistant` Plugin

> **Section:** 8 · Copilot Studio | **Time:** ~15 min | **Track:** Extended | **Mode:** Optional Bonus (**Public Preview**)
> **Plugins & Tools:** [`Microsoft.Agents.Hosting.Cli`](https://github.com/microsoft/AgentHosting.Cli) (`msagent`, .NET 10 global tool), optional [`msagent-assistant`](https://github.com/microsoft/AgentHosting.Cli/blob/main/.github/plugins/msagent-assistant/README.md) plugin (`microsoft/AgentHosting.Cli`)

> [!WARNING] Public Preview Notice — Subject to Change
> **`Microsoft.Agents.Hosting.Cli` (`msagent`)** and the companion **`msagent-assistant`** plugin are in **Public Preview** and governed by Microsoft's [Supplemental Terms of Use for Previews](https://www.microsoft.com/en-us/business-applications/legal/supp-powerplatform-preview/). Commands, YAML schemas, and plugin workflows may change without notice — always check `msagent --help` and accept prerelease updates (`dotnet tool update microsoft.agents.hosting.cli --prerelease -g`). This lab requires installing the **.NET 10 SDK**, the **`msagent`** .NET global tool, and (optionally) the **`msagent-assistant`** plugin.

## Goal

Experience Microsoft's **code-first local development & Git ALM workflow** for
Copilot Studio agents using **`msagent` CLI** (`Microsoft.Agents.Hosting.Cli`)
and the optional **`msagent-assistant`** coding-assistant plugin:
1. **Install & configure prerequisites (Public Preview):** Verify `.NET 10 SDK`, install `microsoft.agents.hosting.cli --prerelease -g`, and optionally install the **`msagent-assistant@copilot-studio-cli-plugin`** (9 guided agent skills + GitHub Copilot App's inline **Copilot Studio Chat Canvas**!).
2. **Local Git-native agent authoring:** Authenticate with named profiles (`msagent auth create` / `auth who`), select `<YOUR_ENV_ALIAS>`, scaffold a local YAML/JSON agent project under `workspaces/contoso-msagent-lab` (`msagent agent create`), and enrich it locally with knowledge, a reusable **`SKILL.md`** skill bundle (`add-skill`), and Teams / Microsoft 365 Copilot channels (`add-channel`) — **zero cloud changes until you deploy!**
3. **Named stage deployments, connection bindings, CSV evaluations & local testing:** Create a named `develop` deployment (`msagent deployment create --deployment-type dev`), push a cloud draft (`msagent agent deploy`), inspect/bind connector references (`msagent deployment connection list/update`), run automated service-side evaluations (`msagent agent eval run --from-csv` or `--generate 3`), publish (`--publish`), and test live from your terminal (`msagent test ask`), local browser UI (`msagent test playground`), or GitHub Copilot App's **Copilot Studio Chat Canvas** (`/chat`)!

## Prerequisites & Optional Plugin Setup

| Component | Install / Update Command | Required? |
| --- | --- | --- |
| **.NET 10 SDK** *(includes .NET 10 + ASP.NET Core 10 runtimes)* | Download from [dotnet.microsoft.com/download/dotnet/10.0](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) | **Yes** |
| **`msagent` CLI (Public Preview)** | `dotnet tool install microsoft.agents.hosting.cli --prerelease -g` *(update: `dotnet tool update microsoft.agents.hosting.cli --prerelease -g`)* | **Yes** |
| **`msagent-assistant` Plugin (Public Preview)** | `/plugin marketplace add microsoft/AgentHosting.Cli` → `/plugin install msagent-assistant@copilot-studio-cli-plugin` *(adds 9 skills + GitHub Copilot App's inline **Copilot Studio Chat Canvas**)* | **Optional (Recommended)** |
| **Copilot Studio VS Code Extension** | Optional visual YAML editor (`ms-CopilotStudio.vscode-copilotstudio`) | Optional |

## How It Works (Step-by-Step & Skills Breakdown)

1. **Tooling & plugin check:** Verifies `dotnet --list-sdks` (`.NET 10.x`), asks approval before installing `microsoft.agents.hosting.cli --prerelease -g`, checks `msagent --version`, and notes whether `msagent-assistant` is installed (falling back cleanly to `msagent --help` if you prefer CLI-only).
2. **Named auth profiles & local scaffold (`msagent auth` / `env` / `agent create`):** Creates a reusable auth profile (`msagent auth create -n Lab`), confirms metadata token-free with `msagent auth who`, selects `<YOUR_ENV_ALIAS>` (`msagent env select <env-id>`), and generates local Git-tracked YAML/JSON files (`workspaces/contoso-msagent-lab`) without touching the cloud.
3. **Local enrichment (`msagent-assistant` skills or YAML edits):**
   - `add-knowledge`: Adds grounded knowledge sources with optional Graph access verification.
   - `add-skill`: Authors a real `SKILL.md` procedure and imports `behaviors/<name>/SKILL.md` + `skill.mcs.yml` cleanly via the plugin helper.
   - `add-channel`: Merges `Teams` and/or `Microsoft 365 Copilot` channels into `settings.mcs.yml` (the two channels supported for CLI-authored GitHub Copilot harness agents).
4. **Multi-stage ALM (`deployment create` → `agent deploy` → `deployment connection` → `agent eval` → `test`):** Demonstrates how teams define `dev`, `test`, and `prod` deployment slots with per-environment connection bindings (source files store connection *references*, never credentials!), detect cloud drift automatically (`--overwrite` required only when intentionally forcing local over cloud), run automated evaluations (`--generate` or `--from-csv`), and chat live (`test ask`, `test playground`, or `/chat` Chat Canvas).

## Copy Prompt

> **How to run:** This chapter is **100% optional (Public Preview)**. Run Prompt 1 first to verify prerequisites, install `msagent` (with your approval), and scaffold locally (free — zero cloud writes!). Then run Prompt 2 when you're ready to deploy a `dev` draft, run evaluations, and test live!

### Prompt 1 — Install `msagent` CLI (Public Preview), Auth & Scaffold Local Agent

```text
Walk me through setting up the Public Preview `msagent` CLI (`Microsoft.Agents.Hosting.Cli`) and scaffolding a local Git-backed Copilot Studio agent inside `workspaces/contoso-msagent-lab` targeting my non-Production environment <YOUR_ENV_ALIAS> (do NOT deploy or consume Copilot Credits yet):

1. Check prerequisites first (never install or sign in silently!):
   - Run `dotnet --list-sdks` (verify `.NET 10.x` is installed; if missing, stop and give me the download link `https://dotnet.microsoft.com/en-us/download/dotnet/10.0`).
   - Probe `msagent --version`. If missing, ask my explicit approval before running `dotnet tool install microsoft.agents.hosting.cli --prerelease -g`.
   - Also check whether I want the optional `msagent-assistant` plugin (`/plugin marketplace add microsoft/AgentHosting.Cli` → `/plugin install msagent-assistant@copilot-studio-cli-plugin`) and briefly summarize its 9 skills (`create-agent`, `clone-agent`, `pull-agent`, `deploy-agent`, `publish-agent`, `add-knowledge`, `add-skill`, `add-channel`, `delete-agent`) plus the GitHub Copilot App's inline **Copilot Studio Chat Canvas**.
2. Check `msagent auth list` and `msagent auth who`. If not authenticated to my lab tenant, guide me to run `msagent auth create --name Lab` interactively, then run `msagent env list` and `msagent env select <YOUR_ENV_ALIAS-EnvironmentId>` (blocking any Production environment!).
3. Scaffold a local agent project (zero cloud writes!):
   `msagent agent create --agent-type MCSAgent --name "Contoso Field Triage CLI" --description "Code-first field triage assistant for equipment alerts and shift checklists" --initial-prompt "Assist Contoso field technicians with equipment condition triage, safety checklists, and escalation guidance (any repair estimated over 1,000 requires Approval Justification)." --project "workspaces/contoso-msagent-lab" --json`
4. Inspect the generated local YAML/JSON directory structure and explain how source files store declarative definitions & connection references (never credentials!), ready for Git diffs and PR reviews.
```

### Prompt 2 — Enrich Locally, Deploy `dev` Slot, Evaluate, Publish & Test Live

```text
Inside `workspaces/contoso-msagent-lab` (targeting non-Production environment <YOUR_ENV_ALIAS> — remember cloud deployments, evaluations, and live `test ask` / `playground` queries invoke real Copilot Studio services and consume Copilot Credits!):

1. Optional local enrichment (free, local files only): ask if I want to add a local channel (`Teams` and/or `Microsoft 365 Copilot` in `settings.mcs.yml` via `add-channel`) or a reusable `SKILL.md` procedure (`add-skill` if `msagent-assistant` is installed) before deploying.
2. Present a concise plan and ask my explicit approval before any cloud deployment or billable evaluation:
   - Create a named `dev` deployment slot: `msagent deployment create --agent-name "Contoso Field Triage CLI" --deployment-name develop --deployment-type dev` (and explain how teams add `test` and `prod` slots + `msagent deployment connection list/update` for multi-environment ALM!).
   - Upload the draft: `msagent agent deploy --agent-name "Contoso Field Triage CLI" --deployment-name develop --json`.
   - Create a 3-row CSV `workspaces/contoso-msagent-lab/triage-smoke.csv` (`conversationNumber,question,response`) testing the > 1,000 approval rule and safety checklist, then run `msagent agent eval run --agent-name "Contoso Field Triage CLI" --environment-id <YOUR_ENV_ALIAS-EnvironmentId> --from-csv triage-smoke.csv --name TriageSmokeV1 --watch` (or `--generate 3 --watch`) and inspect transcripts via `msagent agent eval show --run-id <id> --transcript`.
3. After reviewing evaluation results, ask my explicit approval to publish (`msagent agent deploy --deployment-name develop --publish`), then send one live test query with `msagent test ask --deployment-name develop --query "EQ-1002 gas detector dropped to score 38 with a 1,450 repair estimate — what steps apply?" --plain` and show me how to open `msagent test playground --deployment-name develop` (or `/chat` in GitHub Copilot App's Copilot Studio Chat Canvas!).
```

## What to Expect & Approvals

- **Public Preview disclaimer:** Expect rapid updates during Public Preview. Always review AI-generated Copilot Studio YAML before deploying, and never pass `--overwrite` blindly (drift protection prevents overwriting cloud edits silently!).
- **Cost & Copilot Credits:** Local authoring (`agent create`, YAML edits, Git commits) is free; **`agent deploy`**, **`agent eval run`**, **`test ask`**, **`test playground`**, and the **Chat Canvas** hit live Copilot Studio cloud services and **consume Copilot Credits**.
- **Safe deletion:** `msagent agent delete` removes the cloud agent and local registration/deployment records while leaving source files on disk; `msagent deployment delete` deletes a single deployment slot (only deleting the cloud agent if `--delete-deployed-mcs-agent` is passed). Always confirm targets explicitly.

## Verify It Worked

- [ ] `msagent --version` succeeded on `.NET 10` and `msagent auth who` confirmed your non-Production `<YOUR_ENV_ALIAS>` profile.
- [ ] Local YAML/JSON agent files scaffolded cleanly under `workspaces/contoso-msagent-lab` with zero secrets or hardcoded credentials.
- [ ] Named `develop` deployment uploaded as a draft, passed service-side evaluation (`msagent agent eval show --transcript`), published with approval, and answered a live `msagent test ask` query!

## Troubleshooting

- **`msagent auth create` fails with code `12007` / exit `3`:** Interactive sign-in (including device code) cannot run under `--non-interactive=true` — run `msagent auth create --name Lab` in an interactive terminal window.
- **`msagent` reports missing `.NET 10` or `ASP.NET Core 10` runtime:** Install the full **.NET 10 SDK**, which bundles both runtimes.
- **Re-running `--from-csv` with the same `--name TriageSmokeV1` is rejected:** `msagent` protects saved durable test sets from accidental overwrites — re-run against the saved set with `--testset TriageSmokeV1 --watch` or pick a new `--name`.
- **Drift error on `msagent agent deploy`:** Cloud edits occurred since your last local sync — commit/back up local changes and run `msagent agent pull` to reconcile before deploying (only use `--overwrite` when intentionally forcing local over cloud!).

## Next Step

- Ready to see how **Copilot Studio MCP** and **`msagent` CLI** work **together** on the *same* agent? Continue to **[Lab 8.7 — Optional (Public Preview): Hybrid Workflow — Using `copilot-studio` MCP & `msagent` CLI Together](07-optional-hybrid-mcp-and-msagent.md)**!
