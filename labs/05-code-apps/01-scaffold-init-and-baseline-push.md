# Lab 5.1 — Scaffold, Initialize & Baseline Push

> **Section:** 5 · Power Apps Code Apps | **Time:** ~10 min | **Track:** Core | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `code-apps-preview` (`/create-code-app`), `power-platform-router`

## Goal

Use `/create-code-app` to scaffold a clean React + Vite + TypeScript Power Apps
Code App under `workspaces/contoso-equipment-codeapp`, initialize it directly
against your saved environment ID (`pa app init`), and verify the build +
deployment pipeline with a baseline **`pa app push --solution-id <solution-guid>`**
so the Code App lands directly inside your single unmanaged solution
`<YOUR_SOLUTION_NAME>`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Prerequisite & template scaffold (`code-apps-preview` `/create-code-app`):** Verifies Node 22+ and Git, scaffolds the official React/Vite template via `npx degit microsoft/PowerAppsCodeApps/templates/vite`, and installs project-local `@microsoft/power-apps-cli@^1.3.0` (`pa`).
2. **Environment & Solution GUID lookup (`pa app init`):** Binds `power.config.json` directly to `<YOUR_ENV_ALIAS>`'s `EnvironmentId` (triggering one browser sign-in on first run) and looks up the Dataverse `solutionid` GUID for `<YOUR_SOLUTION_NAME>`.
3. **Solution-aware baseline push (`pa app push --solution-id <solution-guid>`):** Verifies the hosting pipeline end to end while adding **Contoso Equipment Portal** directly into `<YOUR_SOLUTION_NAME>` (instead of falling back to the Default solution), and records both `environmentId` and `solutionId` in `memory-bank.md`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 5.1` also works as a shortcut).

```text
Resolve the EnvironmentId, EnvironmentUrl, and the Dataverse solutionid (GUID) of unmanaged solution <YOUR_SOLUTION_NAME> in <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the code-apps-preview /create-code-app skill to scaffold and initialize a new Power Apps Code App named "Contoso Equipment Portal" in folder workspaces/contoso-equipment-codeapp.

For this first chapter:
1. Validate Node.js 22+ and Git, scaffold via npx degit microsoft/PowerAppsCodeApps/templates/vite, install npm dependencies plus project-local @microsoft/power-apps-cli@^1.3.0.
2. Run pa app init -n 'Contoso Equipment Portal' -e <EnvironmentId> using my confirmed EnvironmentId, and verify power.config.json contains the right environmentId.
3. Run the baseline npm run build and push directly into solution <YOUR_SOLUTION_NAME> using:
   pa app push --solution-id <solution-guid>
   (passing the exact Dataverse solutionid GUID for <YOUR_SOLUTION_NAME> so the Code App is added to <YOUR_SOLUTION_NAME> instead of the Default solution).
4. Initialize memory-bank.md in the project root recording the app name, environmentId, solutionName (<YOUR_SOLUTION_NAME>), and solutionId GUID so the remaining Code App skills (/add-dataverse, /add-office365, /add-workiq, /deploy) keep deploying into the same solution.
```

## What to Expect & Approvals

- `/create-code-app` presents a plan (`EnterPlanMode` / `ExitPlanMode`) before scaffolding.
- On the first `pa app init` run, a browser window opens for interactive Microsoft sign-in (use the account for `<YOUR_ENV_ALIAS>`).
- **Important `--solution-id` note:** `pa app push --solution-id <guid>` expects the Dataverse **Solution GUID (`solutionid`)**, not the unique name string — if omitted, the first push drops the Code App into your preferred / Default solution.
- **Why the hosted link shows the blank Vite template for now:** Lab 5.1 intentionally pushes only the baseline template to confirm hosting and solution membership. In **Labs 5.2–5.4**, you'll preview every UI and connector change immediately via **`npm run dev` → `Local Play:` URL** (live inside the Power Apps host with hot reload) without overwriting the hosted app until **Lab 5.5**.
- Note: `@microsoft/power-apps-cli` is installed as a **dev dependency** in the project (`npx --no-install pa ...`), not globally, and version `1.3.0+` enables inline connection discovery (`PA_INLINE_CONNECTIONS=yes`).

## Verify It Worked

- [ ] `workspaces/contoso-equipment-codeapp/power.config.json` exists and points to `<YOUR_ENV_ALIAS>`'s `environmentId`.
- [ ] `package.json` includes `@microsoft/power-apps-cli` (`^1.3.0`) in `devDependencies`.
- [ ] Baseline `npm run build` and `pa app push --solution-id <solution-guid>` succeeded and printed a live Power Apps play URL.
- [ ] **Contoso Equipment Portal** appears inside unmanaged solution `<YOUR_SOLUTION_NAME>` in Power Apps Maker Portal.
- [ ] `memory-bank.md` is initialized in `workspaces/contoso-equipment-codeapp/` with `solutionName` and `solutionId`.

## Troubleshooting

- **`pa app init` says environment not found:** Verify you signed into the browser popup with the exact tenant account matching `<YOUR_ENV_ALIAS>` and that Code Apps are enabled in that Power Platform environment.
- **`npx degit` network error:** Retry once; do not substitute `git clone` of unrelated templates because `/create-code-app` expects the official `microsoft/PowerAppsCodeApps/templates/vite` layout.

## Next Step

- Continue to **[Lab 5.2 — Connect Lab Dataverse Tables & Build CRUD UI](02-connect-dataverse-tables.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
