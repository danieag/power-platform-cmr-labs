# Section 3 · Power Automate Cloud Flows & Diagnostics

Build, test, surgically edit, and troubleshoot real **Power Automate cloud flows** connected to **Contoso Equipment & Service Hub** using the **`power-automate` plugin** (FlowAgent MCP).

## Quick Facts

- **Plugin:** `power-automate` *(FlowAgent MCP from `microsoft/power-platform-skills`)*
- **Time:** ~35 min core *(+ ~35 min optional deep dives)*
- **What You'll Build:** Escalation summary cloud flow with live run testing, automatic backups, and a guided Break → Diagnose → Repair drill — plus optional templates/approvals (`/build-flow`), `Apply to each` loop iteration debugging + `resubmit_run`, and enterprise ops/rollback/RPA discovery
- **Architecture & Guardrails:** See **[KNOWLEDGE.md](KNOWLEDGE.md)** for how FlowAgent MCP works, modern flow rules (`OpenApiConnectionWebhook`, `UpdateOnlyRecord`, flattened slash-path parameters), automatic local backups, and native MCP confirmation forms
- **Standalone:** Yes — works even without Section 1 using standard Dataverse `accounts` or a standalone summary flow

## What You'll Build (Visual Preview)

![Power Automate Designer — Contoso Service Request Escalation Summary Flow (Labs 3.2–3.3)](../../docs/images/sec03-flow-designer-escalation-summary.png)
![Flow Details & 28-Day Run History — Published Instant Flow with Green Succeeded Runs (Labs 3.2–3.3)](../../docs/images/sec03-flow-details-and-run-history.png)
![Live Run Outputs — Select Digest Lines & Compose Escalation Summary ($2,200 Highest Cost across 4 Requests)](../../docs/images/sec03-flow-run-outputs-digest-summary.png)
![FlowAgent /diagnose-flow — High-Confidence Root-Cause Analysis & Approval-Gated Surgical Repair (Lab 3.4)](../../docs/images/sec03-flowagent-diagnose-and-surgical-repair.png)

## Skills in This Plugin (`power-automate`)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `/route-environments`, `/browse-flows` | Checks which environment you're in, lists existing flows, and inspects active connections and connector actions. | Discovering what's already running in an environment before building something new. |
| `/create-flow`, `/build-flow` | Designs, scaffolds from 19 built-in templates, resolves live Teams/Outlook/Dataverse IDs (`resolve_entity`), pre-validates, creates, and publishes cloud flows with modern non-deprecated bindings. | Automating alerts, daily digests, approvals (`UpdateOnlyRecord`), webhooks, or Dataverse escalations from plain English. |
| `/manage-flows` | Triggers live test runs, applies surgical edits (`edit_flow`), runs environment health checks, clones/promotes flows (`copy_flow`), manages backups (`restore_backup`), and gates risky actions with native MCP confirmation forms. | Tweaking one action safely, auditing flow pass rates, cloning flows, or rolling back an accidental edit. |
| `/debug-flow`, `/diagnose-flow` | Inspects failed run histories, drills into individual failing `Apply to each` loop iterations (`get_run_action_repetitions`), pinpoints root failure vs. skipped downstream steps, repairs surgically, and replays via `resubmit_run`. | Troubleshooting broken production or sandbox flows in seconds instead of clicking through every loop iteration. |
| `/manage-desktop-flows` | Lists Power Automate Desktop (RPA) flows and machine groups, and runs approved desktop automation sessions. | Discovering and coordinating attended/unattended RPA flows alongside cloud flows. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [3.1](01-discover-environment-and-connectors.md) | Discover Environment, Connections & Operations | ~5 min | `power-automate` (`/route-environments`, `/browse-flows`) |
| [3.2](02-build-and-publish-escalation-flow.md) | Build, Validate & Publish an Escalation Flow | ~10 min | `power-automate` (`/create-flow`) |
| [3.3](03-test-surgical-edit-and-backups.md) | Run-and-Wait Test, Surgical Edit & Backups | ~10 min | `power-automate` (`/manage-flows`, `edit_flow`) |
| [3.4](04-break-diagnose-and-repair-flow.md) | Break It, Diagnose Root Cause & Repair | ~10 min | `power-automate` (`/debug-flow`, `/diagnose-flow`) |
| [3.5](05-optional-templates-build-flow-and-approvals.md) | *Optional:* Autonomous `/build-flow`, Built-In Templates & Live Entity Resolution | ~12 min | `power-automate` (`/build-flow`, `list_templates`, `scaffold_flow`, `resolve_entity`, `get_expression_help`) |
| [3.6](06-optional-loop-debugging-replay-and-resubmit.md) | *Optional:* `Apply to each` Iteration Debugging, Replay & Resubmit | ~10 min | `power-automate` (`/diagnose-flow`, `get_run_action_repetitions`, `get_past_trigger_inputs`, `resubmit_run`) |
| [3.7](07-optional-enterprise-ops-rollback-and-rpa.md) | *Optional:* Enterprise Ops — Health Audit, Rollback, Confirmation Forms & Desktop RPA | ~12 min | `power-automate` (`/manage-flows`, `/manage-desktop-flows`, `doctor`, `copy_flow`, `restore_backup`, `get_flow_context`) |

---

Open **[Lab 3.1 — Discover Environment, Connections & Operations](01-discover-environment-and-connectors.md)** to begin.
