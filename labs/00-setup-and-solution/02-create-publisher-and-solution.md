# Lab 0.2 — Create Custom Publisher & Single Lab Solution

> **Section:** 0 · Setup & Solution Anchor | **Time:** ~10 min | **Track:** Core | **Mode:** Foundation (required first)
> **Plugins & Skills:** `dataverse` (`dv-overview`, `dv-solution`), `power-platform-router`

## Goal

Automatically discover the **existing custom publishers (and their prefixes)**
and **existing unmanaged solutions** in your selected environment first, then
let you either pick an existing publisher/solution **or create a brand-new
publisher and unmanaged solution (`ContosoEquipmentHub`) on the spot** — without
ever falling into the built-in `Default` solution or `new_` prefix trap.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Read-only live discovery (`dv-solution` / Dataverse MCP / CLI / `pac`):** Queries Dataverse for all existing non-Microsoft custom publishers (with exact prefixes) and visible unmanaged solutions (excluding `Default`, `Active`, `Basic`, and system `Cr*` containers).
2. **Clickable publisher & solution selection:** Presents real clickable options — reuse an existing publisher/solution or create **`Contoso Lab` (`clab_`)** and **`ContosoEquipmentHub`** on the spot — preventing the built-in `Default` solution or `new_` prefix trap.
3. **Approval-gated write:** Creates only what you explicitly approve (`publisher` and/or `solution` record at version `1.0.0.0`).
4. **State persistence:** Saves `solutionName`, `publisherName`, and `publisherPrefix` to local gitignored `.lab-state.json` so every remaining lab prompt is pre-filled automatically.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 0.2` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the Dataverse dv-solution skill (or Dataverse MCP / CLI / PAC CLI if the dataverse plugin is not installed) to:
1. First query <YOUR_ENV_ALIAS> read-only to automatically list:
   - All existing custom non-Microsoft publishers with their exact Display Name and customization prefix (excluding MicrosoftCorporation, Microsoftdynamic, none, and new).
   - All existing visible unmanaged solutions (excluding Default, Active, Basic, and Cr* system containers).
2. Present me clickable choices (NOT a free-text placeholder saying "Default: ContosoEquipmentHub"):
   - For Publisher: clickable options for each discovered existing publisher (showing "<FriendlyName> (prefix: <prefix>_)"), PLUS "Create new publisher: Contoso Lab (prefix: clab_)", PLUS a custom option to create my own publisher name & 2-8 character prefix on the spot (never "new").
   - For Solution: clickable option #1 "Create new unmanaged solution: ContosoEquipmentHub" (recommended), PLUS clickable options for any discovered existing unmanaged solutions, PLUS a custom option to type a new solution unique name on the spot. (Never target the built-in Dataverse "Default" solution.)
3. After my explicit approval, create the new publisher and/or unmanaged solution on the spot if I chose to create new (or verify the existing one I chose), and save solutionName, publisherName, and publisherPrefix into local gitignored .lab-state.json.
When verified, confirm the active publisher prefix and solution unique name, and show me the next step (Lab 1.1).
```

## What to Expect & Approvals

- The agent queries your environment **first** so you see every existing custom publisher (with its exact prefix) and unmanaged solution before choosing — zero guesswork!
- You can pick an existing publisher in one click **or** create a brand-new publisher (`Contoso Lab` / `clab_` or your own custom name & prefix) on the spot.
- You can pick **`Create new unmanaged solution: ContosoEquipmentHub`** in one click (no confusing `"Default: ..."` text placeholder!) or select/name another unmanaged solution.
- You will approve any publisher or solution creation before a write occurs.
- If you did not install the optional `dataverse` plugin during setup, the agent can inspect/create via Dataverse MCP, `pac`, or guide you in `make.powerapps.com` before continuing to Section 2+.

## Verify It Worked

- [ ] A custom non-`new` publisher (e.g., `<YOUR_PREFIX>_`) exists in `<YOUR_ENV_ALIAS>`.
- [ ] Unmanaged solution `<YOUR_SOLUTION_NAME>` (e.g., `ContosoEquipmentHub`) is listed in your environment and visible under **Solutions** in Maker Portal.
- [ ] Local `.lab-state.json` records `envAlias`, `solutionName`, and `publisherPrefix` for automatic substitution in all upcoming chapters.

## Troubleshooting

- **"Prefix already exists" or "Solution unique name already exists":** Reuse the existing unmanaged lab solution or choose a distinct unique name (for example `ContosoEquipmentHub2`) and keep using that same name in every subsequent chapter.
- **Python SDK / `dv-connect` prompt:** If this is your first Dataverse plugin run in a workspace, approve `dv-connect` workspace setup or confirm that your Dataverse CLI (`dataverse auth who`) / Dataverse MCP server is already active.

## Next Step

- Continue to **[Section 1 · Dataverse](../01-dataverse/README.md)** → **[Lab 1.1 — Custom Tables & Columns](../01-dataverse/01-tables-and-columns.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
