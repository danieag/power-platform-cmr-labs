# Section 3 · Power Automate Cloud Flows & Diagnostics

Build, validate, publish, test, surgically edit, and diagnose Power Automate
cloud flows connected to **Contoso Equipment & Service Hub** using the
**`power-automate` plugin** (FlowAgent MCP server).

## What You'll Build (Visual Preview)

![Power Automate Designer — Contoso Service Request Escalation Summary Flow (Labs 3.2–3.3)](../../docs/images/sec03-flow-designer-escalation-summary.png)
![Flow Details & 28-Day Run History — Published Instant Flow with Green Succeeded Runs (Labs 3.2–3.3)](../../docs/images/sec03-flow-details-and-run-history.png)
![Live Run Outputs — Select Digest Lines & Compose Escalation Summary ($2,200 Highest Cost across 4 Requests)](../../docs/images/sec03-flow-run-outputs-digest-summary.png)
![FlowAgent /diagnose-flow — High-Confidence Root-Cause Analysis & Approval-Gated Surgical Repair (Lab 3.4)](../../docs/images/sec03-flowagent-diagnose-and-surgical-repair.png)

## Required Plugin

- `power-automate` *(from `microsoft/power-platform-skills` — requires Git, Node.js, Azure CLI + FlowAgent MCP linked to your saved environment via `power-platform-router`)*

## Standalone Option

Works standalone even without Section 1 — if you skipped Section 1, tell the
agent in Lab 3.2 to query standard Dataverse `accounts` or run a pure Compose +
notification flow so you can still test validation, surgical edits, backups, and
failed-run diagnosis end to end.

## Skills You'll Test in This Section

| Installed Skill | What It Does Behind the Scenes |
| --- | --- |
| `/route-environments`, `/browse-flows` | Verifies FlowAgent MCP identity (`whoami`), selects your target environment, lists flows with pagination cursors, checks active connections, and inspects real connector operation schemas (`get_connector`, `get_operation_details`). |
| `/create-flow` | Enforces modern `OpenApiConnection` definitions (`$authentication` + `$connections`), validates with `validate_flow` and `preflight_flow`, creates in `Stopped` state, and enables via `publish_flow` only after approval. |
| `/manage-flows` & `edit_flow` | Runs flows live with `run_flow (wait: true)`, previews targeted JSON diffs (`preview_update`), edits one branch surgically without rewriting the whole flow, and maintains rollback backups (`list_backups`, `restore_backup`). |
| `/debug-flow`, `/diagnose-flow` | Runs `diagnose_run` + `get_run_actions` + `get_run_action_content`, maps the `runAfter` dependency graph, separates **Root Failures** from **Cascading Skips**, and applies surgical repairs. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [3.1](01-discover-environment-and-connectors.md) | Discover Environment, Connections & Operations | ~5 min | `power-automate` (`/route-environments`, `/browse-flows`) |
| [3.2](02-build-and-publish-escalation-flow.md) | Build, Validate & Publish an Escalation Flow | ~10 min | `power-automate` (`/create-flow`) |
| [3.3](03-test-surgical-edit-and-backups.md) | Run-and-Wait Test, Surgical Edit & Backups | ~10 min | `power-automate` (`/manage-flows`, `edit_flow`) |
| [3.4](04-break-diagnose-and-repair-flow.md) | Break It, Diagnose Root Cause & Repair | ~10 min | `power-automate` (`/debug-flow`, `/diagnose-flow`) |

---

Open **[Lab 3.1 — Discover Environment, Connections & Operations](01-discover-environment-and-connectors.md)** to read the full step breakdown and copy its prompt into your agent.
