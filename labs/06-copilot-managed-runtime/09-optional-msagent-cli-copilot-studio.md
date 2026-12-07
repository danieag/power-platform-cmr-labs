# Lab 6.9 — Optional (Ignite Preview): Code-First Copilot Studio Agents with `msagent` CLI

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~15 min (pick any) | **Track:** Extended | **Mode:** Optional Bonus (Ignite Preview)
> **Plugins & Skills:** `Microsoft.Agents.Hosting.Cli` (`msagent`, .NET 10 global tool), optional `msagent-assistant` plugin (`microsoft/AgentHosting.Cli`)

## Goal

Explore Microsoft Ignite's **Copilot Managed Runtime agent developer tooling**
(**Public Preview**): **`msagent`** (`Microsoft.Agents.Hosting.Cli`). Whereas
**Section 8** teaches **MCP-first cloud authoring** (fastest way to author
agents directly in Copilot Studio with zero local files), **`msagent`** brings
**Git-backed code-first SDLC & true `dev` → `test` → `prod` deployment
promotion** to Copilot Studio agents and standalone workflows — right from your
local machine!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Tooling check & install (`Microsoft.Agents.Hosting.Cli`):** Verifies `.NET 10 SDK` (including ASP.NET Core 10 runtime), asks approval before installing `dotnet tool install --global Microsoft.Agents.Hosting.Cli --prerelease`, and verifies `msagent --version`.
2. **Auth, environment selection & local scaffold (`msagent auth` / `env` / `agent create`):** Creates a named auth profile (`msagent auth create -n Lab`), selects `<YOUR_ENV_ALIAS>`'s non-Production environment (`msagent env list` → `msagent env select <env-id>`), and scaffolds a local Git-friendly **Contoso Shift Triage Agent** under `workspaces/contoso-shift-triage-agent` (zero cloud mutations until deploy!).
3. **Named stage deployments, draft evaluations & live testing (`msagent deployment` / `agent eval` / `test`):** Creates a named `develop` deployment (`msagent deployment create --deployment-type dev`), uploads a cloud draft (`msagent agent deploy`), runs automated smoke evaluations (`msagent agent eval run --from-csv ... --watch` or `--generate 3`), publishes (`--publish`), and queries the live agent right from your terminal (`msagent test ask`) or local UI (`msagent test playground`).
4. **`msagent-assistant` plugin & Code Agents roadmap:** Reviews how the optional `msagent-assistant@copilot-studio-cli-plugin` adds 9 guided agent skills + GitHub Copilot App's inline **Copilot Studio Chat Canvas**, and how **Code Agents on CMR (Early-Access Preview)** extend CMR to custom code-authored agents.

## Copy Prompt

> **How to run:** This chapter is **100% optional (Public Preview)** and requires **.NET 10 SDK** plus Copilot Studio access in a non-Production environment (`<YOUR_ENV_ALIAS>`). Pick Option 1 to install & scaffold locally, Option 2 to deploy, evaluate & test live, or Option 3 for the plugin & Code Agents overview!

### Option 1 — Install `msagent`, Authenticate & Scaffold a Local Git-Backed Agent

Verify `.NET 10`, install the Ignite Preview `msagent` CLI (with your confirmation), sign in, and create a local Git-backed **Contoso Shift Triage Agent** definition — nothing is pushed to the cloud yet!

```text
Inside gitignored folder workspaces/contoso-shift-triage-agent (targeting my non-Production environment <YOUR_ENV_ALIAS>, resolving its EnvironmentId via power-platform-router or my active setup), walk me through getting started with the Ignite Preview `msagent` CLI (`Microsoft.Agents.Hosting.Cli`):

1. Check prerequisites first: run `dotnet --list-sdks` (must include `.NET 10.x`) and probe `msagent --version`.
   - If `.NET 10 SDK` is missing, STOP cleanly and tell me the exact download link (`https://dotnet.microsoft.com/en-us/download/dotnet/10.0`).
   - If `msagent` is missing, ask my explicit approval before running `dotnet tool install --global Microsoft.Agents.Hosting.Cli --prerelease` (and if already installed, show `msagent --version` and `msagent --help`).
2. Check `msagent auth list` / `msagent auth who`. If not signed in to my lab tenant, guide me through `msagent auth create --name Lab`, then run `msagent env list` and `msagent env select <YOUR_ENV_ALIAS-EnvironmentId>` (blocking any Production environment!).
3. Run `msagent agent create --agent-type MCSAgent --name "Contoso Shift Triage Agent" --description "Assists field technicians with shift handoffs, equipment condition triage, and escalation checklists" --initial-prompt "Help Contoso field technicians triage equipment alerts, prioritize service requests, and draft clear shift handoff notes." --project "workspaces/contoso-shift-triage-agent" --json`.
4. Inspect the generated local YAML/JSON project tree and show me how cleanly it diffs in Git (confirming zero cloud changes have been made yet!).
```

### Option 2 — Deploy Draft (`dev`), Run Automated Evaluations, Publish & Test Locally

Create a named `dev` deployment target, push your local agent definition as a cloud draft, run automated Copilot Studio evaluations from the terminal, publish, and chat with it via `msagent test ask` & `msagent test playground`!

```text
Inside workspaces/contoso-shift-triage-agent (using my signed-in `msagent` profile targeting non-Production environment <YOUR_ENV_ALIAS> — remember cloud drafts, evals, and live queries consume Copilot Credits!):

