# Section 6 · Copilot Managed Runtime (Managed Apps)

Build a companion **Technician Shift Workbench** Microsoft Managed App using
the **`copilot-managed-runtime` plugin** and **`@microsoft/cmr-cli` (`ms`)** —
exploring how Managed Apps differ from Power Apps Code Apps while connecting to
the exact same lab Dataverse tables.

## Managed Apps (`ms`) vs. Power Apps Code Apps (`pa`)

| Dimension | Power Apps Code Apps (Section 5) | Copilot Managed Runtime (Section 6) |
| --- | --- | --- |
| CLI & Config | `@microsoft/power-apps-cli` (`pa`), `power.config.json` | `@microsoft/cmr-cli` (`ms`), `ms.config.json` |
| Auth & Hosting | Power Platform environment via `pa app init` / `pa app push` | Personal developer environment via `ms auth login` / `ms app deploy` |
| Local Dev Loop | `npm run dev` / `pa app push` | `ms app dev` + App Player (and `localGateway` for built-in state) |
| Built-in App State | Uses Dataverse / external connectors | Optional built-in NoSQL `/state` + file attachments |
| Dataverse Solution | **Yes** — push into a solution via `pa app push --solution-id <guid>` | **No** — app hosted outside Dataverse solutions; connects to existing tables via `/add-dataverse` |

## Required Plugin & Prerequisites

- `copilot-managed-runtime` *(from `microsoft/Copilot-Managed-Runtime` — requires Git with Credential Manager, **Node.js 24.11.0+**, and `@microsoft/cmr-cli` (`ms`))*
- **Standalone capable:** works completely standalone with `/state` and M365 connectors even if you skipped Section 1!

## Skills You'll Test in This Section

| Installed Skill | What It Does Behind the Scenes |
| --- | --- |
| `/create-app`, `/dev` | Validates Node `24.11.0+`, Git Credential Manager, and `@microsoft/cmr-cli` (`ms`), scaffolds a React/Vite Managed App (`ms app create`), and launches live local dev (`ms app dev` + App Player). |
| `/state` | Checks `ms feature status --name state --json` while signed in, defines typed NoSQL collections via `ms project state`, generates TypeScript clients, and enables `copilotManagedRuntime({ devMode: 'localGateway' })`. |
| `/list-connectors`, `/add-dataverse`, `/add-office365-users` | Inspects org DLP allow/block status, binds existing Dataverse tables (`shared_commondataserviceforapps`, table mode — never creates tables), and adds Office 365 Users action bindings. |
| `/deploy`, `/play`, `/share`, `/share-link`, `/list-apps` | Syncs Git (`add`/`commit`/`push`), ships to cloud via `ms app deploy`, opens live URL (`ms app play`), inspects inventory, and manages JIT tenant share links (`create`, `list`, `revoke`). |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [6.1](01-scaffold-and-local-dev.md) | Sign In, Scaffold & Run Local App Player | ~10 min | `/create-app`, `/dev` |
| [6.2](02-built-in-state-and-local-gateway.md) | Built-in App State & Local Gateway Testing | ~10 min | `/state`, `/dev` |
| [6.3](03-connect-dataverse-and-m365.md) | Connector Policy Check, Dataverse & M365 Users | ~10 min | `/list-connectors`, `/add-dataverse`, `/add-office365-users` |
| [6.4](04-deploy-play-and-share.md) | Git Sync, Cloud Deploy, Play & Share Links | ~10 min | `/deploy`, `/play`, `/share`, `/share-link`, `/list-apps` |

---

Open **[Lab 6.1 — Sign In, Scaffold & Run Local App Player](01-scaffold-and-local-dev.md)** to read the full step breakdown and copy its prompt into your agent.
