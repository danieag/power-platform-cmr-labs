# Lab 4.2 — Bind Lab Dataverse Tables in Studio

> **Section:** 4 · Canvas Apps | **Time:** ~5 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `canvas-apps` (`/add-data-source`)

## Goal

Add your lab Dataverse tables (`Equipment Asset`, `Service Request`, and
`Site Location`) to **Contoso Field Check-In** using `/add-data-source` —
learning an important real-world Canvas Authoring boundary: data sources are
added interactively in Power Apps Studio and then **verified and inspected via
MCP** (`list_data_sources` + `get_data_source_schema`).

## Copy Prompt

> **Shortcut (inside this repo):** type `Next step` or `Run Lab 4.2`.

```text
Use the canvas-apps /add-data-source skill to guide me in adding my lab Dataverse tables (Equipment Asset, Service Request, and Site Location — prefix <YOUR_PREFIX>) to my open Power Apps Studio session for "Contoso Field Check-In".
Once I confirm I've added them in the Studio Data panel, verify all three tables via list_data_sources and inspect their schemas with get_data_source_schema so they are ready for screen authoring in Lab 4.3.
```

## What to Expect & Approvals

- `/add-data-source` explicitly tells you that coding agents cannot add Canvas App data sources programmatically — it guides you to click **Data → Add data** in your open Studio tab and select **Equipment Assets**, **Service Requests**, and **Site Locations**.
- After you confirm in chat, the skill calls `list_data_sources` and `get_data_source_schema` to confirm exact table & column names directly from your live Studio session.

## Verify It Worked

- [ ] All three tables (`Equipment Assets`, `Service Requests`, `Site Locations`) appear in Power Apps Studio's **Data** panel.
- [ ] `list_data_sources` and `get_data_source_schema` return live metadata for all three tables without errors.

## Troubleshooting

- **New data source doesn't show up in `list_data_sources`:** Save the app (`Ctrl+S`) in Power Apps Studio, wait 3 seconds, and ask the agent to call `sync_canvas` / `list_data_sources` again.
- **Standalone learner without Section 1 tables:** You can skip this chapter and build Lab 4.3 with compact local mock data, or bind the standard `Contacts` / `Accounts` Dataverse tables instead.

## Next Step

- Continue to **[Lab 4.3 — Generate Multi-Screen Field Check-In Experience](03-generate-field-checkin-screens.md)** or type `Next step`.
