# Lab 10.1 — Solution Component Audit, Export & Unpack

> **Section:** 10 · ALM Export & Cleanup | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `dataverse` (`dv-solution`), `pac`, `power-platform-router`

## Goal

See the payoff of building inside **one unmanaged solution** throughout the
entire lab: inventory every component inside `<YOUR_SOLUTION_NAME>` (tables,
relationships, keys, Model-Driven App, QuickView form, BPF, HTML Web Resource,
Generative Page, Cloud Flow, Canvas App, Power Apps Code App, Power Pages site,
PCF control), export both unmanaged and managed `.zip` artifacts under
`workspaces/alm-export/`, and unpack the solution with `pac solution unpack`
into clean git-ready XML/source files.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Solution component audit (`dataverse` `dv-solution` + `pac`):** Queries and groups every component accumulated inside `<YOUR_SOLUTION_NAME>` across all completed sections (including your Section 5 Code App pushed via `--solution-id`), while contrasting Copilot Managed Runtime apps (Section 6 `ms app deploy`), which live outside Dataverse solutions.
2. **Dual ALM export (`pac solution export`):** Exports both unmanaged and managed `.zip` packages into gitignored `workspaces/alm-export/`.
3. **Source-control unpack (`pac solution unpack`):** Unpacks the unmanaged archive into clean, inspectable XML folders (`Entities/`, `AppModules/`, `Workflows/`).

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 10.1` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the Dataverse dv-solution skill (and PAC CLI):

1. Query and display a clean grouped inventory of every component currently inside unmanaged solution <YOUR_SOLUTION_NAME> (tables, columns, relationships, alternate keys, forms, views, charts, security roles, Model-Driven App, Generative Pages, Business Process Flows, Cloud Flows, Canvas Apps, Power Apps Code Apps, Power Pages components, PCF controls).
2. Remind me which workloads built in this lab live outside Dataverse solution membership (specifically the Section 6 Copilot Managed Runtime app hosted via ms app deploy) and how they deploy separately in CI/CD.
3. After my approval, export BOTH:
   - workspaces/alm-export/<YOUR_SOLUTION_NAME>_unmanaged.zip
   - workspaces/alm-export/<YOUR_SOLUTION_NAME>_managed.zip
4. Unpack the unmanaged zip into workspaces/alm-export/unpacked/ using pac solution unpack --packagetype Unmanaged and summarize the unpacked folder tree.
```

## What to Expect & Approvals

- Exporting and unpacking are read-only against Dataverse (writing only local files inside gitignored `workspaces/alm-export/`).
- Look at the component inventory: every Dataverse-backed artifact you built across multiple plugins and sessions is packaged cleanly in **one portable ALM artifact**!

## Verify It Worked

- [ ] The component inventory lists your tables, Model-Driven App, Generative Page, Cloud Flow, Canvas App, Power Apps Code App, and any extended-track components inside `<YOUR_SOLUTION_NAME>`.
- [ ] Both `<YOUR_SOLUTION_NAME>_unmanaged.zip` and `<YOUR_SOLUTION_NAME>_managed.zip` exist under `workspaces/alm-export/`.
- [ ] `workspaces/alm-export/unpacked/` contains clean unpacked solution folders (`Entities/`, `AppModules/`, `Workflows/`, etc.).

## Troubleshooting

- **Missing flow or Canvas App from the inventory:** Open `make.powerapps.com` → **Solutions** → `<YOUR_SOLUTION_NAME>` → **Add existing** to add any component created outside the solution, then re-run the export.

## Next Step

- Continue to **[Lab 10.2 — Optional Safe Teardown & Environment Reset](02-safe-cleanup-and-reset.md)** (only if you want to clean up your sandbox) — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
