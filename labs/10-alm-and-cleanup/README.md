# Section 10 · ALM Solution Export, Unpack & Safe Cleanup

Wrap up your **Contoso Equipment & Service Hub** journey cleanly: audit everything inside `<YOUR_SOLUTION_NAME>`, export managed and unmanaged deployment packages, unpack them for Git source control, and optionally clean up your sandbox safely.

## Quick Facts

- **Plugin / Tools:** `dataverse` (`dv-solution`), `pac` CLI, `scripts/Remove-LabSolution.ps1`
- **Time:** ~15 min
- **Safety Gate:** Every teardown starts with a read-only dry run and protects standard tables (`contact`) and shared resources

## Skills in This Section

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `dv-solution` | Audits solution components, exports managed and unmanaged `.zip` packages, and checks deployment readiness. | Preparing a clean release package from Dev before promoting to Test or Production. |
| `pac solution unpack` | Unpacks a solution `.zip` into human-readable files ready for Git diffs and pull requests. | Storing Power Platform solutions in GitHub/Azure DevOps for code review and CI/CD. |
| `Remove-LabSolution.ps1` + `/delete-app` | Removes lab components in safe reverse-dependency order (and optionally removes your Section 6 Managed App). | Resetting a sandbox or trial environment cleanly after a workshop or demo. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [10.1](01-solution-audit-export-and-unpack.md) | Solution Component Audit, Export & Unpack | ~10 min | `dataverse` (`dv-solution`), `pac`, `power-platform-router` |
| [10.2](02-safe-cleanup-and-reset.md) | Optional Safe Teardown & Environment Reset | ~5 min | `power-platform-router`, `dv-solution`, `copilot-managed-runtime` |

---

Open **[Lab 10.1 — Solution Component Audit, Export & Unpack](01-solution-audit-export-and-unpack.md)** to begin.
