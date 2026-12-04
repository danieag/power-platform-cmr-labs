# Section 3 · Power Automate Cloud Flows & Diagnostics

Build, test, surgically edit, and troubleshoot real **Power Automate cloud flows** connected to **Contoso Equipment & Service Hub** using the **`power-automate` plugin** (FlowAgent MCP).

## Quick Facts

- **Plugin:** `power-automate` *(FlowAgent MCP from `microsoft/power-platform-skills`)*
- **Time:** ~35 min
- **What You'll Build:** Escalation summary cloud flow with live run testing, automatic backups, and a guided Break → Diagnose → Repair drill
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
| `/create-flow` | Designs, pre-validates, creates, and publishes brand-new cloud flows with clean modern connector bindings. | Automating alerts, daily digests, approvals, or Dataverse escalations from plain English. |
| `/manage-flows` | Triggers live test runs, applies small surgical edits without rewriting the whole flow, and saves automatic rollback backups. | Tweaking one action, threshold, or email template safely on an existing flow. |
| `/debug-flow`, `/diagnose-flow` | Inspects failed run histories, pinpoints the exact failing action vs. skipped downstream steps, and proposes a targeted fix. | Troubleshooting broken production or sandbox flows in seconds instead of clicking through every box. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [3.1](01-discover-environment-and-connectors.md) | Discover Environment, Connections & Operations | ~5 min | `power-automate` (`/route-environments`, `/browse-flows`) |
| [3.2](02-build-and-publish-escalation-flow.md) | Build, Validate & Publish an Escalation Flow | ~10 min | `power-automate` (`/create-flow`) |
| [3.3](03-test-surgical-edit-and-backups.md) | Run-and-Wait Test, Surgical Edit & Backups | ~10 min | `power-automate` (`/manage-flows`, `edit_flow`) |
| [3.4](04-break-diagnose-and-repair-flow.md) | Break It, Diagnose Root Cause & Repair | ~10 min | `power-automate` (`/debug-flow`, `/diagnose-flow`) |

---

Open **[Lab 3.1 — Discover Environment, Connections & Operations](01-discover-environment-and-connectors.md)** to begin.
