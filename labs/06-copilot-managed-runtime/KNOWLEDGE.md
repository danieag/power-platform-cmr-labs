# CMR Apps — Knowledge & Architecture Guide

Spend 3 minutes scanning the key takeaways below before starting Lab 6.1 — or click **See details** on any card whenever you want the full CLI flags, tables, and admin rules.

## 1. Why CMR Apps? (Use Cases & Build Paths)

**Copilot Managed Runtime (CMR)** is Microsoft's **generally available (GA)** hosting and governance platform for internal Microsoft 365 web apps. Microsoft operates hosting, Entra ID sign-in, Content Security Policy (CSP), connector DLP/ACP, Purview auditing, and M365 Admin Center inventory — so you focus purely on your app.

> [!TIP] One Runtime, Many Creation Paths
> Whether a business user prompts an app in **Copilot Cowork**, a maker refines one in **Copilot Studio**, or a pro developer builds with the **`ms` CLI**, every path creates the **exact same Git-backed CMR App** running at `managedapps.cloud.microsoft`.

> [!IMPORTANT] CMR Apps vs. Power Apps Code Apps
> Never mix **CMR Apps** (`ms` CLI, `ms.config.json`, `generated/`) with **Power Apps Code Apps** (`pa` CLI, `power.config.json`, `src/generated/` — Section 5). They are separate products with distinct CLIs, hosting, and governance surfaces.

<details>
<summary>See more: 8 Real-World Enterprise Use Cases</summary>

1. **Zero-Ops Internal Micro-Apps:** Shift handoff boards, field workbenches, or event trackers shipped with Entra SSO and zero Azure infrastructure.
2. **Maker → Pro-Dev Handoff (Lab 6.10):** A teammate drafts an app in **Copilot Studio → Create apps**, **Copilot Cowork**, or **Copilot Code**, grants you `--access edit`, and you run `ms app clone --app <guid>` to polish, branch-preview, and redeploy it from VS Code / GitHub Copilot.
3. **Cross-Environment Dataverse Frontends:** Host your CMR App in a Dataverse-free Personal Developer Environment while binding live tables from `<YOUR_SOLUTION_NAME>` in `<YOUR_ENV_ALIAS>` (`--dataverse-environment-id`).
4. **App-Owned Records via Fabric Database (Preview):** Add a managed relational database (`ms app add backend --provider fabric`) where sharing the app **automatically shares database access**.
5. **Scoped Shared Connections:** Expose a shared SQL database via CMR's connection proxy with least-privilege `allowedActions` (e.g., `["get"]` only) — end users never need their own DB accounts.
6. **AI-Augmented M365 Workbenches:** Combine Entra org profiles (`Office 365 Users`), Outlook/Teams actions, **Work IQ Copilot Search**, and **Copilot Studio agents**.
7. **Onboard Existing Web or Partner Apps (`/init-app`):** Bring an existing React/Vite SPA, sample app, or **Lovable / Manus** app onto CMR without rewriting your code.
8. **Code-First Copilot Studio Agents (`msagent` Preview):** Manage Copilot Studio agent definitions and workflows in Git with automated CSV evals and `dev`/`test`/`prod` deployments.

</details>

<details>
<summary>See more: All 4 First-Party Build Paths + Partners</summary>

| Build Path | Status | Audience | Where Created | Build Licensing |
| --- | --- | --- | --- | --- |
| **Copilot Cowork** | **GA** *(with Cowork access)* | Business users describing an app in chat | Personal Managed Env | M365 Copilot + user spending policy (**Copilot Cowork**) |
| **Copilot Studio → Apps** | **Preview** | Makers wanting visual plan / preview / publish | Personal Managed Env | Copilot Credits via environment billing |
| **Copilot Code** | **Frontier Preview** | Business users & devs with AI coding agent | Personal Managed Env | M365 Copilot + user spending policy (**Copilot Code**) |
| **CMR CLI (`ms`) + SDK + Plugin** | **GA** | Pro devs (GitHub Copilot, Claude Code, VS Code) | Personal env by default, **or any Managed Env via `--environment-id`** | **No license required** to create, build, or deploy |
| **Lovable / Manus / Partners** | **GA / Partner** | Teams using 3rd-party AI builders | Auto-provisioned or admin-designated Managed Env | Partner plan + CMR runtime billing |

</details>

## 2. How It Fits Together (Architecture & Files)

Your coding agent calls the global **`ms` CLI** (`@microsoft/cmr-cli` v1.1+), which manages a standard **React 19 + Vite 8 + TypeScript** repo. At runtime, every browser call flows safely through the CMR Host.

