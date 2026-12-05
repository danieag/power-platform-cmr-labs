# Lab 6.1 — Prerequisites, Auth, Environment Choice & Local Scaffold

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~10 min | **Track:** Extended | **Mode:** Standalone or Linked
> **Plugins & Skills:** `copilot-managed-runtime` (`/create-app`, `/dev`), `ms` CLI (`auth`, `feature`)

## Goal

Verify your **CMR 1.1+ toolchain** (Node.js `24.11.0+`, Git `2.27.0+` + Git
Credential Manager, global `@microsoft/cmr-cli` `1.1.0+`), inspect active
accounts and preview feature flags (`fabric`, `state`), make an intentional
choice between your **Personal Developer Environment** (default) vs. a **shared
Managed Environment** (`--environment-id`), scaffold **Technician Shift
Workbench** (`templates/vite8`) with `/create-app`, inspect `ms.config.json`,
and launch the **Local App Player** via `ms app dev` — without deploying to the
cloud yet!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Toolchain & freshness check (`copilot-managed-runtime` `/create-app`):** Validates Node `24.11.0+`, Git `2.27.0+`, and global `ms --version` (`@microsoft/cmr-cli@latest`, never `npx ms`), checks `ms auth status`, and inspects `ms feature list` (`fabric` vs. `state`).
2. **Intentional environment choice:** Defaults to omitting `--environment-id` so CMR auto-provisions your isolated **Personal Developer Environment** (inheriting Microsoft's Day-0 Default Environment Group), while showing how to pass `--environment-id <guid>` if you explicitly want to target a shared Managed Environment.
3. **Local-first Vite 8 scaffold & App Player launch (`/create-app` + `/dev`):** Creates a native Git-backed React 19 + TypeScript 6 + Vite 8 app under `workspaces/technician-shift-workbench`, writes `ms.config.json` (with `repoType: "native"` and auto-pinned `@microsoft/cmr-cli`), builds cleanly, and opens the live local App Player (`https://play.managedapps.cloud.microsoft/...`).

## Copy Prompt

> **How to run:** Read the **[CMR Knowledge & Architecture Guide](KNOWLEDGE.md)** first if you haven't yet, then copy the prompt below into your AI agent (`Run Lab 6.1` also works as a shortcut).

```text
Use the copilot-managed-runtime /create-app skill (using the global ms CLI from @microsoft/cmr-cli — do NOT substitute Power Apps Code Apps / pa) to scaffold a new Microsoft Managed App named "Technician Shift Workbench" inside workspaces/technician-shift-workbench:

1. Validate prerequisites first: Node.js 24.11.0+, Git 2.27.0+ (with Git Credential Manager), and global @microsoft/cmr-cli (ms --version — ask before upgrading if older than @latest).
2. Run `ms auth status` and `ms feature list` so I can confirm the active Entra account (guiding `ms auth login` or `ms auth switch` if needed) and see whether preview/experimental features (`fabric`, `state`) are enabled in my CLI.
3. Let `ms app create` use my default Personal Developer Environment (omit `--environment-id`, unless I explicitly tell you to target a shared Managed Environment GUID when approving the plan) so we can prove cross-environment Dataverse connectivity in Lab 6.2!
4. Build a clean, responsive local-first shift workbench UI (dark/light readable, modern layout) with:
   - A header bar with shift status pill (Day / Swing / Night) and placeholder operator badge (wired to Office 365 Users in Lab 6.2).
   - A "Shift Checklist" tab with interactive morning safety & equipment inspection toggles and priority handoff notes (local state for now; optional Fabric BaaS / App State persistence in Lab 6.6).
   - A "Field Equipment Snapshot" tab ready to bind live Dataverse tables from <YOUR_SOLUTION_NAME> in Lab 6.2.
5. Present one consolidated plan for my approval before running `ms app create`. After scaffolding, inspect `ms.config.json` (reporting `appId`, `environmentId`, and `repoType: "native"`), verify `npm run build`, and start `ms app dev` (/dev) — giving me the clickable Local App Player URL (do NOT deploy to cloud yet).
```

## What to Expect & Approvals

- **Local-dev-first lifecycle:** `/create-app` builds the full working UI and finishes on `ms app dev`, never silently deploying to production.
- **Open the `play.managedapps.cloud.microsoft/...` Local App Player URL** in your tenant's authenticated browser profile — **not** raw `http://localhost:5173/`. The App Player URL proxies your local Vite dev server through CMR's Entra ID auth and connector gateway.
- **Why Personal Dev Env is awesome here:** Even though your Personal Developer Environment starts **without Dataverse** (and is outside `<YOUR_SOLUTION_NAME>`), Lab 6.2 will bind live Dataverse tables from `<YOUR_ENV_ALIAS>` across environments! *(Want to host directly in a shared Managed Environment instead? Just supply its `EnvironmentId` GUID during plan approval — noting that non-admins need PPAC's **Allow app creation with CMR CLI** enabled on that environment.)*

## Verify It Worked

- [ ] `node --version` is `>=24.11.0`, `git --version` is `>=2.27.0`, and `ms --version` is `>=1.1.0`.
- [ ] `ms auth status` shows your intended lab Entra account.
- [ ] `workspaces/technician-shift-workbench/ms.config.json` exists with `appId`, `environmentId`, and `"repoType": "native"`.
- [ ] `ms app dev` is running and opening the Local App Player URL renders **Technician Shift Workbench** cleanly with hot reload.

## Troubleshooting

- **Node.js below `24.11.0`:** Upgrade Node 24 LTS (or re-run `.\Setup.cmd -Plugins "copilot-managed-runtime" -Prerequisites FromPlugins` from `danieag/power-platform-cmr-setup`).
- **First-run Git Credential Manager error (`GCM_INTERACTIVE=Never`) on a brand-new environment host:** Run `$env:GCM_INTERACTIVE='Always'; git fetch origin` once in an interactive terminal inside `workspaces/technician-shift-workbench` to cache Entra OAuth tokens for that environment hostname.
- **Unlicensed warning banner in Local App Player:** Running *any* CMR app (even locally via `ms app dev`) requires either a **Power Apps Premium** license or a **Copilot Credits spending policy selecting `Copilot Managed Runtime`** in Microsoft 365 Admin Center (`Copilot > Cost management`).

## Next Step

- Continue to **[Lab 6.2 — Cross-Environment Dataverse, M365 Connectors & Policy Preflight](02-cross-env-dataverse-and-connectors.md)** — connect your Personal-Env Managed App directly to your live **`<YOUR_SOLUTION_NAME>`** Dataverse tables in **`<YOUR_ENV_ALIAS>`**!
