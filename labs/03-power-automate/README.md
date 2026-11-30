# Section 3 · Power Automate Cloud Flows & Diagnostics

Build, validate, publish, test, surgically edit, and diagnose Power Automate
cloud flows connected to **Contoso Equipment & Service Hub** using the
**`power-automate` plugin** (FlowAgent MCP server).

## Required Plugin

- `power-automate` *(from `microsoft/power-platform-skills` — requires Git, Node.js, Azure CLI + FlowAgent MCP linked to your saved environment via `power-platform-router`)*

## Standalone Option

Works standalone even without Section 1 — if you skipped Section 1, tell the
agent in Lab 3.2 to query standard Dataverse `accounts` or run a pure Compose +
notification flow so you can still test validation, surgical edits, backups, and
failed-run diagnosis end to end.

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [3.1](01-discover-environment-and-connectors.md) | Discover Environment, Connections & Operations | ~5 min | `power-automate` (`/route-environments`, `/browse-flows`) |
| [3.2](02-build-and-publish-escalation-flow.md) | Build, Validate & Publish an Escalation Flow | ~10 min | `power-automate` (`/create-flow`) |
| [3.3](03-test-surgical-edit-and-backups.md) | Run-and-Wait Test, Surgical Edit & Backups | ~10 min | `power-automate` (`/manage-flows`, `edit_flow`) |
| [3.4](04-break-diagnose-and-repair-flow.md) | Break It, Diagnose Root Cause & Repair | ~10 min | `power-automate` (`/debug-flow`, `/diagnose-flow`) |

---

Start with **[Lab 3.1 — Discover Environment, Connections & Operations](01-discover-environment-and-connectors.md)** or type `Run Lab 3.1`.
