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
*"Start lab"*, *"Open lab guide"*, *"Begin labs"*, *"Next step"*, *"Continue
lab"*, *"Where am I?"*, *"Lab status"*, *"Reset lab"*, *"Run Lab 2.3"*, or
*"Jump to Code Apps"*:

1. Load and follow `skills/lab-navigator/SKILL.md` immediately.
2. Check whether `~/.copilot/power-platform-cmr-labs-state.json` exists
   (Windows: `%USERPROFILE%\.copilot\power-platform-cmr-labs-state.json`) —
   this is the single authoritative local state file shared across sessions and
   worktrees (never mirror or create a separate `.lab-state.json` in the repo).
3. **Immediately open the interactive guide in the Copilot side pane on Turn 1**
   *(before asking any preflight questions)* whenever the `open_canvas` tool
   (`canvasId: "browser"`) is available:
   - Call `open_canvas` with `canvasId: "browser"`,
     `instanceId: "labs-guide-portal"`, and `input.url`:
     - **First-time learner (no saved state yet, `"Start lab"` / `"Open lab guide"`):**
       `https://danieag.github.io/power-platform-cmr-labs/?view=welcome`
     - **Resuming saved state (`"Start lab"` / `"Continue lab"` / `"Lab status"`):**
       `https://danieag.github.io/power-platform-cmr-labs/?lab=<currentChapter>&env=<envAlias>&sol=<solutionName>&prefix=<publisherPrefix>&done=<completedIdsOrRanges>`
     - **Explicit chapter jump (`"Run Lab X.Y"`):** target `?lab=X.Y` with any
       saved `env`/`sol`/`prefix`/`done` params.
   - This GitHub Pages portal is **100% public and unauthenticated**, so opening
     it in Copilot's embedded `browser` canvas is always safe (still never use
     the embedded `browser` canvas for authenticated Microsoft / Power Platform
     logins or live apps). In hosts without `open_canvas` (VS Code, CLI, Claude
     Code), print the clickable URL instead.
4. Proceed with the requested command:
   - If the user says **"Reset lab"**, ALWAYS ask for explicit confirmation
     first (*"Progress from labs will be removed."*), then delete
     `~/.copilot/power-platform-cmr-labs-state.json` (plus any legacy
     `.lab-state.json` if present, without touching cloud Power Platform
     resources) and refresh `labs-guide-portal` with `?view=welcome&reset=1`.
   - If no saved state exists yet, start at **Section 0** (`labs/00-setup-and-solution/`) with a
     **lightweight, non-blocking** preflight:
     - `power-platform-router` and `power-platform-connect` are recommended,
       never hard blockers — always offer **Continue anyway**.
     - If no saved router or PAC profile exists yet, ask for the learner's
       sign-in email and offer **`pac auth create --deviceCode`** (showing the
       device-login URL and code directly in your prompt), then run
       **`pac env list`** and show **all available environments with their Type
       next to them** (e.g., `Demo (Trial)`, `Dev (Developer)`, `Lab (Sandbox)`,
       `Default (Default)`). Allow Developer, Sandbox, Trial / Subscription-based
       Trial, and Default environments freely — **block only `Production`
       environments** as a safety guardrail.
     - Do not force up-front login to every CLI/MCP in Lab 0.1; let individual
       later chapters sign into Azure CLI, Dataverse CLI/MCP, `pa`, `ms`, or
       specific MCPs just in time when needed.
     - Keep **Lab 0.1** focused strictly on selecting and saving the target
       environment (`envAlias`, `environmentUrl`, `environmentId`, `routingMode`)
       in `~/.copilot/power-platform-cmr-labs-state.json`.
     - In **Lab 0.2**, query the selected environment **first** for existing
       custom publishers (with prefixes) and existing unmanaged solutions, then
       present **clickable choices** (`Create new solution: ContosoEquipmentHub`,
       existing unmanaged solutions, existing publishers, or `Create new
       publisher: Contoso Lab (prefix: clab_)` / custom on the spot) — never
       use a bare text field with `"Default: ContosoEquipmentHub"` placeholder
       text that tricks learners into typing `Default`.
   - If saved state exists, read `envAlias`, `environmentUrl`, `environmentId`,
     `solutionName`, `publisherPrefix`, `routingMode`, and `completedChapters`
     from `~/.copilot/power-platform-cmr-labs-state.json` and substitute
     `<YOUR_ENV_ALIAS>`, `<YOUR_SOLUTION_NAME>`, and `<YOUR_PREFIX>`
     automatically into the chapter's prompt.
5. **Never bypass or reimplement the installed official plugins.** The entire
   point of these labs is to test the real installed skills (`dataverse`,
   `model-apps`, `power-automate`, `canvas-apps`, `code-apps-preview`,
   `copilot-managed-runtime`, `power-pages`, `pcf`, `mcp-apps`, `mobile-app`,
   `process-intelligence`, and `copilot-studio` MCP — alongside optional
   `power-platform-router` or the learner's own environment router). Hand off
   cleanly to the installed product skill named in the chapter.
6. **Keep one environment and one solution throughout.** Every Dataverse-backed
   workload (tables, Model-Driven App, Generative Pages, Power Automate flows,
   Canvas App, Power Apps Code App via `pa app push --solution-id <guid>`,
   Power Pages site, PCF control) must target the learner's single chosen
   environment and unmanaged solution. For **Copilot Managed Runtime (`ms`)**
   (Section 6), whose app hosting lives in a separate personal developer
   environment outside Dataverse solution membership, explain that boundary
   clearly while still connecting it to the lab's Dataverse tables.
7. **Preserve all safety and approval gates.** Confirm before live Dataverse
   schema writes, bulk data loads, app/flow/site publishing, deployment,
   sharing, or deletion. Never commit local state files, tokens, personal
   identities, tenant IDs, or private environment URLs into the repository.
8. **Keep local build artifacts isolated.** When a lab scaffolds a local project
   (Code App, Managed App, Power Pages SPA, PCF control, Mobile App, MCP App, or
   unpacked solution), place it inside `workspaces/<lab-slug>/` (which is
   gitignored) so the lab documentation repo stays clean.
9. **After each verified chapter:** update
   `~/.copilot/power-platform-cmr-labs-state.json`, update the
   side-pane `browser` canvas (`labs-guide-portal`) to the next chapter's URL
   (`https://danieag.github.io/power-platform-cmr-labs/?lab=<nextId>&env=...&sol=...&prefix=...&done=<completedIds>`)
   when `open_canvas` is available (auto-advancing the guide and checking off
   completed chapters in its sidebar), report what was verified, and present both:
   - Clickable Markdown link(s) to open the next chapter's guide (and Section
     `README.md` when starting a new section) so the learner can read what each
     step does and which installed skills are exercised, and
   - The **full, personalized copyable prompt** for the next chapter (pre-filled
     with the learner's exact environment, solution, and prefix — **never** a
     bare opaque `Next step` box as the main handoff!) so the learner sees and
     learns the real prompt and can paste it here or in a fresh session.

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
  local state files.
