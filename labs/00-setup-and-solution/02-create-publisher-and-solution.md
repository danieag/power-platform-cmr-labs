# Lab 0.2 — Solution Setup: Create Empty Solution (Path A) or Import Starter Solution (Path B)

> **Section:** 0 · Setup & Solution Anchor | **Time:** ~2–10 min | **Track:** Core | **Mode:** Foundation (required first)
> **Plugins & Skills:** `dataverse` (`dv-overview`, `dv-solution`), `pac` CLI, `power-platform-router`

## Goal

Set up your single unmanaged lab solution (`ContosoEquipmentHub`) in
`<YOUR_ENV_ALIAS>` using whichever path fits your goal:

- **Path A — Build from Scratch (Primary Prompt, tests `dv-solution` + `dv-metadata`):** Automatically discover existing custom publishers & unmanaged solutions in your environment, pick or create a custom publisher & empty unmanaged solution on the spot (never using the built-in `Default` solution or `new_` prefix), and then build the 4 tables yourself in **Labs 1.1–1.2**.
- **Path B — Fast-Track Starter Import (Alternative Prompt below, ~1 min):** Import the bundled unmanaged starter solution (`assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip`, publisher `dny` / prefix `dny_`) so the publisher, solution, all 4 custom tables, 1:N lookups, N:N `Authorized Operators` relationship, and 4 Alternate Keys are provisioned automatically — letting you skip Labs 1.1–1.2 and jump straight to **[Lab 1.3 — Sample Data](../01-dataverse/03-sample-data-and-upserts.md)**!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Path A — Read-only live discovery (`dv-solution` / Dataverse MCP / CLI / `pac`):** Queries Dataverse for all existing non-Microsoft custom publishers (with exact prefixes) and visible unmanaged solutions (excluding `Default`, `Active`, `Basic`, and system `Cr*` containers), then presents clickable choices (`Create new solution: ContosoEquipmentHub`, existing solutions/publishers, or create custom on the spot) before an approval-gated write.
2. **Path B — Fast-Track Unmanaged Solution Import (`pac solution import`):** Imports `assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip` (after your explicit approval), publishes customizations, waits for all 4 Alternate Keys (`dny_categorycodekey`, `dny_sitecodekey`, `dny_assettagkey`, `dny_requestcodekey`) to reach `Active`, records `solutionName="ContosoEquipmentHub"` & `publisherPrefix="dny"` in `~/.copilot/power-platform-cmr-labs-state.json` (marking `0.2`, `1.1`, `1.2` complete), and hands off directly to **Lab 1.3**.
3. **State persistence:** Both paths save `solutionName`, `publisherName`, and `publisherPrefix` to `~/.copilot/power-platform-cmr-labs-state.json` so every remaining lab prompt is pre-filled automatically across sessions and worktrees.

## Copy Prompt

> **Path A (Full Build — tests Dataverse schema skills in Labs 1.1–1.2):** Copy the prompt below into your AI agent to create an empty unmanaged solution with your own chosen publisher prefix. *(Want all 4 tables, lookups, N:N, and keys imported automatically instead? Use the **Path B Fast-Track** prompt right below!)*

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the Dataverse dv-solution skill (or Dataverse MCP / CLI / PAC CLI if the dataverse plugin is not installed) to:
1. First query <YOUR_ENV_ALIAS> read-only to automatically list:
   - All existing custom non-Microsoft publishers with their exact Display Name and customization prefix (excluding MicrosoftCorporation, Microsoftdynamic, none, and new).
   - All existing visible unmanaged solutions (excluding Default, Active, Basic, and Cr* system containers).
2. Present me clickable choices (NOT a free-text placeholder saying "Default: ContosoEquipmentHub"):
   - For Publisher: clickable options for each discovered existing publisher (showing "<FriendlyName> (prefix: <prefix>_)"), PLUS "Create new publisher: Contoso Lab (prefix: clab_)", PLUS a custom option to create my own publisher name & 2-8 character prefix on the spot (never "new").
   - For Solution: clickable option #1 "Create new unmanaged solution: ContosoEquipmentHub" (recommended), PLUS clickable options for any discovered existing unmanaged solutions, PLUS a custom option to type a new solution unique name on the spot. (Never target the built-in Dataverse "Default" solution.)
