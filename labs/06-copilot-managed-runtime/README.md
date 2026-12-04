# Section 6 · Copilot Managed Runtime (Managed Apps)

Build a local-first **Technician Shift Workbench** Microsoft Managed App using the **`copilot-managed-runtime` plugin** (`ms` CLI) — complete with built-in app state, organization connector checks, live Dataverse data, and instant share links.

## Quick Facts

- **Plugin:** `copilot-managed-runtime` *(`@microsoft/cmr-cli` / `ms` — requires Node.js 24.11+)*
- **Time:** ~40 min
- **Hosting Boundary:** Hosted in your personal developer environment (outside Dataverse solutions), while still connecting live to your lab Dataverse tables
- **Standalone:** Yes — works completely standalone with built-in app state even if you skipped Section 1

## Managed Apps (`ms`) vs. Power Apps Code Apps (`pa`)

| Dimension | Power Apps Code Apps (Section 5) | Copilot Managed Runtime (Section 6) |
| --- | --- | --- |
| CLI & Hosting | `pa` CLI inside a Power Platform environment | `ms` CLI in your personal developer environment |
| Built-in App State | Uses Dataverse or external connectors | Includes optional built-in NoSQL `/state` + file storage |
| Dataverse Solution | **Yes** (`pa app push --solution-id <guid>`) | **No** — standalone app hosting; binds existing Dataverse tables |
| Sharing | Power Platform app sharing | One-command JIT tenant share links (`ms app share-link`) |

## Skills in This Plugin (`copilot-managed-runtime`)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `/create-app`, `/dev` | Scaffolds a Managed App and runs the local App Player with instant live reload. | Going from idea to running React app with Microsoft auth in minutes. |
| `/state` | Sets up built-in NoSQL app storage and local gateway testing with zero external database setup. | Saving shift checklists, personal notes, drafts, or lightweight app data right inside the app. |
| `/list-connectors`, `/add-dataverse`, `/add-office365-users` | Checks which connectors your org's DLP policy allows, then wires existing Dataverse tables and M365 user profiles. | Connecting your Managed App to existing corporate Dataverse records and M365 identities. |
| `/deploy`, `/play`, `/share`, `/share-link` | Syncs Git, deploys to the cloud, opens the live app, and creates or revokes shareable links for teammates. | Publishing internal tools and sharing them across your team in seconds. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [6.1](01-scaffold-and-local-dev.md) | Sign In, Scaffold & Run Local App Player | ~10 min | `/create-app`, `/dev` |
| [6.2](02-built-in-state-and-local-gateway.md) | Built-in App State & Local Gateway Testing | ~10 min | `/state`, `/dev` |
| [6.3](03-connect-dataverse-and-m365.md) | Connector Policy Check, Dataverse & M365 Users | ~10 min | `/list-connectors`, `/add-dataverse`, `/add-office365-users` |
| [6.4](04-deploy-play-and-share.md) | Git Sync, Cloud Deploy, Play & Share Links | ~10 min | `/deploy`, `/play`, `/share`, `/share-link`, `/list-apps` |

---

Open **[Lab 6.1 — Sign In, Scaffold & Run Local App Player](01-scaffold-and-local-dev.md)** to begin.
