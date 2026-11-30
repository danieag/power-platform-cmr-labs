# Lab 0.2 — Create Custom Publisher & Single Lab Solution

> **Section:** 0 · Setup & Solution Anchor | **Time:** ~10 min | **Track:** Core | **Mode:** Foundation (required first)
> **Plugins & Skills:** `dataverse` (`dv-overview`, `dv-solution`), `power-platform-router`

## Goal

Discover existing non-Microsoft publishers in your chosen environment, choose
(or create) **one custom publisher** with a clean 2–8 character prefix (never
`new`), and create **one unmanaged Dataverse solution** (`<YOUR_SOLUTION_NAME>`,
default `ContosoEquipmentHub`) that every Dataverse-backed chapter in this lab
will build inside.

## Copy Prompt

> **Shortcut (inside this repo):** type `Next step` or `Run Lab 0.2`.

```text
Target environment <YOUR_ENV_ALIAS> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the Dataverse dv-solution skill (or PAC CLI if the dataverse plugin is not installed) to:
1. List existing non-Microsoft publishers and visible unmanaged solutions in <YOUR_ENV_ALIAS>.
2. Ask me to confirm whether to reuse an existing custom publisher or create a new publisher named "Contoso Lab" with prefix <YOUR_PREFIX> (never use "new").
3. After my approval, create the unmanaged Dataverse solution "<YOUR_SOLUTION_NAME>" (Display Name: "Contoso Equipment Hub", version 1.0.0.0) linked to that publisher — or confirm it if it already exists.
4. Save solutionName and publisherPrefix into local gitignored .lab-state.json (and do not touch any tracked repo files).
When verified, confirm the publisher prefix and solution unique name, and show me the next step (Lab 1.1).
```

## What to Expect & Approvals

- `dv-solution` **always** queries existing publishers first and stops to ask you to confirm the prefix — because publisher prefixes are permanent on every table and column created under them.
- You will approve creating the publisher (if new) and the unmanaged solution before any write occurs.
- If you did not install the optional `dataverse` plugin during setup, the agent can create the publisher and solution via `pac` or guide you to create them in `make.powerapps.com` before continuing to Section 2+.

## Verify It Worked

- [ ] A custom non-`new` publisher (e.g., `<YOUR_PREFIX>_`) exists in `<YOUR_ENV_ALIAS>`.
- [ ] Unmanaged solution `<YOUR_SOLUTION_NAME>` (e.g., `ContosoEquipmentHub`) is listed in your environment and visible under **Solutions** in Maker Portal.
- [ ] Local `.lab-state.json` records `envAlias`, `solutionName`, and `publisherPrefix` for automatic substitution in all upcoming chapters.

## Troubleshooting

- **"Prefix already exists" or "Solution unique name already exists":** Reuse the existing unmanaged lab solution or choose a distinct unique name (for example `ContosoEquipmentHub2`) and keep using that same name in every subsequent chapter.
- **Python SDK / `dv-connect` prompt:** If this is your first Dataverse plugin run in a workspace, approve `dv-connect` workspace setup or confirm that your Dataverse CLI (`dataverse auth who`) / Dataverse MCP server is already active.

## Next Step

- Continue to **[Section 1 · Dataverse](../01-dataverse/README.md)** → **[Lab 1.1 — Custom Tables & Columns](../01-dataverse/01-tables-and-columns.md)** or type `Next step`.