3. After my explicit approval, create the new publisher and/or unmanaged solution on the spot if I chose to create new (or verify the existing one I chose), and save solutionName, publisherName, and publisherPrefix into ~/.copilot/power-platform-cmr-labs-state.json.
When verified, confirm the active publisher prefix and solution unique name, and show me the full personalized Copy Prompt for Lab 1.1.
```

## Alternative Copy Prompt (Path B — Fast-Track: Import Bundled Starter Solution & Jump to Lab 1.3)

> **When to use this:** Choose Path B to skip creating the publisher, solution, 4 tables, lookups, N:N relationship, and 4 Alternate Keys manually (~10 min saved). Imports `assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip` (publisher `dny`, prefix `dny_`, zero external dependencies) and jumps straight to **Lab 1.3 (Sample Data)** — make sure your portal **Settings** Prefix is set to **`dny`**!

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active PAC/Dataverse CLI setup), and run Path B (Fast-Track Starter Solution Import) for Lab 0.2:
1. Confirm that assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip exists locally and ask my explicit approval to import this unmanaged solution (ContosoEquipmentHub v1.0.0.1, publisher dny, prefix dny_, containing 4 custom tables, 1:N lookups, N:N Authorized Operators, and 4 Alternate Keys) into <YOUR_ENV_ALIAS>.
2. After my approval, run pac solution import --path assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip --publish-changes (scoped to <YOUR_ENV_ALIAS>).
3. Verify that solution ContosoEquipmentHub exists and wait until all 4 Alternate Keys (dny_categorycodekey, dny_sitecodekey, dny_assettagkey, dny_requestcodekey) report EntityKeyIndexStatus = Active.
4. Save solutionName="ContosoEquipmentHub", publisherName="dny", and publisherPrefix="dny" into ~/.copilot/power-platform-cmr-labs-state.json, mark chapters 0.2, 1.1, and 1.2 complete with currentChapter="1.3", and present the full personalized Copy Prompt for Lab 1.3 (both Option 1 dv-data and Option 2 fast-track Seed-SampleData.ps1) so I can load sample data and jump straight into Apps & Flows.
```

## What to Expect & Approvals

- **Path A:** Queries your environment first so you pick an existing publisher/solution or create one on the spot, then asks approval before writing.
- **Path B:** Asks explicit approval before running `pac solution import`, imports cleanly into any Developer/Sandbox/Trial/Default environment (zero Dynamics 365 / third-party missing dependencies), and automatically binds publisher `dny` (prefix `dny_`) so you skip Labs 1.1–1.2 completely.
- You can also import `assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip` manually in `make.powerapps.com` → **Solutions → Import solution** (see [`assets/starter-solution/README.md`](../../assets/starter-solution/README.md)).

## Verify It Worked

- [ ] Unmanaged solution `<YOUR_SOLUTION_NAME>` (`ContosoEquipmentHub`) is listed under **Solutions** in `<YOUR_ENV_ALIAS>` with a non-`new` publisher (`<YOUR_PREFIX>_`, or `dny_` if you used Path B).
- [ ] *(Path B only)* All 4 custom tables (`dny_assetcategory`, `dny_sitelocation`, `dny_equipmentasset`, `dny_servicerequest`), 4 × 1:N lookups, N:N `dny_AuthorizedOperators`, and 4 Alternate Keys (`Active`) are verified inside `ContosoEquipmentHub`.
- [ ] `~/.copilot/power-platform-cmr-labs-state.json` records `envAlias`, `solutionName`, and `publisherPrefix` for automatic substitution in all upcoming chapters.

## Troubleshooting

- **"Prefix already exists" or "Solution unique name already exists" (Path A):** Reuse the existing unmanaged lab solution or choose a distinct unique name (for example `ContosoEquipmentHub2`) and keep using that same name in every subsequent chapter.
- **Alternate Keys still `Pending` right after Path B import:** Wait 15–45 seconds for Dataverse's async index job to finish before running Lab 1.3 / `Seed-SampleData.ps1`.
- **Python SDK / `dv-connect` prompt:** If this is your first Dataverse plugin run in a workspace, approve `dv-connect` workspace setup or confirm that your Dataverse CLI (`dataverse auth who`) / Dataverse MCP server is already active.

## Next Step

- **If you ran Path A (empty solution):** Continue to **[Section 1 · Dataverse](../01-dataverse/README.md)** → **[Lab 1.1 — Custom Tables & Columns](../01-dataverse/01-tables-and-columns.md)** to build the 4 tables hands-on with `dv-metadata`.
- **If you ran Path B (imported starter zip):** Skip Labs 1.1–1.2 and jump straight to **[Lab 1.3 — Sample Data & Idempotent Upserts](../01-dataverse/03-sample-data-and-upserts.md)** (either `dv-data` or the 15-second `Seed-SampleData.ps1` alternative prompt)!
