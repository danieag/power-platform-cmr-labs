# Copilot Managed Runtime (CMR) — Knowledge & Architecture Guide

Before running Lab 6.1, spend five minutes reading this field guide. It explains **how Copilot Managed Runtime works under the hood** — environments, Git, Cloud Preview vs. Live Deploy, cross-environment Dataverse connectivity, sharing (`play` vs. `edit` vs. Share Links), Fabric Backend-as-a-Service, MAC vs. PPAC governance, Copilot Credits, and the Ignite Preview **`msagent`** CLI — so every command you run in Labs 6.1–6.9 makes immediate architectural sense.

## 1. Why Copilot Managed Runtime? (Use Cases & Build Paths)

**Copilot Managed Runtime (CMR)** is Microsoft's **generally available (GA)**, Microsoft-operated hosting and governance platform for internal Microsoft 365 line-of-business web apps (React / TypeScript SPAs). Microsoft handles hosting, scaling, Entra ID authentication, Conditional Access, Content Security Policy (CSP), connector DLP/ACP, Purview auditing, and centralized M365 Admin Center inventory — so teams focus on code and business value.

### Eight Real-World Enterprise Use Cases

1. **Zero-Ops Internal Micro-Apps:** Shift handoff boards, field check-in workbenches, event floor trackers, or intake tools shipped with Entra SSO and zero Azure infrastructure to patch.
2. **Business Maker → Pro-Dev Handoff:** A teammate drafts an app in **Copilot Cowork**, **Copilot Code**, or **Copilot Studio**, grants you `--access edit`, and you run `ms app clone --app <guid>` to refine it in VS Code / GitHub Copilot while colleagues keep using the live app.
3. **Cross-Environment Dataverse Frontends:** Host your CMR app in a Dataverse-free Personal Developer Environment (or lightweight team environment) while connecting its Dataverse connector (`--dataverse-environment-id`) directly to live tables in `<YOUR_SOLUTION_NAME>` inside `<YOUR_ENV_ALIAS>`.
4. **App-Owned Business Records via Fabric BaaS (Preview):** Add a managed relational database (`ms app add backend --provider fabric`, Rayfin 2.x) when an app needs its own persistent tables — with **automatic data permission sharing** whenever you share the app.
5. **Governed Read-Only / Scoped Access via Shared Connections:** Expose a SQL database or shared service account through CMR's **connection proxy** with least-privilege `allowedActions` (for example `["get"]` only) enforced by the platform — end users never need their own DB credentials.
6. **AI-Augmented M365 Workbenches:** Combine Entra org charts (`Office 365 Users`), Outlook/Teams actions, **Work IQ Copilot Search** (`shared_a365copilotchatmcp`), and standard-harness **Copilot Studio agents** (`microsoftcopilotstudio`).
7. **Bringing Existing Web or Partner Apps Under IT Governance (`/init-app`):** Register an existing Vite/React SPA, official sample, or partner-built app (**Lovable**, **Manus**) onto CMR (`ms app init`) without rewriting your source code.
8. **Code-First Copilot Studio Agents (`msagent` Preview):** Version-control Copilot Studio agent definitions and workflows in Git, run CSV & AI-generated evaluations, and promote across `dev` → `test` → `prod` deployments.

### Four First-Party Build Paths + Partners (Same Runtime Artifact)

| Build Path | Status | Audience | Where Created | Build Licensing |
| --- | --- | --- | --- | --- |
| **Copilot Cowork** | **GA** *(with Cowork access)* | Business users describing an app in chat | Personal Managed Env | M365 Copilot + user spending policy (**Copilot Cowork**) |
| **Copilot Studio → Apps** | **Preview** | Makers wanting visual plan / preview / publish | Personal Managed Env | Copilot Credits via environment billing |
| **Copilot Code** | **Frontier Preview** | Business users & devs with AI coding agent | Personal Managed Env | M365 Copilot + user spending policy (**Copilot Code**) |
| **CMR CLI (`ms`) + SDK + Coding Agent Plugin** | **GA** | Pro devs (GitHub Copilot, Claude Code, VS Code) | Personal env by default, **or any Managed Env via `--environment-id`** | **No license required** to create, build, or deploy |
| **Lovable / Manus / Partners** | **GA / Partner** | Teams using 3rd-party AI builders | Auto-provisioned or admin-designated Managed Env | Partner plan + CMR runtime billing |

