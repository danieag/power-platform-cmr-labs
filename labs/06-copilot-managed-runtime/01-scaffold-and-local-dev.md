# Lab 6.1 — Sign In, Scaffold & Run Local App Player

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~10 min | **Track:** Extended | **Mode:** Standalone or Linked
> **Plugins & Skills:** `copilot-managed-runtime` (`/create-app`, `/dev`)

## Goal

Verify Node.js `24.11.0+` and `@microsoft/cmr-cli` (`ms`), sign into your
Copilot Managed Runtime personal developer environment (`ms auth login`),
scaffold **Technician Shift Workbench** with `/create-app`, and see it running
live in the local App Player via `ms app dev`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Toolchain & auth check (`copilot-managed-runtime` `/create-app`):** Verifies Node `24.11.0+`, Git Credential Manager, `@microsoft/cmr-cli` (`ms`) freshness, and `ms auth status` / `ms auth login` to your personal CMR developer environment.
2. **Managed App scaffold (`ms app create`):** Initializes a Git-backed React/Vite app (`ms.config.json`) under `workspaces/technician-shift-workbench` implementing the full requested UI upfront.
3. **Local-dev-first launch (`/dev`):** Starts `ms app dev` and surfaces the live local App Player URL with hot reload (without deploying to cloud yet).

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 6.1` also works as a shortcut).

```text
Use the copilot-managed-runtime /create-app skill (using the ms CLI — do NOT substitute Power Apps Code Apps / pa) to scaffold a new Microsoft Managed App named "Technician Shift Workbench" inside workspaces/technician-shift-workbench.

Requirements:
1. Validate Node.js 24.11.0+, Git (with Credential Manager), and @microsoft/cmr-cli (ms) freshness; check ms auth status and guide ms auth login if not signed in.
2. Build a clean, responsive local-first shift workbench UI with:
   - A "Shift Checklist" view for morning safety & tool checks.
   - A "Field Equipment Snapshot" view (we will wire live Dataverse tables in Lab 6.3 and built-in state in Lab 6.2).
   - A "Shift Handoff Notes" card with priority tags.
3. Present the single consolidated plan for my approval before running ms app create, then finish by launching ms app dev (/dev) and giving me the local App Player URL (do not deploy to cloud yet).
```

## What to Expect & Approvals

- `/create-app` is local-dev-first: its default finish line is a **working functional app running on `ms app dev`** with the App Player URL, not a cloud deploy.
- Remember that `ms app create` initializes a native Git repository inside `workspaces/technician-shift-workbench` and links its remote to Copilot Managed Runtime.
- *(Note: if you ever want to bring an existing web app or cloned sample onto CMR instead of scaffolding fresh, that uses the `/init-app` skill with `ms app init`.)*

## Verify It Worked

- [ ] `ms auth status` shows your signed-in account and personal developer environment.
- [ ] `workspaces/technician-shift-workbench/ms.config.json` exists.
- [ ] `ms app dev` is running and opening the surfaced App Player URL renders **Technician Shift Workbench** cleanly with hot reload.

## Troubleshooting

- **Node.js version error (`< 24.11.0`):** Re-run `.\Setup.cmd -Plugins "copilot-managed-runtime" -Prerequisites FromPlugins` from `danieag/power-platform-cmr-setup` to upgrade Node to 24 LTS (`24.11.0+`).
- **Git Credential Manager popup stuck:** Sign in with the same Microsoft account used for `ms auth login` so Git push works cleanly in Lab 6.4.

## Next Step

- Continue to **[Lab 6.2 — Built-in App State & Local Gateway Testing](02-built-in-state-and-local-gateway.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
