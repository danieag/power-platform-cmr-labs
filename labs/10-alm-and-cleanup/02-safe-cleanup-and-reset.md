# Lab 10.2 — Optional Safe Teardown & Environment Reset

> **Section:** 10 · ALM Export & Cleanup | **Time:** ~5 min | **Track:** Core | **Mode:** Optional Cleanup
> **Plugins & Skills:** `power-platform-router`, `dv-solution`, `scripts/Remove-LabSolution.ps1`, `copilot-managed-runtime` (`/delete-app`)

## Goal

Safely audit and — **only if you explicitly confirm** — completely remove
`<YOUR_SOLUTION_NAME>` **AND** every unmanaged object created inside it (BPFs,
Cloud Flows, Model-Driven App, Generative Pages, Canvas App, Code App, Power
Pages, custom tables in child-to-parent order, web resources, and custom
security roles) using the bundled **`scripts/Remove-LabSolution.ps1`** teardown
engine, while **strictly protecting** standard Microsoft tables (like
`contact`), managed objects, shared connection references, unrelated solutions,
and your saved CLI/router logins.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Read-only dry run first (`scripts/Remove-LabSolution.ps1`, dry-run by default):** Connects to `<YOUR_ENV_ALIAS>` (`AzureCli` or `DataverseCli`), hard-blocks `Production` environments and built-in/managed solutions, dynamically resolves all standard and modern (`>= 10000`) solution components via `solutioncomponentdefinitions`, and prints two crystal-clear lists:
   - **`WILL DELETE` (ordered reverse-dependency plan):** Deactivates & deletes Business Process Flows + Cloud Flows → Model-Driven App, Site Map, Generative Page files/project, Canvas App & **Power Apps Code App** (`canvasapp`) → custom tables **only** (`IsCustomEntity=true && IsManaged=false`) sorted topologically child → parent via Kahn's algorithm → Web Resources → custom Security Roles → unmanaged Solution Wrapper.
   - **`PROTECTED / WILL NOT BE DELETED`:** Standard Microsoft tables (`contact`, `account`, etc.), built-in template roles (`roletemplateid != null`), managed components, and **any component shared with another solution** (such as shared Connection References).
2. **Explicit confirmation & multi-pass execution (`-Execute`):** Never deletes a single object until you inspect the dry-run inventory and explicitly approve (`-Execute -ConfirmSolutionName <YOUR_SOLUTION_NAME>`), optionally removing the 2 dedicated `@contoso.example` sample Contacts (`-IncludeSampleContacts`), an unused custom publisher (`-DeletePublisher`), and local lab state (`-CleanLocalState`).
3. **External items outside Dataverse solutions:** Separately checks Section 6 Managed Apps (`/delete-app` / `ms app delete`), Section 8 Copilot Studio agents not added to the solution, and local `workspaces/` — leaving all `power-platform-connect` profiles and CLI logins untouched.

## Copy Prompt

> **How to run:** This chapter runs as a safe two-step flow — **Prompt 1** runs a 100% read-only dry-run audit first (zero changes!), and **Prompt 2** executes only what you explicitly confirm.

### Prompt 1 — Read-Only Teardown Audit (Dry Run — Zero Changes)

```text
Target environment <YOUR_ENV_ALIAS> and unmanaged solution <YOUR_SOLUTION_NAME> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup) and run a 100% READ-ONLY teardown audit first (do NOT pass -Execute and do NOT delete anything yet):

1. Run .\scripts\Remove-LabSolution.ps1 in its default read-only Dry Run mode against <YOUR_ENV_ALIAS>'s EnvironmentUrl and -SolutionName '<YOUR_SOLUTION_NAME>' (using -AuthMode Auto or -AuthMode DataverseCli as appropriate).
2. Show me the complete output split clearly into:
   - WILL DELETE (ordered reverse-dependency plan across flows, apps, Generative Pages, Code App, Canvas App, topologically sorted custom tables, web resources, custom roles, and the solution wrapper).
   - PROTECTED / WILL NOT BE DELETED (confirming standard tables like contact, managed objects, and any connection references or components shared with other solutions are strictly skipped — and flagging if any components were mirrored into my Maker Portal Preferred Solution).
   - OPTIONAL EXTRAS & EXTERNAL ITEMS: the 2 dedicated @contoso.example sample Contacts (alex.lind@contoso.example, priya.nair@contoso.example), custom publisher eligibility, Section 6 Managed App (ms app list), Section 8 Copilot Studio agent (if built), and local workspaces/ + ~/.copilot/power-platform-cmr-labs-state.json.
3. Wait for my explicit decision on what (if anything) to delete before running any destructive command.
```

