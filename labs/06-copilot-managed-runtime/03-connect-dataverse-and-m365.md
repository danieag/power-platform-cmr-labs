# Lab 6.3 — Connector Policy Check, Dataverse & M365 Users

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~10 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `copilot-managed-runtime` (`/list-connectors`, `/add-dataverse`, `/add-office365-users`)

## Goal

Inspect organization connector DLP policy right from the CLI with
`/list-connectors`, bind your existing lab Dataverse tables from
`<YOUR_ENV_ALIAS>` via `/add-dataverse` (`api-id=shared_commondataserviceforapps`,
`table` mode), and enrich the workbench header with your Microsoft 365 profile &
manager using `/add-office365-users`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **DLP policy check (`copilot-managed-runtime` `/list-connectors`):** Lists connectors available in your CMR environment alongside org allow/block policy status.
2. **M365 user context (`/add-office365-users`):** Delegates to `/add-data-source` (`shared_office365users`, action mode) to display your signed-in profile and manager.
3. **Existing Dataverse binding (`/add-dataverse`):** Delegates to `/add-data-source` (`shared_commondataserviceforapps`, `table` mode — binding existing lab tables without creating tables) to power the live Equipment Snapshot tab.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 6.3` also works as a shortcut).

```text
Inside workspaces/technician-shift-workbench, use the copilot-managed-runtime connector skills (using power-platform-router if installed, or my active environment setup to resolve <YOUR_ENV_ALIAS>'s EnvironmentId for our existing lab Dataverse tables):

1. Run /list-connectors to inspect available connectors in my CMR environment and confirm which connectors are allowed vs. blocked by organization policy (check Dataverse, Office 365 Users, Teams, Work IQ, Copilot Studio).
2. Use /add-office365-users (shared_office365users, action mode) to display my signed-in technician profile, job title, and manager in the Workbench header.
3. Use /add-dataverse (shared_commondataserviceforapps, table mode — binding existing tables, not creating new ones) to bind <YOUR_PREFIX>_equipmentasset and <YOUR_PREFIX>_servicerequest from <YOUR_ENV_ALIAS> and wire them into the "Field Equipment Snapshot" tab showing assets needing service and open critical requests.
4. Restart ms app dev and confirm the live App Player renders both M365 user details and real Dataverse records cleanly.
```

## What to Expect & Approvals

- Remember: CMR's `/add-dataverse` is a thin wrapper over `/add-data-source` (`shared_commondataserviceforapps`) that binds **existing** Dataverse tables — it never creates new Dataverse tables.
- `/list-connectors` shows org DLP policy status upfront so you never waste time wiring a blocked connector.
- *(Optional extras to explore here: `/add-teams`, `/add-office365`, `/add-sharepoint`, `/add-workiq`, or `/add-mcscopilot`.)*

## Verify It Worked

- [ ] `/list-connectors` reported allowed/blocked connectors in your active CMR environment.
- [ ] The Workbench header shows your live Office 365 profile and manager name.
- [ ] The **Field Equipment Snapshot** tab renders your live Dataverse Equipment Assets & Service Requests from `<YOUR_ENV_ALIAS>`.

## Troubleshooting

- **CMR personal environment is in a different tenant than `<YOUR_ENV_ALIAS>`:** If your CMR account belongs to a different tenant than your Power Platform sandbox, either bind an existing table in the CMR tenant or test `/add-office365-users` + `/add-sharepoint` / `/add-teams` standalone.

## Next Step

- Continue to **[Lab 6.4 — Git Sync, Cloud Deploy, Play & Share Links](04-deploy-play-and-share.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
