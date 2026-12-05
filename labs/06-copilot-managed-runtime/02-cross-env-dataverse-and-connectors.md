# Lab 6.2 — Cross-Environment Dataverse, M365 Connectors & Policy Preflight

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~12 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-managed-runtime` (`/list-connectors`, `/add-dataverse`, `/add-office365-users`, `/add-office365`, `/add-teams`, `/add-data-source`)

## Goal

Demonstrate one of Copilot Managed Runtime's biggest architectural superpowers:
**hosting environment ≠ data environment**. First run design-time governance
discovery (`/list-connectors` + `ms connector list-actions`) to see exactly
which connectors and operations your org's ACP/DLP policies allow or block.
Then bind your existing **`<YOUR_SOLUTION_NAME>`** Dataverse tables from
**`<YOUR_ENV_ALIAS>`** directly into your Personal-Env Managed App using
`shared_commondataserviceforapps` + **`--dataverse-environment-id <guid>`**,
enrich the header with your live Entra profile & CSP-safe base64 photo via
`/add-office365-users`, and wire an Outlook or Teams shift escalation action!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Design-time DLP/ACP preflight (`/list-connectors`):** Runs `ms connector list` (and `ms connector list-actions`) to inspect Allowed vs. Blocked connectors and blocked escape-hatch actions (e.g., open-ended HTTP requests, Dataverse unbound/bound actions) *before* writing code.
2. **Cross-environment Dataverse binding (`/add-dataverse` → `/add-data-source`):** Uses exact connector ID `shared_commondataserviceforapps` (never legacy `shared_commondataservice`) with `--dataverse-environment-id <env-guid>` to pull live `<YOUR_PREFIX>_equipmentasset`, `<YOUR_PREFIX>_servicerequest`, and `<YOUR_PREFIX>_sitelocation` rows from `<YOUR_ENV_ALIAS>` into your separate CMR hosting environment — running once per table and generating strongly typed clients under `generated/`.
3. **M365 identity & escalation connectors (`/add-office365-users`, `/add-office365` / `/add-teams`):** Wires your Entra display name, job title, manager, and base64 `data:` photo (fully compliant with CMR's default `img-src 'self' data:` CSP) plus an optional one-click Shift Escalation email/message modal.
4. **Shared-connection policy check (`allowedActions`) & live local test:** Verifies `ms.config.json` (confirming `shared_commondataserviceforapps` and zero missing `allowedActions` on any shared connection), builds cleanly, and tests live data inside `ms app dev`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed Lab 6.1 here, the agent prints this pre-filled with your environment, solution, and prefix; `Run Lab 6.2` also works as a shortcut).

```text
Inside workspaces/technician-shift-workbench (resolving <YOUR_ENV_ALIAS>'s exact Dataverse EnvironmentId GUID via power-platform-router if installed, or my active CLI/MCP/custom environment setup), showcase Copilot Managed Runtime's connector governance and cross-environment Dataverse binding:

1. Run `/list-connectors` (`ms connector list` + `ms connector list-actions` on `shared_commondataserviceforapps`, `shared_office365users`, `shared_office365`, and `shared_teams`) and summarize in a concise table:
   - Which connectors are Allowed vs. Blocked by my environment's ACP/DLP policy.
   - Any blocked escape-hatch operations the CLI automatically strips from codegen (such as "Send an HTTP request" or Dataverse unbound actions).
2. Use `/add-office365-users` (`shared_office365users`, action mode) to display my signed-in technician's real display name, job title, department, manager, and avatar photo (rendered as a CSP-safe base64 `data:` URI) in the Workbench header.
3. Use `/add-dataverse` (`shared_commondataserviceforapps` — existing tables only, NEVER create duplicate tables and NEVER use legacy `shared_commondataservice`) with `--dataverse-environment-id <YOUR_ENV_ALIAS-EnvironmentId>` to bind my existing lab tables from <YOUR_SOLUTION_NAME> (running one add command per table, with no `--dataset`):
   - <YOUR_PREFIX>_equipmentasset
   - <YOUR_PREFIX>_servicerequest
   - <YOUR_PREFIX>_sitelocation
   (If table mode hits a known CLI Issue #20 OperationNotFound error in my tenant, cleanly fall back to `--as action` with `--dataverse-environment-id` and note that clearly.)
4. Wire those generated services into the "Field Equipment Snapshot" tab showing:
   - Live KPIs (Assets Needing Service, Open Critical/High Requests, Total Sites).
   - A filterable table/card list of Equipment Assets alongside their linked Site Location and open Service Requests — proving a CMR app hosted in my Personal Developer Environment reads live Dataverse records from <YOUR_ENV_ALIAS>!
   - A quick "Log Shift Service Request" action that creates a real record in <YOUR_PREFIX>_servicerequest.
5. Also ask whether I want to add `/add-office365` (Send Shift Handoff Email modal, defaulting To: to my own signed-in email) and/or `/add-teams` (Post Shift Alert to a dynamically chosen Teams channel), and wire whichever I approve.
6. Verify `ms.config.json` (checking all `connectionReferences` and confirming no shared connection is missing `allowedActions`), run `npm run build` (0 errors), restart `ms app dev`, and print my Local App Player URL so I can test the live cross-environment data right now!
```

## What to Expect & Approvals

- **One table per CLI invocation:** `ms app add data-source --connector shared_commondataserviceforapps` currently binds one Dataverse table per command (`--table <logical-name>`), generating typed models & services under `generated/`.
- **First-launch connection consent:** When you reload the Local App Player URL after adding connectors, CMR displays the platform **connection consent dialog** showing the exact permissions each connector can (and cannot) perform. Approve once to stream live data!
- **Schema changes later:** If you ever add a column in Dataverse, run `ms app refresh data-source` to regenerate `generated/` cleanly — never hand-edit files inside `generated/`.

## Verify It Worked

- [ ] `/list-connectors` and `ms connector list-actions` surfaced live ACP/DLP Allowed vs. Blocked status.
- [ ] `generated/` contains strongly typed TypeScript services for `Office365Users` and your lab Dataverse tables (plus Outlook/Teams if approved), and `ms.config.json` points to `shared_commondataserviceforapps`.
- [ ] The Local App Player header shows your real Entra profile, manager, and photo.
- [ ] The **Field Equipment Snapshot** tab displays your live Equipment Assets & Service Requests from `<YOUR_ENV_ALIAS>` even though the app is hosted in your Personal Developer Environment!

## Troubleshooting

- **CMR account is in a different tenant than `<YOUR_ENV_ALIAS>`:** Cross-environment Dataverse works across any Dataverse environment **within the same Microsoft Entra tenant**. If you signed `ms auth login` into a different tenant than Section 1, either run `ms auth switch` to match `<YOUR_ENV_ALIAS>`'s tenant, or test standalone with `/add-office365-users` + `/add-sharepoint` / `/add-office365`.
- **`OperationNotFound` on Dataverse table CRUD (GitHub Issue #20):** Use `--connector shared_commondataserviceforapps --as action --dataverse-environment-id <guid> --table <logical>` (or inspect `ListRecordsWithOrganization` / `CreateRecordWithOrganization` in `generated/`).
- **403 in browser DevTools Network tab:** An org ACP or classic DLP policy blocked that operation — inspect with `ms connector list-actions --connector <id>` (see [Knowledge Guide](KNOWLEDGE.md#8-governance-mac-vs-ppac-reality-auditing--licensing)).

## Next Step

- Continue to **[Lab 6.3 — Git Inner Loop: Branching, App Branding, Cloud Preview, Deploy & Rollback](03-git-preview-deploy-and-rollback.md)** — experience CMR's Git-native branching, cloud Preview URLs, production deploy, and instant short-SHA rollback!