### Prompt 2 — Execute Confirmed Teardown (Only After Reviewing Prompt 1)

```text
I have reviewed the read-only dry-run inventory from Prompt 1 for <YOUR_SOLUTION_NAME> in <YOUR_ENV_ALIAS>. Ask me via confirmation which optional extras to include:
- Remove unmanaged solution <YOUR_SOLUTION_NAME> and all eligible unmanaged components listed in the dry run (via .\scripts\Remove-LabSolution.ps1 -Execute -ConfirmSolutionName '<YOUR_SOLUTION_NAME>' — adding -IgnoreSharedSolutions '<PreferredSolutionName>' ONLY if I explicitly confirmed my Preferred Solution above).
- Include the 2 dedicated @contoso.example sample Contacts (-IncludeSampleContacts)?
- Delete unused custom publisher (-DeletePublisher)?
- Remove local workspaces/ folder and reset local state (-CleanLocalState + refresh labs-guide-portal with ?view=welcome&reset=1)?
- Remove Section 6 Managed App via /delete-app (ms app delete) if created?

Execute ONLY what I explicitly approve, confirm that standard tables (such as contact) and shared/unrelated components remain untouched, and preserve all my saved power-platform-connect profiles and CLI logins intact.
```

## What to Expect & Approvals

- **Why a dedicated teardown script is required:** Deleting an *unmanaged* solution wrapper in Maker Portal or via `pac solution delete` leaves behind all custom tables, apps, flows, web resources, and roles in the Default solution. `scripts/Remove-LabSolution.ps1` removes every eligible unmanaged component inside `<YOUR_SOLUTION_NAME>` in strict reverse-dependency order (up to 3 retry passes) before deleting the solution wrapper and running `PublishAllXml`.
- **Ironclad safety guardrails built into `scripts/Remove-LabSolution.ps1`:**
  - **Dry-run by default** — zero writes unless `-Execute` AND exact `-ConfirmSolutionName` (or interactive typed confirmation) are provided.
  - **Hard-blocks `Production` environments** and built-in/managed solutions (`Default`, `Active`, `Basic`, `Common Data Services Default Solution`, or any `IsManaged = true` solution).
  - **NEVER deletes standard Microsoft tables** (`contact`, `account`, `systemuser`, etc. — requires `IsCustomEntity = true && IsManaged = false`), **NEVER deletes built-in Security Roles** (`roletemplateid != null`), and **NEVER deletes components shared with another solution** (for example, a shared Dataverse Connection Reference used by other demos).
  - **Preferred Solution note:** If you have a personal **Preferred Solution** set in Maker Portal (where Dataverse automatically mirrors newly created unmanaged components), the dry run safely flags those items as protected and tells you the exact `-IgnoreSharedSolutions '<Name>'` flag to pass if you intentionally want them included (managed solutions and multi-solution shared items always remain protected).
- **Dedicated Sandbox alternative:** If your entire Sandbox/Developer environment was created solely for this lab and contains nothing else, resetting the environment in **Power Platform Admin Center** (`pac admin reset`) also wipes everything in one step.

## Verify It Worked

- [ ] You reviewed the complete dry-run inventory and verified `contact` and any shared connection references/components appeared under **PROTECTED / WILL NOT BE DELETED**.
- [ ] Any explicitly approved removals completed cleanly across all tiers (`PublishAllXml` succeeded with zero orphaned lab tables, apps, or flows).
- [ ] Standard `contact` records (other than the 2 optional `@contoso.example` sample technicians, if selected) and unrelated solutions/apps remain completely intact.
- [ ] Your `power-platform-cmr-setup` connection profiles and CLI logins were preserved untouched.

## Congratulations!

You have completed the **Power Platform & Copilot Managed Runtime Hands-On
Skills Labs**! Return to the **[Lab Hub](../../README.md)** anytime to replay a
track or share this lab series with your team.
