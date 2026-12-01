# Lab 10.2 — Optional Safe Teardown & Environment Reset

> **Section:** 10 · ALM Export & Cleanup | **Time:** ~5 min | **Track:** Core | **Mode:** Optional Cleanup
> **Plugins & Skills:** `power-platform-router`, `dv-solution`, `copilot-managed-runtime` (`/delete-app`)

## Goal

Safely review and (only if you explicitly confirm each item!) clean up your
lab resources so your developer/sandbox environment stays tidy — without ever
touching your saved connection profile (`%LOCALAPPDATA%\PowerPlatformSetup\`) or
unrelated apps/solutions.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Read-only teardown inventory (`power-platform-router` + `dv-solution`):** Lists every lab resource across Dataverse, Code Apps, Managed Apps (`/delete-app`), Copilot Studio, and local `workspaces/` without deleting anything yet.
2. **Reverse-dependency explanation:** Clarifies why deleting an unmanaged solution container alone leaves custom tables and apps behind, and outlines safe reverse-dependency removal order.
3. **Item-by-item approval:** Removes only items you explicitly confirm while keeping all saved `power-platform-connect` profiles and CLI logins untouched.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 10.2` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup) to prepare a SAFE, READ-ONLY teardown checklist first (do NOT delete anything until I explicitly approve each individual item):

1. List what exists from this lab so I can choose what to keep vs. remove:
   - Unmanaged solution <YOUR_SOLUTION_NAME> (note: deleting an unmanaged solution only removes the solution container — deleting the custom tables/apps/flows themselves requires explicit per-component removal in reverse dependency order, starting with apps/flows/BPF before tables).
   - Dedicated sample technician Contacts created by Lab 1.3 / Seed-SampleData.ps1 (alex.lind@contoso.example and priya.nair@contoso.example — never touch other Contacts).
   - Section 5 Power Apps Code App ("Contoso Equipment Portal" in <YOUR_ENV_ALIAS>).
   - Section 6 Copilot Managed Runtime app ("Technician Shift Workbench" — removable via /delete-app / ms app delete only with explicit confirmation).
   - Section 8 Copilot Studio agent & workflow (if created).
   - Local gitignored artifacts: workspaces/ and .lab-state.json.
2. Ask me specifically which items (if any) I want deleted, execute only the explicitly approved deletions in safe reverse-dependency order, and preserve all my saved power-platform-connect profiles and CLI logins intact.
```

## What to Expect & Approvals

- **Important Dataverse rule:** deleting an *unmanaged* solution only deletes the solution wrapper, NOT the underlying custom tables, apps, or flows! To fully clean up an environment, remove dependent components first (Business Process Flows → Model-Driven App / Generative Pages → Canvas App / Power Pages / Cloud Flows → Child tables → Parent tables → Solution).
- Nothing is deleted without your explicit item-by-item confirmation.
- Your `power-platform-connect` saved bindings and CLI logins are **never** touched.

## Verify It Worked

- [ ] You reviewed the complete lab inventory and consciously decided what to keep as a portfolio/demo vs. remove.
- [ ] Any approved removals completed cleanly without leaving orphaned dependencies.
- [ ] Local `workspaces/` and `.lab-state.json` were cleaned (if desired) while keeping your `power-platform-cmr-setup` connection profiles intact.

## Congratulations!

You have completed the **Power Platform & Copilot Managed Runtime Hands-On
Skills Labs**! Return to the **[Lab Hub](../../README.md)** anytime to replay a
track or share this lab series with your team.
