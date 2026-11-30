# Lab 5.1 — Scaffold, Initialize & Baseline Push

> **Section:** 5 · Power Apps Code Apps | **Time:** ~10 min | **Track:** Core | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `code-apps-preview` (`/create-code-app`), `power-platform-router`

## Goal

Use `/create-code-app` to scaffold a clean React + Vite + TypeScript Power Apps
Code App under `workspaces/contoso-equipment-codeapp`, initialize it directly
against your saved environment ID from `power-platform-router` (`pa app init`),
and verify the build + deployment pipeline with a baseline `pa app push`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Prerequisite & template scaffold (`code-apps-preview` `/create-code-app`):** Verifies Node 22+ and Git, scaffolds the official React/Vite template via `npx degit microsoft/PowerAppsCodeApps/templates/vite`, and installs project-local `@microsoft/power-apps-cli@^1.3.0` (`pa`).
2. **Environment initialization (`pa app init`):** Binds `power.config.json` directly to `<YOUR_ENV_ALIAS>`'s `EnvironmentId` (triggering one browser sign-in on first run).
3. **Baseline build & push (`pa app push`):** Verifies the hosting pipeline end to end before wiring connectors and records project metadata in `memory-bank.md`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 5.1` also works as a shortcut).

```text
Resolve the EnvironmentId and EnvironmentUrl for <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/custom environment setup), then use the code-apps-preview /create-code-app skill to scaffold and initialize a new Power Apps Code App named "Contoso Equipment Portal" in folder workspaces/contoso-equipment-codeapp.

For this first chapter:
1. Validate Node.js 22+ and Git, scaffold via npx degit microsoft/PowerAppsCodeApps/templates/vite, install npm dependencies plus project-local @microsoft/power-apps-cli@^1.3.0.
2. Run pa app init -n 'Contoso Equipment Portal' -e <EnvironmentId> using my confirmed saved EnvironmentId, and verify power.config.json contains the right environmentId.
3. Run the baseline npm run build and pa app push so we verify the hosting pipeline works cleanly before wiring data sources in Labs 5.2-5.4.
4. Initialize memory-bank.md in the project root so the remaining Code App skills (/add-dataverse, /add-office365, /add-workiq, /deploy) share project context seamlessly.
```

## What to Expect & Approvals

- `/create-code-app` presents a plan (`EnterPlanMode` / `ExitPlanMode`) before scaffolding.
- On the first `pa app init` run, a browser window opens for interactive Microsoft sign-in (use the account for `<YOUR_ENV_ALIAS>`).
- Note: `@microsoft/power-apps-cli` is installed as a **dev dependency** in the project (`npx --no-install pa ...`), not globally, and version `1.3.0+` enables inline connection discovery (`PA_INLINE_CONNECTIONS=yes`).

## Verify It Worked

- [ ] `workspaces/contoso-equipment-codeapp/power.config.json` exists and points to `<YOUR_ENV_ALIAS>`'s `environmentId`.
- [ ] `package.json` includes `@microsoft/power-apps-cli` (`^1.3.0`) in `devDependencies`.
- [ ] Baseline `npm run build` and `pa app push` succeeded and printed a live Power Apps play URL.
- [ ] `memory-bank.md` is initialized in `workspaces/contoso-equipment-codeapp/`.

## Troubleshooting

- **`pa app init` says environment not found:** Verify you signed into the browser popup with the exact tenant account matching `<YOUR_ENV_ALIAS>` and that Code Apps are enabled in that Power Platform environment.
- **`npx degit` network error:** Retry once; do not substitute `git clone` of unrelated templates because `/create-code-app` expects the official `microsoft/PowerAppsCodeApps/templates/vite` layout.

## Next Step

- Continue to **[Lab 5.2 — Connect Lab Dataverse Tables & Build CRUD UI](02-connect-dataverse-tables.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