> **Golden Routing Rule:** Never mix up **CMR Apps** (`ms`, `ms.config.json`, `generated/`) with **Power Apps Code Apps** (`pa`, `power.config.json`, `src/generated/` — Section 5). They have separate CLIs, hosting, and admin surfaces.

## 2. How the Architecture Works (Layers & Ownership)

```text
Your Coding Agent (GitHub Copilot / Claude Code)
 └── Plugin: copilot-managed-runtime (v2.1.18+ · 25 skills · NO bundled CLI/MCP)
       │ invokes global CLI
       ▼
 Global CLI: @microsoft/cmr-cli (`ms` v1.1.0+ · Node 24.11+ · Git 2.27+ + GCM)
       │ scaffolds & manages
       ▼
 Your App Repository (Vite 8 + React 19 + TypeScript 6)
  ├── ms.config.json                  ← CLI/SDK-owned metadata (only edit allowedActions / iconPath)
  ├── generated/                      ← Strongly typed connector models & services (never hand-edit)
  ├── @microsoft/cmr-apps             ← Runtime SDK (./app, ./auth, ./data, ./rayfin, ./telemetry)
  └── @microsoft/cmr-apps-vite-plugin ← copilotManagedRuntime() bridges local Vite ↔ App Player
       │ every runtime request flows through
       ▼
 Copilot Managed Runtime Host (play.managedapps.cloud.microsoft)
  • Entra ID SSO + Conditional Access + Content Security Policy (15 directives)
  • Runtime Gateway → Connectors (DLP/ACP), MCP Servers, Fabric BaaS, App State
```

- **Install `@microsoft/cmr-cli` globally** (`npm install -g @microsoft/cmr-cli@latest`). Never run `npx ms` (that resolves to an unrelated npm time-parsing package!). Keep the devDependency pin that `ms app create`/`init` writes to `package.json` for cloud builds.
- **Never hand-edit `generated/` or `ms.config.json`** (except `allowedActions` on shared connections and optional `iconPath` for a custom portal icon). Use `ms app add/refresh/remove data-source` and `ms app set-setting`.

## 3. Which Environment Should You Deploy To? (And How Promotion Works)

### Personal Developer Environment (Default) vs. Shared Team Managed Environment

| Aspect | **Personal Developer Environment** *(default — omit `--environment-id`)* | **Shared Team Managed Environment** *(`--environment-id <guid>`)* |
| --- | --- | --- |
| **Provisioning** | Auto-created on first `ms app create` / `init` (Managed Environment, **no Dataverse initially**) | Existing Managed Environment created by IT |
| **Governance Group** | Automatically placed in the **Default Environment Group** (19 curated connectors, 12 MCPs, strict CSP) | Governed by **that environment's own Environment Group / ACP / classic DLP** in PPAC |
| **Who Can Create via CLI** | Makers with CLI creation enabled (or Environment Admins) | Requires PPAC toggle **Allow app creation with CMR CLI** (Off by default; **Environment Admins bypass automatically!**) |
| **Inactivity Cleanup** | **Never deleted for inactivity** while Dataverse-free *(standard 60-day cleanup starts only if Dataverse is added later)* | Standard Managed Environment lifecycle |
| **Owner Departure Risk** | Tied to original maker until admin runs `ms admin add/remove owner` | Shared team ownership from Day 1 |

> **Important CLI Gotchas:**
> 1. Targeting the tenant Default environment requires the literal `Default-<tenantId>` prefix (a bare tenant GUID fails).
> 2. **Git Credential Manager (GCM) caches Entra OAuth tokens per environment hostname** (`<env>.environment.api.powerplatform.com`). First push to a new environment host inside a non-interactive shell may need one interactive `$env:GCM_INTERACTIVE='Always'; git fetch origin`.

### Moving & Promoting Apps Across Dev → Test → Prod

There is **no in-place "move app to another environment" command** today, and `ms app deploy` always deploys to the single `environmentId` stored in `ms.config.json`. Real enterprise teams use one of **three promotion patterns**:

| Pattern | How It Works | Best For |
| --- | --- | --- |
| **1. Shared Team Env + Git Branches & Preview URLs** | Host directly in a shared Managed Environment; build features on branches, validate via cloud Preview URLs, merge to `main`, and deploy. | Most internal team apps (stable `appId` & live URL, zero CI plumbing). |
| **2. Re-Host via `ms app init --environment-id <target>`** | Copy source (excluding `ms.config.json` & `.git`), run `ms app init --environment-id <target> --repo native`, re-bind connectors (`allowedActions`), push, and deploy. | Promoting a personal prototype into a shared team/test environment *(creates a new `appId`, new live URL, and new native repo)*. |
| **3. Multi-Env CI/CD (`--repo none` + GitHub Actions)** | Create one app per stage (`dev`, `test`, `prod`) with `--repo none`, build once in GitHub Actions (`install-ms-cli`, `ms-app-pack`, `ms-app-deploy`), and deploy via Entra Service Principal. | Strict Dev / Test / Prod enterprise SDLC *(requires PPAC toggle **External artifacts in managed apps**; loses cloud Preview URLs)*. |

## 4. The Git-Native Inner Loop: Local Dev, Preview, Deploy, Rollback & Secret Scanning

```text
  [1] Local Dev                [2] Git Source Control          [3] Cloud Preview (On-Demand)
  ms app dev                   git switch -c feat/...          ms app play --mode preview
  • Vite 8 hot reload          git add / commit / push         • Builds pushed branch or commit
  • Runs in App Player host    • Native secret scanning!       • .../branch/<name> or /commit/<sha>
  • Live connectors work       • NEVER triggers build/deploy   • Live production stays untouched!
                                                                          │
  [5] Rollback / Monitor  ◄───────────────────────────────   [4] Explicit Deploy to Live
  ms app deploy --commit <7-char-sha>                          ms app deploy (deploys local HEAD)
  • Instant revert to any past commit                          • Blocks dirty tree / unpushed commits
  • MAC Monitor + OTLP Export + Purview Audit (519)            • Stable URL: .../apps/<appId>
```

### Three Immutable Repository Modes (`repoType` — fixed for app lifetime)

