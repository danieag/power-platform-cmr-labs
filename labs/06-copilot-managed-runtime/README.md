# Section 6 · Copilot Managed Runtime (Managed Apps)

Master **Microsoft Copilot Managed Runtime (GA)** and the **`copilot-managed-runtime` plugin** (`@microsoft/cmr-cli` / `ms` v1.1+, 25 skills) by building, previewing, shipping, sharing, cloning, and extending a full **Technician Shift Workbench** — connected live to your **Contoso Equipment & Service Hub** Dataverse tables across environments, plus optional Ignite Preview tracks for **Fabric Backend-as-a-Service**, **Work IQ / Copilot Studio / Power BI**, **GitHub Actions CI/CD**, and **`msagent` CLI**!

## Quick Facts

- **Plugin & CLI:** `copilot-managed-runtime` v2.1.18+ (25 skills) + global `@microsoft/cmr-cli` (`ms` v1.1.0+, Node.js `24.11.0+`, Git `2.27.0+` + GCM)
- **Time:** ~55 min core journey (`Labs 6.1–6.5`) + pick-any optional deep dives (`Labs 6.6–6.9`)
- **Hosting vs. Data Boundary:** Hosted as a Git-native Managed App (`ms.config.json`, outside Dataverse solutions) — yet connects directly to your `<YOUR_SOLUTION_NAME>` Dataverse tables in `<YOUR_ENV_ALIAS>` via `--dataverse-environment-id`!
- **Knowledge Guide:** Read **[Knowledge & Architecture Guide](KNOWLEDGE.md)** first for a clear mental model of environments, Git modes, Preview URLs, sharing, governance (MAC vs. PPAC), licensing, and `msagent`

## Managed Apps (`ms`) vs. Power Apps Code Apps (`pa`)

| Dimension | Power Apps Code Apps (Section 5) | Copilot Managed Runtime (Section 6) |
| --- | --- | --- |
| **CLI & Config** | Project-local `pa` CLI (`power.config.json`) | Global `ms` CLI (`ms.config.json`, `generated/`) |
| **Source Control & Preview** | Local build + `pa app push` | **Git-native (`native`, GHEC, or BYOB)** · Cloud branch & commit Preview URLs · 7-char short-SHA rollback |
| **Dataverse Solution** | **Yes** (`pa app push --solution-id <guid>`) | **No** — Git-native app; binds existing Dataverse tables across environments (`--dataverse-environment-id`) |
| **App-Owned Backend** | Uses Dataverse or external connectors | **Fabric BaaS (Ignite Preview)** + **Built-in App State (Experimental)** + 19 default connectors & 12 MCPs |
| **Admin & Sharing** | Power Platform Admin Center + app sharing | M365 Admin Center + PPAC · Named `play`/`edit`/`test` sharing + `ms app clone` + revocable org-wide JIT Share Links |

## Skills in This Plugin (`copilot-managed-runtime`)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `/create-app`, `/init-app`, `/dev` | Scaffolds a fresh Vite 8 + React 19 Managed App (`ms app create`), or onboards an existing web app without overwriting code (`ms app init`), and runs the live local App Player (`ms app dev`). | Going from idea to Entra-authenticated app in minutes, or bringing existing React/Vite/partner apps under IT governance. |
| `/list-connectors`, `/add-data-source`, `/add-dataverse`, `/add-office365-users`, `/add-office365`, `/add-teams`, `/add-sharepoint`, `/add-excel`, `/add-onedrive`, `/add-azuredevops` | Inspects org DLP/ACP policies upfront (`ms connector list` & `list-actions`), generates typed TypeScript services under `generated/`, and enforces least-privilege `allowedActions` on shared connections. | Binding live Dataverse tables across environments, rendering Entra org profiles, sending Outlook/Teams escalations, or connecting SharePoint/Excel/SQL. |
| `/play`, `/deploy` | Opens cloud-hosted branch or commit Preview URLs (`ms app play --mode preview`) without changing live, validates builds + Git push, deploys to live, and supports instant short-SHA rollbacks. | Safe feature-branch testing, side-by-side commit comparison, deliberate production releases, and one-command rollback. |
| `/share`, `/share-link`, `/list-apps` + `ms app clone` | Grants named `play` (run) or `edit` (Git collaboration) access, clones existing CMR apps (including Copilot Cowork & Studio apps), and creates/revokes org-wide JIT share links. | Rolling apps out to teammates, handing off maker prototypes to pro developers, and revoking access cleanly. |
| `/add-backend`, `/state` | Scaffolds Ignite Preview **Fabric Backend-as-a-Service** (`ms app add backend --provider fabric`, Rayfin 2.x) or Experimental **Built-in App State** (`ms project state`, `localGateway`). | Giving an app its own persistent relational database (with auto-shared permissions) or lightweight NoSQL collections. |
| `/add-workiq`, `/add-mcscopilot`, `/troubleshoot`, `/report-issue`, `/delete-app` | Connects Work IQ Copilot MCP (`McpSession`) and Copilot Studio agents (`ExecuteCopilotAsyncV2`), diagnoses CLI/CSP/Git issues evidence-first, and safely deletes test apps. | Building AI-augmented M365 workbenches, diagnosing runtime blocks, and keeping developer environments tidy. |

