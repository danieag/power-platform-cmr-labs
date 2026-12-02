# Lab 5.3 — Connections, Outlook, Teams & Generic Connectors

> **Section:** 5 · Power Apps Code Apps | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `code-apps-preview` (`/list-connections`, `/add-datasource`, `/add-office365`, `/add-teams`, `/add-connector`)

## Goal

Showcase the breadth of the `code-apps-preview` connector skills inside
`workspaces/contoso-equipment-codeapp`: inspect existing environment
connections (`/list-connections`), wire **Office 365 Outlook** (`/add-office365`)
and **Microsoft Teams** (`/add-teams`) for real-world escalation actions, and
use the generic **`/add-connector`** fallback (for example **Office 365 Users**
to show the signed-in operator's profile and manager).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Connection discovery (`code-apps-preview` `/list-connections`):** Lists active connections in `<YOUR_ENV_ALIAS>` before wiring new connectors.
2. **Dedicated M365 skills (`/add-office365`, `/add-teams`):** Runs `pa app add data-source` with CLI 1.3+ inline connection support to add Outlook dispatch email and Teams channel escalation UI actions.
3. **Generic connector fallback (`/add-connector` / `/add-datasource`):** Demonstrates adding a connector without a dedicated skill (`shared_office365users`) to display the signed-in operator's profile in the header.
4. **Live Local Play preview (`npm run dev`):** Ensures the local Vite dev server is running (auto-reloading the updated `power.config.json`) and prints the **`Local Play:` URL** so you can test the profile badge, Outlook email modal, and Teams picker live before pushing in Lab 5.5.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 5.3` also works as a shortcut).

```text
Inside workspaces/contoso-equipment-codeapp (environment <YOUR_ENV_ALIAS>), showcase the Code Apps connector skills step by step:

1. Run /list-connections to list existing connections in <YOUR_ENV_ALIAS> (Outlook, Teams, Office 365 Users, SharePoint, Excel, OneDrive, etc.).
2. Use /add-office365 to add the Office 365 Outlook connector (confirming with me before creating any new connection) and add a "Send Dispatch Email" button on each Service Request card that opens a small modal pre-filled with the Site Manager Email, Request Code, Asset Tag, and Issue Summary (defaulting recipient to my own signed-in email for safe lab testing).
3. Use /add-teams to add the Microsoft Teams connector and add an optional "Post Escalation to Teams" button (letting the user pick a channel dynamically rather than hardcoding channel IDs).
4. Use the generic /add-connector skill (or /add-datasource router) to add the "Office 365 Users" connector (shared_office365users) so the app header shows the signed-in technician's real display name, job title, and department.
5. Run npm run build to confirm clean compilation and update memory-bank.md (do NOT push to the hosted app yet).
6. Ensure the local Vite dev server (npm run dev) is running in the background (starting it if not already running) and print the clickable "Local Play" URL so I can immediately preview the operator profile badge, Send Dispatch Email modal, and Teams Escalation picker live inside the Power Apps host.
```

## What to Expect & Approvals

- With `@microsoft/power-apps-cli@^1.3.0`, each `/add-*` skill runs `pa app add data-source --connector <id> --non-interactive` and asks your permission if creating a new connection in `<YOUR_ENV_ALIAS>` is required (opening a browser sign-in if consent is needed).
- Notice how `/add-office365` and `/add-teams` have dedicated first-class skills, while connectors without a dedicated skill (like `shared_office365users`) seamlessly fall back to `/add-connector` (or route through `/add-datasource`)!
- When you refresh (or reopen) the **`Local Play:` URL** after `power.config.json` updates, Power Apps may prompt once to consent to the newly added Outlook, Teams, and Office 365 Users connectors — approve and you can test live right from your local Vite server without running `pa app push`.
- *(Bonus connectors you can also test here if your tenant uses them: `/add-sharepoint`, `/add-excel`, `/add-onedrive`, `/add-azuredevops`.)*

## Verify It Worked

- [ ] `/list-connections` reported your active environment connections cleanly.
- [ ] Generated service files exist in `src/generated/services/` for Outlook, Teams, and Office 365 Users.
- [ ] `npm run build` succeeds with zero TypeScript errors.
- [ ] Refreshing or opening the printed **`Local Play:` URL** shows your real Office 365 profile in the header, plus working **Send Dispatch Email** and **Post Escalation to Teams** modals (still previewing locally — no hosted deploy yet).

## Troubleshooting

- **DLP policy blocks Teams or Outlook in your sandbox:** Skip the blocked connector and keep the allowed ones (for example keep Outlook + Office 365 Users) — this itself is a realistic Power Platform governance check.
- **Browser consent popup during `pa connection create`:** Complete the sign-in in the browser profile for `<YOUR_ENV_ALIAS>`, then confirm in chat so the skill continues.

## Next Step

- Continue to **[Lab 5.4 — AI & Agent Integration: Work IQ & Copilot Studio](04-add-workiq-and-copilot-studio.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