1. Show me a concise plan and ask my explicit approval before running any cloud deployment or billable evaluation:
   - Create a named development target: `msagent deployment create --agent-name "Contoso Shift Triage Agent" --deployment-name develop --deployment-type dev` (explain how teams add `test` and `prod` targets the exact same way for real multi-environment ALM!).
   - Upload the local agent definition as a cloud draft: `msagent agent deploy --agent-name "Contoso Shift Triage Agent" --deployment-name develop --json`.
   - Create a tiny 3-row regression CSV `shift-smoke.csv` (`conversationNumber,question,response`) testing shift handoff & triage guidance, then run `msagent agent eval run --agent-name "Contoso Shift Triage Agent" --environment-id <YOUR_ENV_ALIAS-EnvironmentId> --from-csv shift-smoke.csv --name ShiftSmokeV1 --watch` and inspect results with `msagent agent eval show --run-id <id> --transcript`.
2. After reviewing the draft evaluation results, ask my explicit approval to publish (`msagent agent deploy --deployment-name develop --publish`), then send one live test query via `msagent test ask --deployment-name develop --query "An oil pump just dropped to condition score 38 — what should I log in my shift handoff?" --plain` and show me the command to launch the local browser chat UI (`msagent test playground --deployment-name develop`).
```

### Option 3 — Optional `msagent-assistant` Plugin & CMR Code Agents Roadmap (Read-Only)

Learn how to pair `msagent` with GitHub Copilot's official `msagent-assistant` plugin and see how **MCP-first (Section 8)**, **`msagent` CLI (Preview)**, and **Code Agents (Early Access)** fit together.

```text
Give me a crisp, read-only comparison tailored to my lab journey covering:
1. When to use **Section 8's Copilot Studio MCP server** (fast cloud-first authoring with zero local files) vs. **`msagent` CLI** (`Microsoft.Agents.Hosting.Cli` — Git diffs, PR reviews, CSV evaluations, and `dev`/`test`/`prod` promotion) vs. **CMR Code Agents (Early-Access Preview)** (custom code-authored agents hosted on CMR with Entra ID, channels & monitoring — `aka.ms/cmrcodeagents-signup`).
2. The exact commands to optionally install Microsoft's `msagent-assistant` plugin (`/plugin marketplace add microsoft/AgentHosting.Cli` → `/plugin install msagent-assistant@copilot-studio-cli-plugin`), summarizing its 9 skills (`create-agent`, `add-knowledge`, `add-skill`, `add-channel`, `deploy-agent`, `/chat`, etc.) and the GitHub Copilot App's inline **Copilot Studio Chat Canvas**.
```

## What to Expect & Approvals

- **Real cloud billing warning:** Authoring YAML/JSON files locally is free, but **`msagent agent deploy`**, **`msagent agent eval run`**, **`msagent test ask`**, and **`msagent test playground`** invoke the real Copilot Studio cloud runtime and **consume Copilot Credits**. Always use a non-Production environment and confirm before deploying or running evals.
- **Public Preview disclaimer:** `msagent` is actively evolving — check `msagent --help` if a flag name shifts in a newer prerelease (`dotnet tool update --global Microsoft.Agents.Hosting.Cli --prerelease`).
- **Deep Dive in Section 8:** Want the full `msagent-assistant` plugin walkthrough (`add-knowledge`, `add-skill`, `add-channel`, Chat Canvas) AND the **Hybrid Copilot Studio MCP + `msagent` CLI** round-trip workflow? Continue to **[Lab 8.6](../08-copilot-studio/06-optional-msagent-cli-and-plugin.md)** and **[Lab 8.7](../08-copilot-studio/07-optional-hybrid-mcp-and-msagent.md)** inside **[Section 8 · Copilot Studio](../08-copilot-studio/README.md)**!

## Verify It Worked

- [ ] *(Option 1)* `msagent --version` succeeded, your profile authenticated against `<YOUR_ENV_ALIAS>`, and local YAML/JSON agent definition files were scaffolded cleanly under `workspaces/contoso-shift-triage-agent`.
- [ ] *(Option 2)* A `develop` deployment was created, the draft deployed and passed CSV evaluation (`msagent agent eval show --transcript`), published with `--publish`, and answered a live `msagent test ask` query!
- [ ] *(Option 3)* You have a clear decision guide for MCP-first vs. `msagent` CLI vs. Code Agents.

## Troubleshooting

- **`msagent auth create` fails with code `12007` in non-interactive shell:** Interactive login / device code cannot run under `--non-interactive=true`; run `msagent auth create --name Lab` in an interactive terminal window.
- **`msagent` says `.NET 10` or `ASP.NET Core 10` runtime is missing:** Install the full **.NET 10 SDK** (which bundles both the .NET 10 and ASP.NET Core 10 runtimes).
- **Re-running `--from-csv` with the same `--name ShiftSmokeV1` is refused:** By design, `msagent` prevents overwriting an existing durable test set silently — rerun evaluations against the saved set using `--testset ShiftSmokeV1 --watch` instead!

## Next Step

- Try optional **[Lab 6.10 — Maker-to-Pro-Dev Handoff: Create in Copilot Studio / Cowork / Code, Edit via `ms` CLI](10-optional-maker-to-prodev-handoff.md)** to pull a browser-created CMR app into VS Code / GitHub Copilot, polish it on a branch, and redeploy!
- Or continue to **[Section 7 · Power Pages](../07-power-pages/README.md)** → **[Lab 7.1 — Scaffold Portal & Solution](../07-power-pages/01-scaffold-portal-and-solution.md)**, or jump to **[Section 8 · Copilot Studio](../08-copilot-studio/README.md)** to compare MCP-first cloud agent authoring!