## Chapters

### Core CMR Journey *(Labs 6.1–6.5 — Recommended in Order)*

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [Guide](KNOWLEDGE.md) | **Knowledge & Architecture Guide** *(Read before 6.1!)* | ~5 min | Conceptual guide: environments, Git, Preview, sharing, MAC vs. PPAC, Fabric, `msagent` |
| [6.1](01-prereqs-auth-env-and-scaffold.md) | Prerequisites, Auth, Environment Choice & Local Scaffold | ~10 min | `/create-app`, `/dev`, `ms auth`, `ms feature list` |
| [6.2](02-cross-env-dataverse-and-connectors.md) | Cross-Environment Dataverse, M365 Connectors & Policy Preflight | ~12 min | `/list-connectors`, `/add-dataverse`, `/add-office365-users`, `/add-office365`, `/add-teams` |
| [6.3](03-git-preview-deploy-and-rollback.md) | Git Inner Loop: Branching, App Branding, Cloud Preview, Deploy & Rollback | ~12 min | `/play`, `/deploy`, `ms app set-setting`, secret scanning |
| [6.4](04-sharing-cloning-and-collaboration.md) | Sharing (`play` vs. `edit`), Cloning Existing Apps, Share Links & Ownership | ~12 min | `/share`, `/share-link`, `/list-apps`, `ms app clone`, `ms admin` |
| [6.5](05-init-existing-app-troubleshoot-and-cleanup.md) | Bring an Existing Web App (`/init-app`), Troubleshooting & Safe Cleanup | ~10 min | `/init-app`, `/troubleshoot`, `/report-issue`, `/delete-app` |

### Optional Deep Dives & Ignite Preview Tracks *(Labs 6.6–6.9 — Pick Any)*

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [6.6](06-optional-fabric-backend-and-app-state.md) | **Optional:** App-Owned Backends — Fabric BaaS (Ignite Preview) & App State | ~10–15 min | `/add-backend` (Rayfin 2.x), `/state` (`localGateway`) |
| [6.7](07-optional-ai-connectors-and-shared-policies.md) | **Optional:** AI & Connector Power Pack — Work IQ, Copilot Studio, Power BI ACP & Shared Connections | ~5–15 min | `/add-workiq`, `/add-mcscopilot`, `/add-data-source`, `/add-sharepoint`, `/add-excel` |
| [6.8](08-optional-github-and-cicd-actions.md) | **Optional:** Enterprise GitHub Integration & Multi-Environment CI/CD (GitHub Actions) | ~10 min | `ms git auth refresh`, `--repo <url>`, `--repo none`, `ms app pack`, GitHub Actions |
| [6.9](09-optional-msagent-cli-copilot-studio.md) | **Optional (Ignite Preview):** Code-First Copilot Studio Agents with `msagent` CLI | ~15 min | `Microsoft.Agents.Hosting.Cli` (`msagent`), `msagent-assistant` plugin |

---

Start with the **[CMR Knowledge & Architecture Guide](KNOWLEDGE.md)**, then jump into **[Lab 6.1 — Prerequisites, Auth, Environment Choice & Local Scaffold](01-prereqs-auth-env-and-scaffold.md)**!
