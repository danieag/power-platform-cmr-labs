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
Use the copilot-managed-runtime /create-app skill (global `ms` CLI >= 1.1.0 — do NOT substitute Power Apps Code Apps / `pa`) to scaffold a new Microsoft Managed App named "Technician Shift Workbench" inside workspaces/technician-shift-workbench:

1. Run one quick preflight (`node --version`, `git --version`, `ms --version`, `ms auth status`, `ms feature list`). Confirm my active Entra account matches <YOUR_ENV_ALIAS>'s tenant (use `ms auth switch --account <email>` if needed) and show `fabric` / `state` feature status.
2. Let `ms app create` use my default Personal Developer Environment (omit `--environment-id`, unless I explicitly supply a shared Managed Environment GUID when approving the plan) so we prove cross-environment Dataverse connectivity in Lab 6.2.
3. Keep the initial Lab 6.1 UI clean, responsive, and intentionally lean (dark/light theme toggle, no bloated mock tables):
   - Header bar with Shift Status pill (Day / Swing / Night), theme toggle, and a placeholder operator badge (wired to Office 365 Users in Lab 6.2).
   - "Shift Checklist" tab with interactive morning safety & equipment inspection toggles and priority handoff notes saved in `localStorage` (optional Fabric BaaS / App State persistence in Lab 6.6).
   - "Field Equipment Snapshot" tab as a clean placeholder card ready for live <YOUR_SOLUTION_NAME> Dataverse tables in Lab 6.2 (do not build throwaway mock equipment tables).
4. Set `copilotManagedRuntime({ devMode: 'direct' })` in `vite.config.ts` so connector-only local dev bypasses the `localGateway` preview-database bootstrap (Lab 6.6 re-enables `localGateway` if you add Fabric/App State).
5. Present one consolidated plan for my approval before running `ms app create`. After scaffolding, report `appId`, `environmentId`, and `repoType: "native"` from `ms.config.json`, verify `npm run build`, and start `ms app dev` (/dev) — giving me the clickable Local App Player URL (do NOT deploy to cloud yet).
```

## What to Expect & Approvals

- **Local-dev-first lifecycle:** `/create-app` builds the lean working UI and finishes on `ms app dev`, never silently deploying to production.
- **Why `devMode: 'direct'` in Labs 6.1–6.5:** `@microsoft/cmr-apps-vite-plugin` `1.0.3+` defaults to `devMode: 'localGateway'` (`?ms_localGatewayAppUrl=...`), which runs a Service Worker + preview-database handshake meant for Fabric/App State apps. Setting `devMode: 'direct'` avoids *"Development initialization failed. Database requests remain paused..."* on connector-only apps while keeping hot reload and live connectors fast.
- **Open the Local App Player URL** in your tenant's authenticated browser profile — **not** raw `http://localhost:5173/`.
- **Why Personal Dev Env is awesome here:** Even though your Personal Developer Environment starts **without Dataverse** (and is outside `<YOUR_SOLUTION_NAME>`), Lab 6.2 will bind live Dataverse tables from `<YOUR_ENV_ALIAS>` across environments! *(Want to host directly in a shared Managed Environment instead? Just supply its `EnvironmentId` GUID during plan approval — noting that non-admins need PPAC's **Allow app creation with CMR CLI** enabled on that environment.)*

## Verify It Worked

- [ ] `node --version` is `>=24.11.0`, `git --version` is `>=2.27.0`, and `ms --version` is `>=1.1.0`.
- [ ] `ms auth status` shows your intended lab Entra account.
- [ ] `workspaces/technician-shift-workbench/ms.config.json` exists with `appId`, `environmentId`, and `"repoType": "native"`.
- [ ] `vite.config.ts` uses `copilotManagedRuntime({ devMode: 'direct' })`, `npm run build` passed, and opening the Local App Player URL renders **Technician Shift Workbench** cleanly with hot reload.

## Troubleshooting

- **"Development initialization failed. Database requests remain paused because Preview data may have changed":** Ensure `vite.config.ts` passes `copilotManagedRuntime({ devMode: 'direct' })` and restart `ms app dev`. Only switch back to `devMode: 'localGateway'` in Lab 6.6 if you add Fabric BaaS or App State.
- **Node.js below `24.11.0`:** Upgrade Node 24 LTS (or re-run `.\Setup.cmd -Plugins "copilot-managed-runtime" -Prerequisites FromPlugins` from `danieag/power-platform-cmr-setup`).
- **First-run Git Credential Manager error (`GCM_INTERACTIVE=Never`) on a brand-new environment host:** Run `$env:GCM_INTERACTIVE='Always'; git fetch origin` once in an interactive terminal inside `workspaces/technician-shift-workbench` to cache Entra OAuth tokens for that environment hostname.
- **Unlicensed warning banner in Local App Player:** Running *any* CMR app (even locally via `ms app dev`) requires either a **Power Apps Premium** license or a **Copilot Credits spending policy selecting `Copilot Managed Runtime`** in Microsoft 365 Admin Center (`Copilot > Cost management`).

## Next Step

- Continue to **[Lab 6.2 — Cross-Environment Dataverse, M365 Connectors & Policy Preflight](02-cross-env-dataverse-and-connectors.md)** — connect your Personal-Env Managed App directly to your live **`<YOUR_SOLUTION_NAME>`** Dataverse tables in **`<YOUR_ENV_ALIAS>`**!