| Mode | CLI Flag | Source of Truth | Preview URLs | Key Rules & Limitations |
| --- | --- | --- | --- | --- |
| **Platform-Managed Git (`native`)** | *(default)* or `--repo native` | Platform-hosted Git repo | **Yes** | Zero setup; enforces pre-push **Secret Scanning**; supports `ms app clone`, `ms admin owner`, and **Fabric BaaS sharing**. No PR UI. |
| **Bring Your Own GitHub (`github`)** | `--repo https://github.com/org/repo` | Empty repo in **GitHub Enterprise Cloud (GHEC)** org with Microsoft Managed Apps GitHub App installed | **Yes** | Full GitHub PRs & branch rulesets; auth via `ms git auth refresh`. Personal GitHub not supported; use `git clone` (not `ms app clone`); **Fabric BaaS sharing currently blocked (GitHub #45)**. |
| **Bring Your Own Build (`none`)** | `--repo none` | Any Git host + external CI/CD | **No** | Deploy via `ms app pack` + `ms app deploy --artifact <zip>` or GitHub Actions. Requires **External artifacts** enabled in PPAC. |

### Native Git Secret Scanning & False-Positive Exceptions

Every `git push` to a `native` repo scans changed files and rejects credentials (`SecretsScan: <type> (<patternId>) in <file>:<line>`).
- **Real secret:** Rotate it immediately **and** rewrite Git history (`git commit --amend` / `git rebase`) — deleting it in a later commit leaves it in history.
- **False positive (test fixture):** Commit `.grs/secrets-allowlist.json` (`{ "version": 1, "allowlist": [{ "patternId": "...", "path": "exact/path.ts", "reason": "..." }] }`). Invalid JSON blocks **all** pushes to that branch until fixed.

## 5. Cross-Environment Dataverse, Connectors, Shared Connections & CSP

### Hosting Location ≠ Data Location (Cross-Environment Dataverse)

Even when your CMR app lives in a **Dataverse-free Personal Developer Environment**, its Dataverse connector (`shared_commondataserviceforapps`) can point straight at **`<YOUR_SOLUTION_NAME>`'s tables in `<YOUR_ENV_ALIAS>`**:

```bash
# Fixed existing table in another Dataverse environment (run once per table; no --dataset):
ms app add data-source --connector shared_commondataserviceforapps --as table --dataverse-environment-id <env-guid> --table <YOUR_PREFIX>_equipmentasset

# Action mode (also useful for dynamic org selection via *WithOrganization or working around Issue #20):
ms app add data-source --connector shared_commondataserviceforapps --as action --dataverse-environment-id <env-guid> --table <YOUR_PREFIX>_equipmentasset
```

- Always use **`shared_commondataserviceforapps`** (never legacy `shared_commondataservice` or ambiguous `dataverse`).
- Run `ms app refresh data-source` whenever table columns change, or `ms app remove data-source --name <name>` to unbind cleanly.

### Connector Governance, Shared Connections & CSP

- **Design-time policy visibility:** `ms connector list` (and `--only-allowed`) + `ms connector list-actions --connector <id>` surface org DLP/ACP blocks *before* you write UI code; blocked operations are stripped from `generated/`.
- **Default Environment Group baseline:** Curates **19 Microsoft Entra-only connectors** (SharePoint, OneDrive, Word, OneNote, Teams, Outlook, O365 Groups/Users, Planner, To Do, Bookings, Forms, Excel, Dataverse, Power BI, Azure Data Explorer, Viva Engage, Azure DevOps) + **12 first-party MCP servers** (Work IQ suite, Power Apps MCP, Fabric MCP, Microsoft Learn MCP).
- **Blocked escape-hatch actions by default:** Open-ended *"Send an HTTP request"* actions, Excel *"Run script"*, Dataverse *"Perform an unbound/bound action"*, and **Power BI DAX query actions (`ExecuteDatasetQuery`, `ExecuteDatasetQueriesJson`)** in the default CMR ACP *(allowed in environments with broader ACP/DLP)*.
- **Shared Connections & `allowedActions`:** When a connector uses a shareable auth type (e.g., SQL Server Auth), the CLI records `sharedConnectionId` in `ms.config.json`. CMR routes calls through a **connection proxy** that blocks everything not explicitly declared in `allowedActions` (`["get","post","patch","delete"]` for tables; exact case-sensitive Action IDs for action connectors). Deploy fails if `allowedActions` is missing.
- **Content Security Policy (CSP — 15 default directives, enforced):**
  - `connect-src 'self'` blocks raw browser `fetch()` to external domains (all connector traffic flows through the CMR host gateway).
  - `img-src 'self' data:` supports Office 365 user photos returned as base64 `data:` URIs.
  - `frame-ancestors 'self' https://*.powerapps.com` prevents unauthorized iframe embedding until an admin adds host origins (e.g., SharePoint).

## 6. App-Owned Persistence: Dataverse vs. Fabric BaaS (Preview) vs. App State

| Persistence Option | Skill / Command | Status | Data Permission Behavior | Best For |
| --- | --- | --- | --- | --- |
| **Cross-Env Dataverse** | `/add-dataverse` (`shared_commondataserviceforapps`) | **GA** | Per-user Entra ID + Dataverse Security Roles | Existing enterprise tables & solutions (`<YOUR_SOLUTION_NAME>`) |
| **Fabric BaaS (Rayfin 2.x)** | `/add-backend` → `ms app add backend --provider fabric` | **Preview** | **Sharing the app auto-shares the Fabric DB with the same users!** | App-owned relational database (`rayfin/data/*.ts`, `@microsoft/cmr-apps/rayfin`) without Azure/Dataverse setup |
| **Built-in App State** | `/state` → `ms project state ...` | **Experimental** | Host-authenticated NoSQL (`/.ms/state/...`) + 10 MiB attachments | Lightweight app state (requires `devMode: 'localGateway'` & enabled `state` feature flag) |
| **M365 / SQL Connectors** | `/add-sharepoint`, `/add-excel`, `/add-data-source` | **GA** | Per-user OAuth OR **Shared Connection + `allowedActions`** | Existing SharePoint lists, Excel workbooks, or SQL tables |

> **Two Critical Fabric BaaS Rules (Preview):**
> 1. Even though `ms feature status --name fabric` defaults to enabled in CLI v1.1+, the target environment must have **Allow Backend as a Service (Fabric) for Copilot Managed Runtime** enabled by an admin AND a Power BI Pro / PPU / Fabric Free license + Copilot Credits.
> 2. **Use `native` Git with Fabric BaaS:** Sharing currently fails on apps combining an external GitHub repo (`--repo <url>`) with Fabric BaaS (*GitHub Issue #45*).

## 7. Sharing, Collaboration & Connecting to Existing Apps

### Access Levels & Revocable Links

| Method | Command | Grants | Crucial Detail |
| --- | --- | --- | --- |
| **Named Play** | `ms app share alice@contoso.com` | Run the live app (`play` default) | Accepts emails, Entra groups, or Service Principal **object IDs** |
| **Named Edit** | `ms app share bob@contoso.com --access edit` | Contribute, preview, deploy + **native Git clone/push** | Independent of `play` (`unshare --access edit` keeps `play`). For GitHub repos, grant GitHub repo write access separately! |
| **Named Test** | `ms app share qa@contoso.com --access test` | Test operator access | Supported in `ms` CLI v1.0.1 / v1.1.0 |
| **Org Share Link** | `ms app share link create \| list \| revoke --link-id <id>` | JIT `Microsoft App Reader` (`play`) for tenant members | **Revoking strips role assignments from every prior redeemer** before deleting the link |
| **Owner Handover** | `ms admin add owner` / `remove owner --app <guid>` | Native Git repository ownership (Global/PP Admin) | Cannot remove last owner; MAC `All apps` Owner column currently stays on original creator |

> **App Sharing ≠ Data Sharing:** Except for Fabric BaaS, sharing an app grants access to the **app UI**, not the underlying data sources (Dataverse/SharePoint/Outlook still check each user's Entra permissions on consent). Also note: **Guest (B2B) users cannot currently open CMR apps** even when the guest toggle is On.

### Two Ways to Connect to an Existing App

1. **Collaborate on an existing CMR app (teammate, Cowork, or Copilot Studio app):** Owner runs `ms app share <email> --access edit` → you run `ms app list --permission edit` → `ms app clone --app <app-id> [dir]` → `npm install` → `ms app dev` → branch, commit, push, preview, deploy! *(For GitHub-backed apps, use `git clone <url>` instead of `ms app clone`.)*
2. **Onboard an existing non-CMR web app (`/init-app`):** From the existing Vite/React app's root, run `ms app init --display-name "<name>"` (preserving any existing `origin` under another remote name if rebinding to `--repo native`), wire `@microsoft/cmr-apps-vite-plugin`, build, and launch `ms app dev`.

## 8. Governance (MAC vs. PPAC Reality), Auditing & Licensing

### Why Your Non-Routed Environment Group Isn't Shown in MAC (Important Admin Catch!)

- **Microsoft 365 Admin Center (`Apps > Settings > Environment groups`) mirrors PPAC's `Tenant settings > Environment routing` panel** — so MAC only displays Environment Groups that have an **Environment Routing rule** pointing to them (such as the auto-created **Default** group routed to `Everyone`).
- **Default group rules do NOT apply globally to environments outside that group!** If you deploy a CMR app via CLI (`--environment-id`) into a shared Managed Environment inside a separate PPAC Environment Group (e.g., `Group 1`) that has no routing rule, **that environment is governed by its own group's rules + PPAC classic DLP**, *not* the Default Environment Group!

| Setting / Governance Surface | **MAC** (`Apps > Settings > Environment groups`) | **PPAC** (`Manage > Environment groups` / `Copilot > Settings > Managed apps`) |
| --- | --- | --- |
| **Connectors & MCP Servers (ACP)** | Routed groups | **All** Environment Groups (*ACP* + *ACP only*) + classic DLP (`Manage > Data policies`) |
| **Content Security Policy (CSP)** | Routed groups | **All** Environment Groups (*Content security policy* rule) |
| **CMR Sharing & Fabric BaaS** | Primary UI (routed groups) | Check tenant's PPAC group rules blade; PPAC's documented sharing rules cover Canvas/Agents/Flows |
| **CLI App Creation & External Artifacts** | Not shown in MAC | **PPAC** (`Copilot > Settings > Managed apps` or Group Rules) |
| **Inventory, Monitoring, Alerts & Copilot Credits** | **Primary** (`Apps > All apps`, `Apps > Monitor`, `Copilot > Cost management`) | `Manage > Inventory` (Item type = `Copilot Managed Runtime`) maps App → Environment |

### Mixed ACP + Classic DLP Evaluation (On Existing Environment Groups)

| Group has ACP? | **ACP only** toggle | Effective Connector Policy |
| --- | --- | --- |
| No | Off | Classic DLP policies govern *(or unrestricted if none — MAC UI may misleadingly show "no connectors allowed" when no ACP exists)* |
| No | On | Classic DLP ignored; unrestricted |
| Yes | Off | **Both ACP and classic DLP enforced — most restrictive wins** |
| Yes | On | Only ACP enforced; classic DLP ignored |

### Auditing, Telemetry & Copilot Credits

- **Microsoft Purview Audit:** Workload **`Copilot`**, Record Type **`CopilotManagedRuntime` (`519`)**, **11 documented operations** (`Created...`, `Deployed...`, `Launched...`, `Edited...Permission`, `Created/Deleted...ShareLink`, `AdminSetQuarantineState...`). Raw `git push` events are not audited in Purview (use GHEC `--repo` if Git push audit trails are required).
- **Monitoring:** MAC `Apps > Monitor` (5 metrics, 28-day retention, alert rules) + **Monitor Metrics Export API (Preview)** returning OTLP JSON + optional Application Insights via `setConfig({ logger: { logMetric } })` (requires CSP `connect-src` exception).
- **Licensing & Copilot Credits:**
  - **Build with `ms` CLI:** **No license required.**
  - **Run ANY CMR app (including local `ms app dev`):** Requires **Power Apps Premium** (takes precedence — zero credits consumed up to daily PP request limits) **OR** a **Copilot Credits spending policy selecting `Copilot Managed Runtime`** (**0.1 Copilot Credits per API call**, where each static asset at launch + each connector/Dataverse call counts as 1 call; Work IQ billed separately).
  - **Does NOT cover runtime:** M365 E3/E5 or Dynamics 365 Power Apps seeded rights, M365 Copilot license alone, or app sharing.

## 9. Agents on CMR: Calling Agents, `msagent` CLI (Preview) & Code Agents

1. **Calling Agents from inside a CMR Web App (Optional Lab 6.7):**
   - **Copilot Studio (`/add-mcscopilot`):** Uses `ExecuteCopilot` / `ExecuteCopilotAsyncV2` for **standard-harness** agents *(note: Agentic Runtime / new Copilot harness `ExecuteCopilotAsyncV2OnAgenticRuntime` is internal-only and not generated by the CLI — GitHub #16)*.
   - **Work IQ Copilot MCP (`/add-workiq`):** Stateful JSON-RPC via the plugin's `McpSession` wrapper *(billed separately from standard runtime calls)*.
2. **Code-First Copilot Studio Agents with `msagent` CLI (Ignite Preview — Optional Lab 6.9):**
   - Separate **.NET 10 global tool** (`Microsoft.Agents.Hosting.Cli` → `msagent`, `github.com/microsoft/AgentHosting.Cli`) + optional **`msagent-assistant`** plugin (9 skills + Copilot Studio Chat Canvas).
   - Complements Section 8's MCP-first cloud authoring by adding **local Git-backed YAML/JSON definitions**, **named `dev`/`test`/`prod` deployments** (`msagent deployment create`), **CSV & AI-generated draft evaluations** (`msagent agent eval run --watch`), and **terminal / local Playground live testing** (`msagent test ask` / `playground`).
3. **Code Agents on CMR (Early-Access Preview):** Custom agents written directly in code with your choice of model/orchestrator/harness, hosted on CMR with Entra ID, channels, and monitoring (`aka.ms/cmrcodeagents-signup`).