> [!IMPORTANT] Two Files the CLI Owns
> Avoid hand-editing **`generated/`** or **`ms.config.json`** — use `ms app add/refresh/remove data-source` and `ms app set-setting` instead. The only manual edits you'll ever make to `ms.config.json` are `allowedActions` (for shared connections) and optional `iconPath` (custom portal icon).

> [!WARNING] Never Run `npx ms`
> Install `@microsoft/cmr-cli` **globally** (`npm install -g @microsoft/cmr-cli@latest`). Running `npx ms` downloads an unrelated npm time-parsing library! Keep the devDependency pin that `ms app create`/`init` writes to `package.json` for cloud builds.

## 3. Choosing Your Environment (And Moving Between Environments)

When you run `ms app create` with no environment flag, CMR automatically places the app in your **Personal Developer Environment** (a Managed Environment with **no Dataverse initially**). With the CLI, you can also target a **shared team Managed Environment** using `--environment-id <guid>`.

> [!TIP] Default Rule of Thumb for This Lab
> Let **Lab 6.1** use your default **Personal Developer Environment** (zero extra setup) — then in **Lab 6.2**, bind your existing **`<YOUR_SOLUTION_NAME>`** Dataverse tables from **`<YOUR_ENV_ALIAS>`** across environments!

> [!WARNING] No In-Place "Move App" Command Today
> `ms app deploy` always deploys to the single `environmentId` in `ms.config.json`. To promote across Dev → Test → Prod, teams either use **branches & Preview URLs in one shared Managed Env**, re-host via **`ms app init --environment-id <target>`**, or automate multi-env builds via **`--repo none` + GitHub Actions**.

<details>
<summary>See more: Personal Dev Env vs. Shared Managed Env & Promotion Patterns</summary>

| Aspect | **Personal Developer Env** *(default)* | **Shared Team Managed Env** *(`--environment-id <guid>`)* |
| --- | --- | --- |
| **Governance Group** | Auto-placed in **Default Environment Group** (19 curated connectors, 12 MCPs, strict CSP) | Governed by **that environment's own PPAC group / ACP / classic DLP** |
| **CLI Creation Gate** | Enabled for routed makers / Environment Admins | Requires PPAC **Allow app creation with CMR CLI** *(Environment Admins bypass automatically!)* |
| **Inactivity Cleanup** | **Never deleted** while Dataverse-free *(60-day cleanup starts only if Dataverse is added)* | Standard Managed Environment lifecycle |
| **Owner Leaves Org** | Admin runs `ms admin add/remove owner` handover | Team-owned from Day 1 |

### Three Real Enterprise Promotion Patterns

| Pattern | How It Works | Trade-Off |
| --- | --- | --- |
| **1. Shared Team Env + Branches** | Host in a shared Managed Env; validate feature branches via cloud Preview URLs before deploying `main`. | Stable `appId` & live URL; single runtime environment. |
| **2. Re-Host (`ms app init`)** | Copy source (excluding `ms.config.json` & `.git`), run `ms app init --environment-id <target> --repo native`, re-bind connectors, deploy. | New `appId`, new live URL, new native repo; shares/data don't copy. |
| **3. CI/CD (`--repo none` + GitHub Actions)** | One app per stage (`dev`/`test`/`prod`), build once, deploy via Entra Service Principal (`install-ms-cli`, `ms-app-pack`, `ms-app-deploy`). | Requires PPAC **External artifacts** enabled; no cloud Preview URLs. |

*Two CLI tips:* Targeting the tenant Default environment requires the literal `Default-<tenantId>` prefix. Also, **Git Credential Manager caches OAuth tokens per environment hostname** — first push to a brand-new environment host in a non-interactive shell may need one interactive `$env:GCM_INTERACTIVE='Always'; git fetch origin`.

</details>

## 4. The Git-Native Inner Loop: Preview, Deploy & Rollback

CMR works with **real Git** instead of hiding source control. Every commit you push is previewable in the cloud, while live production changes **only** when you explicitly deploy.

> [!IMPORTANT] Pushing Never Touches Production
> `git push` updates source control (and triggers native **Secret Scanning**) — it **never** builds or updates the live app. Open any branch or commit safely via `ms app play --mode preview`, promote with `ms app deploy`, and roll back anytime with `ms app deploy --commit <7-char-sha>`.

<details>
<summary>See more: The 3 Immutable Repository Modes (`native` vs. `github` vs. `none`)</summary>

Choose your repository mode at `ms app create` / `ms app init` — **it cannot be changed later** without creating a new app:

| Mode | Flag | Source of Truth | Preview URLs | Key Notes |
| --- | --- | --- | --- | --- |
| **Platform-Managed Git (`native`)** | *(default)* | Platform-provisioned Git repo | **Yes** | Zero setup; enforces pre-push **Secret Scanning**; supports `ms app clone`, `ms admin owner`, and **Fabric database sharing**. No PR UI. |
| **Bring Your Own GitHub (`github`)** | `--repo <url>` | Empty **GitHub Enterprise Cloud (GHEC)** org repo with Microsoft Managed Apps GitHub App installed | **Yes** | Full PRs & branch rulesets (`ms git auth refresh`). No personal GitHub; use `git clone` (not `ms app clone`); **Fabric sharing currently blocked (Issue #45)**. |
| **Bring Your Own Build (`none`)** | `--repo none` | Any Git host + CI/CD pipeline | **No** | Deploy via `ms app pack` + `ms app deploy --artifact <zip>`. Requires PPAC **External artifacts** toggle. |

</details>

<details>
<summary>See more: Native Git Secret Scanning & False-Positive Exceptions</summary>

Every `git push` to a `native` repo scans changed files and blocks leaked credentials (`SecretsScan: <type> (<patternId>) in <file>:<line>`).

- **Real secret:** Rotate it immediately **and** rewrite Git history (`git commit --amend` / `git rebase`) — deleting it in a later commit does not remove it from history.
- **False positive (e.g., unit test fixture):** Commit `.grs/secrets-allowlist.json` (`version: 1`, `allowlist: [{ patternId, path, reason }]`). Invalid JSON blocks **all** pushes to that branch until fixed.

</details>

## 5. Cross-Environment Dataverse, Connectors & CSP

**Hosting location ≠ data location.** Even when your CMR App runs in a Dataverse-free Personal Developer Environment, its Dataverse connector (`shared_commondataserviceforapps`) can target **`<YOUR_SOLUTION_NAME>`'s tables in `<YOUR_ENV_ALIAS>`** directly!

> [!TIP] Always Use `shared_commondataserviceforapps`
> Pass `--dataverse-environment-id <env-guid>` and run one command per table (no `--dataset`). Never substitute legacy `shared_commondataservice` or ambiguous `dataverse`.

```bash
ms app add data-source --connector shared_commondataserviceforapps --as table --dataverse-environment-id <env-guid> --table <YOUR_PREFIX>_equipmentasset
```

> [!WARNING] Default CSP Blocks Raw `fetch()`
> CMR enforces a strict 15-directive **Content Security Policy** (`connect-src 'self'`). All data calls flow through generated connector services — never call external APIs with raw `fetch()` unless an admin adds that origin to CSP. Office 365 user photos work cleanly as base64 `data:` URIs (`img-src 'self' data:`).

<details>
<summary>See more: Default 19 Connectors, Blocked Actions & Shared Connection `allowedActions`</summary>

- **Design-time policy check:** Run `ms connector list` and `ms connector list-actions --connector <id>` to inspect org DLP/ACP before coding; blocked actions are automatically omitted from `generated/`.
- **Default Environment Group baseline:** Curates **19 Microsoft Entra-only connectors** (SharePoint, OneDrive, Word, OneNote, Teams, Outlook, O365 Groups/Users, Planner, To Do, Bookings, Forms, Excel, Dataverse, Power BI, Azure Data Explorer, Viva Engage, Azure DevOps) + **12 first-party MCP servers** (Work IQ suite, Power Apps MCP, Fabric MCP, Microsoft Learn MCP).
- **Blocked escape-hatch actions by default:** *"Send an HTTP request"* actions, Excel *"Run script"*, Dataverse unbound/bound actions, and **Power BI DAX (`ExecuteDatasetQuery`, `ExecuteDatasetQueriesJson`)** in the default CMR ACP *(allowed in environments with broader ACP/DLP)*.
- **Shared Connections (`sharedConnectionId`):** Routed through CMR's **connection proxy**, which blocks everything not explicitly declared in `allowedActions` (`["get","post","patch","delete"]` for tables; exact case-sensitive Action IDs for action connectors). Deploy fails if `allowedActions` is missing.
- **Keep codegen synced:** Run `ms app refresh data-source` when columns change, or `ms app remove data-source --name <name>` to unbind.

</details>

## 6. App-Owned Persistence: Dataverse vs. Fabric Database (Preview) vs. App State

Pick the right data layer based on who owns the records:

| Data Need | Best Choice | Permission Behavior |
| --- | --- | --- |
| Existing corporate/solution tables | **Cross-Env Dataverse** (`/add-dataverse`) | Per-user Entra ID + Dataverse Security Role |
| New app-owned relational tables | **Fabric Database (Preview)** (`/add-backend`) | **Sharing the app auto-shares the Fabric DB!** |
| Lightweight NoSQL + attachments | **Built-in App State (Experimental)** (`/state`) | Built-in host store (`localGateway` locally) |
| Existing lists / workbooks / SQL | **Connectors** (`/add-sharepoint`, `/add-excel`, SQL) | Per-user OAuth OR Shared Connection + `allowedActions` |

> [!WARNING] Two Fabric Database (Preview) Requirements
> 1. Even when CLI `fabric` is enabled, your environment's admin must turn on **Allow Backend as a Service (Fabric)** + users need Power BI Pro / PPU / Fabric Free + Copilot Credits.
> 2. **Use `native` Git with Fabric:** Sharing currently fails on GitHub-backed (`--repo <url>`) Fabric apps (*GitHub Issue #45*).

## 7. Sharing (`play` vs. `edit`), Cloning Existing Apps & Links

Every CMR App starts **private to its owner** until shared. You can grant named **`play`** access, named **`edit`** access (which also unlocks Git clone/push), or generate a revocable org-wide **Share Link**.

> [!IMPORTANT] App Sharing ≠ Data Sharing
> Except for **Fabric Database**, sharing an app grants access to the **UI only** — connectors like Dataverse, SharePoint, and Outlook still enforce each user's own Entra permissions (and show a first-launch consent dialog). Also note: **Guest (B2B) users cannot currently open CMR Apps** even if the guest toggle is On.

> [!TIP] Two Ways to Connect to an Existing App
> - **Already a CMR App** (teammate, Copilot Cowork, or Copilot Studio app): Get `--access edit` → `ms app list --permission edit` → **`ms app clone --app <guid>`** → `npm install` → `ms app dev`.
> - **Non-CMR React/Vite web app** (no `ms.config.json`): Run **`/init-app`** (`ms app init`) from the app root — registers it without overwriting your code!

<details>
<summary>See more: Sharing Commands, Revoking Links & Ownership Transfer</summary>

| Action | Command | Key Detail |
| --- | --- | --- |
| **Named Play** | `ms app share alice@contoso.com` | Run only (default). Accepts emails, groups, or Service Principal **object IDs**. |
| **Named Edit** | `ms app share bob@contoso.com --access edit` | Contribute + native Git access. Independent of `play` (`unshare --access edit` keeps `play`). For GitHub repos, grant GitHub access separately! |
| **Named Test** | `ms app share qa@contoso.com --access test` | Test operator access (active in `ms` CLI v1.0.1 / v1.1.0). |
| **Org Share Link** | `ms app share link create \| list \| revoke --link-id <id>` | JIT `Microsoft App Reader` (`play`). **Revoking strips role assignments from every prior redeemer** before deleting the link. |
| **Owner Handover** | `ms admin add owner` / `remove owner --app <guid>` | Platform-managed Git only (Global/PP Admin). Cannot remove last owner; MAC `All apps` Owner column currently keeps showing original creator. |

*macOS tip:* If `ms app clone` hits a libcurl TLS 1.3 error on macOS, prefix it with `GIT_SSL_VERSION= ms app clone --app <guid>`.

</details>

## 8. Governance (MAC vs. PPAC Reality), Auditing & Copilot Credits

CMR governance spans **Microsoft 365 Admin Center (MAC)** and **Power Platform Admin Center (PPAC)** — and understanding one key scoping rule avoids almost all admin confusion:

> [!WARNING] Why Non-Routed Environment Groups Don't Appear in MAC
> **MAC (`Apps > Settings > Environment groups`) only lists Environment Groups attached to an Environment Routing rule** (such as the **Default** group routed to `Everyone`). Default group rules do **not** apply globally! If you deploy via CLI (`--environment-id`) into a shared environment inside a non-routed PPAC Environment Group (e.g., `Group 1`), **that group's PPAC rules + classic DLP govern it — not the Default group**.

> [!IMPORTANT] Runtime Licensing & Copilot Credits
> - **Building with `ms` CLI:** Free (no license required).
> - **Running ANY CMR App (even `ms app dev`):** Requires **Power Apps Premium** (used first — zero credits consumed) **OR** a **Copilot Credits spending policy selecting `Copilot Managed Runtime`** (**0.1 credits/API call**, including static assets at launch).
> - **Does NOT cover runtime:** M365 E3/E5 or D365 Power Apps seeded rights, M365 Copilot alone, or app sharing.

<details>
<summary>See more: MAC vs. PPAC Admin Matrix, Mixed ACP/DLP Rules & Purview Audit</summary>

### Where Each Governance Control Lives

| Control | **MAC** (`Apps > Settings > Environment groups`) | **PPAC** (`Manage > Environment groups` / `Copilot > Settings > Managed apps`) |
| --- | --- | --- |
| **Connectors & MCPs (ACP)** | Routed groups | **All** Environment Groups (*ACP* + *ACP only*) + classic DLP (`Manage > Data policies`) |
| **Content Security Policy (CSP)** | Routed groups | **All** Environment Groups (*Content security policy* rule) |
| **CMR Sharing & Fabric BaaS** | Primary UI (routed groups) | Check tenant's PPAC group rules blade |
| **CLI Creation & External Artifacts** | Not shown in MAC | **PPAC** (`Copilot > Settings > Managed apps` or Group Rules) |
| **Inventory, Monitoring & Credits** | **Primary** (`Apps > All apps`, `Apps > Monitor`, `Copilot > Cost management`) | `Manage > Inventory` (Item type = `Copilot Managed Runtime`) maps App → Environment |

### Mixed ACP + Classic DLP Evaluation (Existing Environment Groups)

| Group has ACP? | **ACP only** | Effective Connector Policy |
| --- | --- | --- |
| No | Off | Classic DLP governs *(or unrestricted if none — MAC UI may misleadingly show "no connectors allowed" when no ACP exists)* |
| No | On | Classic DLP ignored; unrestricted |
| Yes | Off | **Both ACP and classic DLP enforced — most restrictive wins** |
| Yes | On | Only ACP enforced; classic DLP ignored |

### Auditing & Telemetry

- **Microsoft Purview Audit:** Workload **`Copilot`**, Record Type **`CopilotManagedRuntime` (`519`)**, **11 documented operations** (`Created`, `Deployed`, `Launched`, `EditedPermission`, `Created/DeletedShareLink`, `AdminSetQuarantineState`, etc.). Raw `git push` events are not audited in Purview (use GHEC `--repo` if needed).
- **Monitoring:** MAC `Apps > Monitor` (5 metrics, 28-day retention, alert rules) + **Monitor Metrics Export API (Preview)** (OTLP JSON) + optional Application Insights (`setConfig({ logger: { logMetric } })` + CSP `connect-src`).

</details>

## 9. Agents on CMR: Calling Agents, `msagent` CLI (Preview) & Code Agents

CMR connects to Microsoft's agent ecosystem in **three ways** — calling agents from your web app (Lab 6.7), building Git-backed Copilot Studio agents locally with **`msagent`** (Lab 6.9), and hosting custom **Code Agents** (Early Access):

> [!TIP] `msagent` (Lab 6.9) vs. Copilot Studio MCP (Section 8)
> - **Section 8 (MCP-first):** Fastest cloud-native authoring with zero local files.
> - **Lab 6.9 (`msagent` CLI, Preview):** Code-first Git YAML/JSON diffs, PR reviews, CSV & AI-generated evaluations, and named `dev` → `test` → `prod` deployments!

<details>
<summary>See more: Calling Agents (`/add-mcscopilot`, `/add-workiq`), `msagent` CLI & Code Agents</summary>

- **Calling Copilot Studio (`/add-mcscopilot`):** **Standard-harness** agents work out of the box via `ExecuteCopilotAsyncV2`. **Modern / GitHub Copilot harness** agents (like Section 8's MCP-authored agent) cannot use `ExecuteCopilotAsyncV2OnAgenticRuntime` yet because it is internal-only (`microsoft/Copilot-Managed-Runtime#16`) — use the agent's **`Web app` channel `<iframe>` + admin CSP `frame-src`**, its **`MCP`/`A2A` client channel (Preview)** wrapped as a Power Platform Custom Connector/MCP server (zero CSP changes, full Entra user passthrough), or a **standard-harness facade agent** until the agentic operation is public.
- **Calling Work IQ (`/add-workiq`):** Stateful JSON-RPC via the plugin's `McpSession` wrapper *(billed separately from standard `0.1`-credit CMR calls)*.
- **`msagent` CLI (`Microsoft.Agents.Hosting.Cli`, .NET 10 tool):** Pairs with the optional `msagent-assistant` plugin (`microsoft/AgentHosting.Cli` — 9 skills + GitHub Copilot App's inline **Copilot Studio Chat Canvas**). Remember: cloud deployments, `msagent agent eval run`, and `msagent test ask` / `playground` invoke real cloud services and consume Copilot Credits.
- **Code Agents on CMR (Early-Access Preview):** Author custom agents directly in code with your chosen model/orchestrator/harness, hosted on CMR with Entra ID, channels, and monitoring (`aka.ms/cmrcodeagents-signup`).

</details>
