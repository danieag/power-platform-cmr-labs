# Lab 8.7 — Optional (Public Preview): Hybrid Workflow — Using `copilot-studio` MCP & `msagent` CLI Together

> **Section:** 8 · Copilot Studio | **Time:** ~12 min | **Track:** Extended | **Mode:** Optional Bonus (**Public Preview**)
> **Plugins & Tools:** `copilot-studio` MCP (`@microsoft/copilot-studio-mcp@latest`) **+** [`Microsoft.Agents.Hosting.Cli`](https://github.com/microsoft/AgentHosting.Cli) (`msagent` — Public Preview) + optional `msagent-assistant` plugin

> [!WARNING] Public Preview Notice — Subject to Change
> This hybrid lab combines **Copilot Studio MCP** with the **Public Preview `msagent` CLI** (`Microsoft.Agents.Hosting.Cli`). `msagent` commands, sync markers, and YAML formats are actively evolving under [Supplemental Preview Terms](https://www.microsoft.com/en-us/business-applications/legal/supp-powerplatform-preview/). Complete **Lab 8.6 Prompt 1** (`.NET 10 SDK` + `msagent` installed and signed into `<YOUR_ENV_ALIAS>`) before running this lab!

## Goal

Learn the **pro-developer hybrid architecture** — combining **Copilot Studio
MCP** (instant cloud discovery, knowledge uploads, workflow node testing, and
credit governance) with **`msagent` CLI** (Git-versioned YAML diffs, PR
reviews, reusable `SKILL.md` bundles, `dev`/`test`/`prod` promotion, and CSV
CI/CD evaluations) on the **exact same `Contoso Equipment Desk Agent`**!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Discover & Prototype in Cloud (`copilot-studio` MCP):** Build, upload SOP files, wire Dataverse MCP / workflows, and verify credits with `copilot-studio` MCP (Labs 8.1–8.4).
2. **Pull into Git (`msagent` CLI clone):** Clone your cloud agent into a local Git repo using `msagent agent create --agent-type MCSAgent --mcs-clone-agent-id <agentId> --mcs-clone-environment-id <envId> ...` (use a *different* `--environment-id` to promote/experiment safely in another environment, or the *same* environment to sync directly with the source cloud agent!).
3. **Iterate, Guard Against Drift & Promote (`msagent` pull / deploy):** Review YAML diffs in Git, add `dev`/`test`/`prod` deployment slots, run CSV evals — and whenever a teammate (or MCP!) edits the agent in the cloud, commit/back up local edits and run **`msagent agent pull`** so drift protection never loses work!
4. **Verify & Govern Back in Cloud (`copilot-studio` MCP):** Confirm the synced revision via `manage_agents(action=get_definition, view="outline")` and inspect real Copilot Credits impact via `get_consumption`!

### When to Use MCP vs. `msagent` CLI (And How They Fit Together)

| Task / Stage | Best Tool | Why |
| --- | --- | --- |
| **Rapid cloud prototyping, live connector/model discovery & knowledge file upload** | **`copilot-studio` MCP** | Zero local files; instant `discover_resources`, `upload_knowledge_file`, and `manage_agents(action=patch)` |
| **Agent Workflows, single-node draft testing (`test_node`) & classic harness upgrade** | **`copilot-studio` MCP** | Exclusive MCP superpowers (`workflow-design`, `test_node`, `workflow-troubleshooting`, `classic-upgrade`) |
| **Copilot Credits consumption & environment capacity analytics** | **`copilot-studio` MCP** | Real-time `get_consumption` (`environment_capacity`, `agent_usage`, `environment_insights`) |
| **Git-backed YAML diffs, PR code reviews & reusable `SKILL.md` bundles** | **`msagent` CLI** *(Public Preview)* | Stores declarative YAML/JSON in Git (no secrets); imports structured `behaviors/<name>/SKILL.md` bundles |
| **Multi-environment ALM (`dev` → `test` → `prod`) & per-stage connection bindings** | **`msagent` CLI** *(Public Preview)* | Named deployment slots (`deployment create`), per-slot `deployment connection list/update`, `--retarget` |
| **CI/CD CSV regression suites & local interactive testing (`playground` / Chat Canvas)** | **`msagent` CLI** *(Public Preview)* | Scriptable `msagent agent eval run --from-csv --watch`, `test ask --non-interactive --json`, `test playground` |

## Copy Prompt

> **How to run:** This chapter is **100% optional (Public Preview)** and assumes you created **Contoso Equipment Desk Agent** in Lab 8.1 (or any modern-harness cloud agent in `<YOUR_ENV_ALIAS>`) and installed `msagent` in Lab 8.6.

```text
Walk me through a safe, hands-on Hybrid Copilot Studio MCP + `msagent` CLI (Public Preview) workflow using my cloud "Contoso Equipment Desk Agent" in <YOUR_ENV_ALIAS>:

1. Cloud Discovery via Copilot Studio MCP (read-only):
   - Use `manage_agents(action=list)` / `manage_agents(action=get_summary)` on <YOUR_ENV_ALIAS> to locate "Contoso Equipment Desk Agent"'s exact `agentId`, current `revision`, and `<YOUR_ENV_ALIAS-EnvironmentId>`.
2. Clone the Cloud Agent into Local Git with `msagent` CLI:
   - Check `msagent --version` and `msagent auth who` first (confirming non-Production <YOUR_ENV_ALIAS>).
   - Explain clearly the difference between cloning into the SAME environment (stays connected to the source cloud agent for two-way sync; renaming does NOT fork it!) vs. cloning into a DIFFERENT target `--environment-id` (environment promotion).
   - Ask my approval, then clone "Contoso Equipment Desk Agent" into `workspaces/equipment-desk-msagent` using:
     `msagent agent create --agent-type MCSAgent --mcs-clone-agent-id <agentId> --mcs-clone-environment-id <YOUR_ENV_ALIAS-EnvironmentId> --environment-id <YOUR_ENV_ALIAS-EnvironmentId> --project "workspaces/equipment-desk-msagent" --json`
   - Initialize Git inside `workspaces/equipment-desk-msagent` (`git init -b main && git add . && git commit -m "chore: baseline clone from Copilot Studio MCP"`), inspect the generated YAML tree (including instructions, skills, knowledge, and connection references — confirming zero secrets!), and inspect `msagent deployment list -p workspaces/equipment-desk-msagent`.
3. Controlled Drift & Sync Drill (MCP Edit → `msagent agent pull` — ask my approval before each write!):
   - Make ONE tiny, reversible draft edit via Copilot Studio MCP `manage_agents(action=patch)` (for example, appending `" (Hybrid Sync Verified)"` to `greetingText`).
   - Show why running `msagent agent deploy` right now would detect cloud drift and refuse by default (protecting cloud edits from accidental clobbering without `--overwrite`!).
   - Commit/snapshot local files first, then run `msagent agent pull -an "Contoso Equipment Desk Agent" -p workspaces/equipment-desk-msagent` and show me the exact `git diff` proving the MCP cloud edit landed cleanly in local Git YAML!
4. Close the Loop Back in Copilot Studio MCP (read-only):
   - Optionally inspect `get_consumption(action=agent_usage)` and `environment_capacity` via Copilot Studio MCP, and summarize the complete team handoff model (makers & rapid AI workflows in MCP ↔ pro-dev Git PRs, CSV evals & `dev`/`test`/`prod` promotion in `msagent`).
```

## What to Expect & Approvals

- **Same-environment clone rule:** Cloning with the same `--mcs-clone-environment-id` and `--environment-id` binds your local workspace directly to the existing cloud agent — renaming the local copy does **not** fork a second agent. To experiment independently or promote to a Test/Staging environment, pass a distinct non-Production `--environment-id`.
- **Private snapshot before `msagent agent pull`:** `msagent agent pull` overwrites local authored files (including knowledge payloads without merge conflict markers!), so always commit to Git or take a backup before pulling.
- **Never bypass drift blindly with `--overwrite`:** When cloud and local both changed, inspect `git diff` and `manage_agents(action=get_definition, view="outline")` first so you consciously choose which changes to keep.

## Verify It Worked

- [ ] **Contoso Equipment Desk Agent** was located via Copilot Studio MCP and cloned locally into `workspaces/equipment-desk-msagent` with `msagent`.
- [ ] Local Git baseline commit captured the complete YAML/JSON agent definition with zero embedded credentials.
- [ ] A controlled draft edit made in **Copilot Studio MCP** was pulled cleanly into local Git via `msagent agent pull`, producing a clean, reviewable `git diff`!

## Troubleshooting

- **`msagent agent deploy` fails with a drift/sync error:** Expected safety guardrail! Commit local edits, run `msagent agent pull` to inspect cloud changes in `git diff`, reconcile, and re-deploy without blindly passing `--overwrite`.
- **Connector reference needs rebinding after cross-environment clone:** Run `msagent deployment connection list --deployment-name <slot>` followed by `msagent deployment connection update --deployment-name <slot>` to bind valid connections in the target environment.
- **Want to discard the local hybrid clone folder afterward:** Removing gitignored `workspaces/equipment-desk-msagent` removes only the local folder — your cloud **Contoso Equipment Desk Agent** remains untouched unless you explicitly run `msagent agent delete`.

## Next Step

- **Section 8 · Copilot Studio complete!** Explore **[Section 9 · Pro-Dev & Preview Deep Dives](../09-pro-dev-deep-dives/README.md)** (PCF, MCP Apps, Native Mobile, Process Intelligence) or wrap up with **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)**!
