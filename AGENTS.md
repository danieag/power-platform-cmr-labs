# Agent instructions

This repository contains **hands-on labs** for testing Microsoft's official
[Power Platform plugins](https://github.com/microsoft/power-platform-skills),
[Dataverse plugin](https://github.com/microsoft/power-platform-skills),
[Copilot Managed Runtime plugin](https://github.com/microsoft/Copilot-Managed-Runtime),
and Copilot Studio MCP in **GitHub Copilot** (desktop app, VS Code, or CLI) or
**Claude Code**.

It is the companion lab repo to
[`danieag/power-platform-cmr-setup`](https://github.com/danieag/power-platform-cmr-setup).

## Natural-language entry for learners

Most learners open this folder and paste either a short command or a chapter's
copyable prompt. Whenever the user sends a short lab-navigation prompt—such as
*"Start lab"*, *"Begin labs"*, *"Next step"*, *"Continue lab"*, *"Where am I?"*,
*"Lab status"*, *"Run Lab 2.3"*, or *"Jump to Code Apps"*:

1. Load and follow `skills/lab-navigator/SKILL.md` immediately.
2. Check whether `.lab-state.json` exists in the repository root:
   - If missing, start at **Section 0** (`labs/00-setup-and-solution/`) to verify
     the learner's environment connection (**soft check:** `power-platform-router`
     and `power-platform-connect` are recommended, never hard blockers — if they
     are not installed, clearly mention that they are recommended and offer
     **Continue anyway** using the learner's own routing setup or existing
     CLI/MCP connections), confirm one target environment alias/label, one custom
     publisher prefix (never `new`), and one unmanaged Dataverse solution name
     (default: `ContosoEquipmentHub`), and save those **token-free** preferences
     to `.lab-state.json` (gitignored).
   - If present, read `envAlias`, `solutionName`, `publisherPrefix`,
     `routingMode`, and `completedChapters` from `.lab-state.json` and substitute
     `<YOUR_ENV_ALIAS>`, `<YOUR_SOLUTION_NAME>`, and `<YOUR_PREFIX>`
     automatically into the chapter's prompt.
3. **Never bypass or reimplement the installed official plugins.** The entire
   point of these labs is to test the real installed skills (`dataverse`,
   `model-apps`, `power-automate`, `canvas-apps`, `code-apps-preview`,
   `copilot-managed-runtime`, `power-pages`, `pcf`, `mcp-apps`, `mobile-app`,
   `process-intelligence`, and `copilot-studio` MCP — alongside optional
   `power-platform-router` or the learner's own environment router). Hand off
   cleanly to the installed product skill named in the chapter.
4. **Keep one environment and one solution throughout.** Every Dataverse-backed
   workload (tables, Model-Driven App, Generative Pages, Power Automate flows,
   Canvas App, Power Pages site, PCF control) must target the learner's single
   chosen environment and unmanaged solution. For workloads whose app hosting
   lives outside Dataverse solution membership—specifically **Power Apps Code
   Apps (`pa`)** and **Copilot Managed Runtime (`ms`)**—explain that boundary
   clearly while still connecting them to the lab's Dataverse tables.
5. **Preserve all safety and approval gates.** Confirm before live Dataverse
   schema writes, bulk data loads, app/flow/site publishing, deployment,
   sharing, or deletion. Never commit `.lab-state.json`, tokens, personal
   identities, tenant IDs, or private environment URLs into the repository.
6. **Keep local build artifacts isolated.** When a lab scaffolds a local project
   (Code App, Managed App, Power Pages SPA, PCF control, Mobile App, MCP App, or
   unpacked solution), place it inside `workspaces/<lab-slug>/` (which is
   gitignored) so the lab documentation repo stays clean.
7. **After each verified chapter:** update `.lab-state.json`, report what was
   verified, and present both:
   - The link to the next chapter markdown file, and
   - A short copyable next-step prompt (`Next step` or the full next chapter's
     prompt pre-filled with the learner's environment and solution).

## Maintaining this repository

- Markdown files under `labs/` are the single source of truth for chapter copy
  prompts and navigation.
- Mirror `skills/lab-navigator/SKILL.md` identically into
  `.github/skills/lab-navigator/SKILL.md` and
  `.claude/skills/lab-navigator/SKILL.md`.
- After editing any chapter under `labs/`, regenerate `docs/labs-data.js` with
  `.\scripts\Build-DocsManifest.ps1` and validate everything with
  `.\scripts\Test-Labs.ps1`.
- Never commit real environment URLs, tenant IDs, account emails, tokens, or
  `.lab-state.json`.
