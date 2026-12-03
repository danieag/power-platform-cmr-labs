# Section 10 · ALM Solution Export, Unpack & Safe Cleanup

Bring the entire **Contoso Equipment & Service Hub** journey full circle:
audit every single component accumulated inside your one unmanaged solution
(`<YOUR_SOLUTION_NAME>`), export both **unmanaged** and **managed** `.zip`
packages, unpack the solution into clean source-controllable files via
`dv-solution` / `pac solution unpack`, and review a safe, optional teardown
checklist when you are ready to clean up your sandbox.

## Required Plugin / Tools

- `dataverse` (`dv-solution`) and/or `pac` CLI (`pac solution export` / `pac solution unpack`)

## Skills You'll Test in This Section

| Installed Skill / Tool | What It Does Behind the Scenes |
| --- | --- |
| `dataverse` (`dv-solution`) + `pac` | Audits all solution components in `<YOUR_SOLUTION_NAME>`, exports both unmanaged and managed `.zip` packages to `workspaces/alm-export/`, and unpacks source-control-ready XML via `pac solution unpack`. |
| `scripts/Remove-LabSolution.ps1` + `copilot-managed-runtime` (`/delete-app`) | Runs a read-only dry-run audit first, then cleanly removes `<YOUR_SOLUTION_NAME>` and all eligible unmanaged components in reverse-dependency order (protecting `contact`, managed components, and shared connection references) only after explicit confirmation. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [10.1](01-solution-audit-export-and-unpack.md) | Solution Component Audit, Export & Unpack | ~10 min | `dataverse` (`dv-solution`), `pac`, `power-platform-router` |
| [10.2](02-safe-cleanup-and-reset.md) | Optional Safe Teardown & Environment Reset | ~5 min | `power-platform-router`, `dv-solution`, `copilot-managed-runtime` |

---

Open **[Lab 10.1 — Solution Component Audit, Export & Unpack](01-solution-audit-export-and-unpack.md)** to read the full step breakdown and copy its prompt into your agent.
