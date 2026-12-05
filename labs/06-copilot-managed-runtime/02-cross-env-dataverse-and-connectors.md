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

> **How to run:** Run **Prompt 1** first for connector governance + live Office 365 Users + cross-environment Dataverse (`~8 min`), then optionally run **Prompt 2** to add Outlook Handoff Email and/or Teams Shift Alerts (`~5 min`). Keeping them separate keeps each iteration fast and focused!

### Prompt 1 — Governance Preflight, Office 365 Users & Cross-Environment Dataverse

Inspect live ACP/DLP connector policies, wire your Entra profile + CSP-safe avatar photo, and connect your Personal-Env Managed App directly to live `<YOUR_SOLUTION_NAME>` Dataverse tables in `<YOUR_ENV_ALIAS>`.

```text
Inside workspaces/technician-shift-workbench (using @microsoft/cmr-cli >= 1.1.0 and resolving <YOUR_ENV_ALIAS>'s Dataverse EnvironmentId GUID via power-platform-router if installed, or my active CLI/MCP setup):

1. Run ONE batched governance check using JSON output (`ms connector list --json` + `ms connector list-actions --connector <id> --json` for `shared_commondataserviceforapps`, `shared_office365users`, `shared_office365`, and `shared_teams`), inspecting `.items[]` where `behavior !== "Allow"` (note: CLI v1.1.0 reports `"Block"`, not `"Deny"`). Show a concise table of Allowed vs. Blocked connectors and stripped escape-hatch actions (like `HttpRequest`).
2. Bind Office 365 Users (`ms app add data-source --connector shared_office365users --as action --use-sso --non-interactive`) and display my real display name, job title, department, manager, and avatar photo (converted to a CSP-safe base64 `data:` URI via `UserPhotoMetadata` + `UserPhoto_V2`) in the Workbench header.
3. Bind my 3 existing <YOUR_SOLUTION_NAME> tables from <YOUR_ENV_ALIAS> via `shared_commondataserviceforapps` (NEVER create duplicate tables; NEVER use legacy `shared_commondataservice`), running one command per table with `--as table --use-sso --dataverse-environment-id <YOUR_ENV_ALIAS-EnvironmentId> --table <logical> --non-interactive` (no `--dataset`):
   - <YOUR_PREFIX>_equipmentasset
   - <YOUR_PREFIX>_servicerequest
   - <YOUR_PREFIX>_sitelocation
   (Dataverse services in `generated/services/<Prefix>_*Service.ts` are default exports; use the Choice label maps in `generated/models/<Prefix>_*Model.ts` and unwrap both `data.value` and bare arrays.)
4. Wire those generated services into the "Field Equipment Snapshot" tab:
   - Live KPIs (Assets Needing Service, Open Critical/High Requests, Total Sites).
   - Filterable Equipment Assets cards/list with linked Site Location and open Service Requests count.
   - A compact "+ Log Shift Service Request" modal creating a real row in <YOUR_PREFIX>_servicerequest.
5. Verify `ms.config.json` (confirm `shared_commondataserviceforapps` and zero missing `allowedActions` on any shared connection), run `npm run build` (0 errors), restart `ms app dev`, and print my Local App Player URL.
```

### Prompt 2 *(Optional)* — Add Outlook Handoff Email & Teams Shift Alert

Layer on one-click M365 escalation actions right inside **Technician Shift Workbench** using `/add-office365` and `/add-teams`.

```text
Inside workspaces/technician-shift-workbench, add M365 shift notifications (keeping all existing Dataverse, Office 365 Users, and Shift Checklist features intact):

1. Bind Outlook (`ms app add data-source --connector shared_office365 --as action --use-sso --non-interactive`) and add a "Handoff Email" button + modal calling `Office365OutlookService.SendEmailV2` (defaulting `To:` to my signed-in email and pre-filling a concise shift + open handoff summary).
2. Bind Teams (`ms app add data-source --connector shared_teams --as action --use-sso --non-interactive`) and add a "Teams Alert" button + modal that dynamically discovers Teams (`GetAllTeams`) and channels (`GetChannelsForGroup`) and posts via `PostMessageToConversation('User', 'Channel', { recipient: { groupId, channelId }, messageBody })`.
3. Verify `ms.config.json` (zero missing `allowedActions` on shared connections), run `npm run build` (0 errors), restart `ms app dev`, and print my Local App Player URL.
```

## What to Expect & Approvals

- **One table per CLI invocation:** `ms app add data-source --connector shared_commondataserviceforapps --as table --use-sso --dataverse-environment-id <guid> --table <logical> --non-interactive` works cleanly out of the box in `@microsoft/cmr-cli >= 1.1.0` — run once per table to generate typed default-export services and Choice label maps under `generated/`.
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
