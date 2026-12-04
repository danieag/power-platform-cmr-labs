# Lab 2.6 — Optional Deep Dive: External Connectors, Form-Tab Embeds, Client API Navigation & Copilot Summaries

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~5–15 min (pick any) | **Track:** Extended | **Mode:** Optional Bonus (Pick Any)
> **Plugins & Skills:** `model-apps` (`/genpage`, `genpage-connector-builder`, `/app-builder`), `dataverse` (`dv-metadata`), `power-platform-router`

## Goal

Explore four advanced ways to extend your **Contoso Operations Console** and
**Fleet Health & SLA Command Center** beyond a standalone Dataverse page:

1. **Connect an external Power Platform connector** — show live **MSN Weather** for each Site Location inside your dashboard.
2. **Embed a Generative Page inside a Form tab** — put a live **Asset Pulse** tab directly on the **Equipment Asset** form, linked to the currently open record.
3. **Launch a Generative Page via Client API (`Xrm.Navigation.navigateTo`)** — open a slide-out **Request Triage** side pane from a **Service Request** form button and refresh the form when it closes.
4. **Add Copilot Row Summaries & App AI features** — check environment AI readiness and add tailored Insight Cards to your forms.

Run **any one, several, or all** of these optional prompts!

## Visual Preview

![Option 1 — Live MSN Weather Site Field Weather Card Inside Fleet Health & SLA Command Center](../../docs/images/sec02-lab26-weather-connector.png)
![Options 2 & 4 — Embedded Record-Linked Asset Pulse Form Tab, Form Assist & Custom Copilot Row Summary Card](../../docs/images/sec02-lab26-asset-pulse-tab-and-copilot-summary.png)
![Option 3 — 420px Request Triage Side Pane Launched from Service Request Command Bar via Client API](../../docs/images/sec02-lab26-triage-side-pane.png)

## How It Works (Step-by-Step & Skills Breakdown)

1. **MSN Weather connector (`genpage-connector-builder`):** Discovers or creates a Dataverse connection reference for `shared_msnweather`, writes `connectors.json`, and binds `CurrentWeather` into your Generative Page.
2. **Form-tab embed (`/genpage` + `dv-metadata`):** Creates a record-aware Generative Page reading `pageInput.recordId` & `pageInput.entityName`, then embeds it on a dedicated single-component tab using Dataverse's native `MscrmControls.UxAgentControl` (with a 30-second Maker Portal alternative if preferred).
3. **Client API side pane (`/genpage` + `/app-builder`):** Launches a Generative Page in a right-hand side pane (`target: 2, position: 2`) from a Service Request command-bar button, returning `{ updated: true }` via `setPageOutput()` so the host form refreshes automatically.
4. **Copilot Row Summaries (`ai-preflight.js` + `/app-builder`):** Checks which PPAC AI toggles are enabled and adds custom Insight Card prompts to your tables.

## Copy Prompt

> **How to run:** This chapter is **100% optional** — pick whichever option(s) interest you and paste them one at a time into your AI agent!

### Option 1 — Live Site Weather via External Connector (`shared_msnweather`)

Pull live local weather for each Site Location into your **Fleet Health & SLA Command Center** using the **MSN Weather** connector.

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup). Use model-apps /genpage (Edit flow, working directory workspaces/fleet-command-center) to add live site weather to "Fleet Health & SLA Command Center":

1. Use genpage-connector-builder to bind the MSN Weather connector (shared_msnweather, CurrentWeather operation) via connectors.json — reuse an existing shared_msnweather connection reference if one exists, or create <YOUR_PREFIX>_msnweather in solution <YOUR_SOLUTION_NAME> bound to an existing MSN Weather connection.
2. Read <YOUR_PREFIX>_city from <YOUR_PREFIX>_sitelocation and render a compact "Site Field Weather" Fluent card directly below the KPI strip using Celsius (units: 'C'):
   - Selected site with city: call CurrentWeather and show temperature, conditions, wind, humidity, and a color-coded Field Advisory badge (isolate connector errors to this card).
   - "All Sites" selected: show a short prompt to pick a site for live weather; if a site has no city, show a short fallback note.
3. Keep all existing KPIs, charts, Warranty Watchlist, and inline status actions intact.
4. Show the edit plan for my approval before modifying and redeploying.
```

### Option 2 — Embed a Record-Linked Generative Page in a Form Tab

Build a form-only **Asset Pulse** Generative Page that reads the currently open **Equipment Asset** record and embed it directly as a tab on the **Equipment Asset** form — no extra sitemap entry needed.

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup). Build a compact, form-only Generative Page and embed it as a tab on the Equipment Asset form:

1. Use model-apps /genpage (Create flow, working directory workspaces/asset-pulse-tab, English UI, existing tables only, no connectors or Custom APIs) to build "Asset Pulse" bound to <YOUR_PREFIX>_equipmentasset, <YOUR_PREFIX>_servicerequest, and <YOUR_PREFIX>_sitelocation:
   - Deploy solution-only (--solution <YOUR_SOLUTION_NAME>, omit --add-to-sitemap and --app-id) so it stays off the left navigation and skips an unnecessary app republish.
   - Read the open record from pageInput.recordId and pageInput.entityName (show a simple 1-line message if opened outside a form — no standalone picker needed).
   - Keep the UI compact: 4-card pulse strip (Condition Score gauge, Warranty status, Site Location, Service Request count & spend), linked Service Requests list, and a minimal inline "+ Log Service Request" bar (Title, Priority, Estimated Cost).
2. Using the deployed pageId GUID, use dv-metadata to add a single-component tab named "Asset Pulse" to the Operations Equipment Asset Main form embedding the page via MscrmControls.UxAgentControl (classid {F9A8A302-114E-466A-B582-6771B2AE0D92}, static RefId = <deployed-page-id>), and publish <YOUR_PREFIX>_equipmentasset. (Do not use app-builder's forms[].genPages since the CLI currently blocks automated form embeds.)
3. Show one combined plan (GenPage + FormXML tab) for my approval before deploying and updating the form.
```

### Option 3 — Open a Generative Page as a Side Pane via Client API (`Xrm.Navigation.navigateTo`)

Add a **Triage Side Pane** button to the **Service Request** form that opens a slide-out Generative Page for that record, updates Dataverse, and automatically refreshes the form when closed.

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup). Combine /genpage and /app-builder to launch a form-only Generative Page from a Service Request button via Client API:

1. Use /genpage (Create flow, working directory workspaces/request-triage-pane, English UI, existing tables only, no connectors or Custom APIs) to create a compact page named "Request Triage Pane" bound to <YOUR_PREFIX>_servicerequest and <YOUR_PREFIX>_equipmentasset:
   - Deploy solution-only (--solution <YOUR_SOLUTION_NAME>, omit --add-to-sitemap and --app-id) so it stays off the left navigation.
   - Read the active Service Request from pageInput.recordId (show a simple 1-line message if opened without a recordId).
   - Show the Service Request details alongside the linked asset's Condition Score, Status, and Warranty Expiry, plus a "Mark Triage Complete & Close" button that sets <YOUR_PREFIX>_triagecomplete = true (advancing Open -> In Triage if needed), calls dataApi.setPageOutput({ updated: true }) via the narrow runtime type cast, and closes with Xrm.Navigation.navigateBack().
2. Using the deployed pageId GUID, pull a fresh app spec via `download-model-app.js` into workspaces/operations-console-triage (so all live Generative Pages are preserved — do not reuse an older Lab 2.3 app-spec.json), set solution.uniqueName to "<YOUR_SOLUTION_NAME>", omit unchanged vectorIcon keys on existing entities, add JS web resource <YOUR_PREFIX>_servicerequest_triage_pane.js, and add a MainTab button "Triage Side Pane" on <YOUR_PREFIX>_servicerequest that opens the page in a 420px right-hand side pane:
   Xrm.Navigation.navigateTo({ pageType: "generative", pageId: "<deployed-page-id>", entityName: "<YOUR_PREFIX>_servicerequest", recordId: primaryControl.data.entity.getId().replace(/[{}]/g, "") }, { target: 2, position: 2, width: { value: 420, unit: "px" } })
   and calls primaryControl.data.refresh(false) when result?.returnValue?.updated is true.
   Apply with `build-model-app.js --apply --publish --verify` (existing forms, views, charts, security roles, Lab 2.3's Equipment Asset button, and all Generative Pages stay untouched).
3. Show one combined plan (GenPage + command-bar button) for my approval before applying.
```

### Option 4 — Copilot Row Summaries (Insight Cards) & App AI Features

Check which built-in AI features are enabled in your environment and configure tailored **Copilot Row Summaries** on your **Equipment Asset** and **Service Request** forms.

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup). Use model-apps /app-builder to enable App AI features and Copilot Row Summaries on "Contoso Operations Console":

1. Run ai-preflight.js against <YOUR_ENV_ALIAS> (app <YOUR_PREFIX>_contosooperationsconsole) and report which AI features (Form Fill Assist, NL Grid Search, NL Chart, Copilot Row Summaries) are enabled vs. disabled in this environment.
2. Pull a fresh spec with download-model-app.js into workspaces/operations-console-ai (so all live Generative Pages are included and preserved — do not reuse an older Lab 2.3 app-spec.json), set solution.uniqueName to "<YOUR_SOLUTION_NAME>", omit unchanged vectorIcon keys on existing entities to skip redundant icon re-uploads, and add an ai block enabling appFeatures (formFill: true, nlSearch: true, nlChart: true) plus custom Copilot Row Summaries (summaries.default: "off") on:
   - <YOUR_PREFIX>_equipmentasset: summarize Asset Tag, Status, Condition Score, Warranty Expiry, and Purchase Cost, flagging maintenance or warranty risks in one concise paragraph (no raw GUIDs).
   - <YOUR_PREFIX>_servicerequest: summarize Request Code, Priority, Status, Estimated Cost, and Issue Summary, highlighting urgency and budget impact (no raw GUIDs).
3. Show the preflight report and planned ai block for my approval, then lint and apply with `build-model-app.js --apply --publish --verify`.
```

## What to Expect & Approvals

- **Pacing (~5–10 min per option) & Safe Isolation:** All four options can be run in **any order** without breaking one another — Options 2 & 3 deploy form/side-pane pages solution-only (no `--add-to-sitemap`), and Options 3 & 4 pull a fresh spec via `download-model-app.js` (omitting unchanged `vectorIcon` keys) so live Generative Pages, Lab 2.3's button, and Option 2's form tab are never dropped or halted on `pages-removed`. `/genpage` options typically spend ~5 min in headless discovery/plan-provenance sub-agents before compiling.
- **MSN Weather (Option 1):** No extra license or feature flag required; `genpage-connector-builder` reuses an existing `shared_msnweather` connection reference or creates `<YOUR_PREFIX>_msnweather` in `<YOUR_SOLUTION_NAME>` bound to your existing MSN Weather connection.
- **Form-Tab Embed (Option 2):** Because `/app-builder`'s `forms[].genPages` CLI step is currently blocked (`form-page-embeds-incomplete`), embedding through `dv-metadata` (`MscrmControls.UxAgentControl`) or Power Apps Maker Portal gives you the real native form-tab experience right now.
- **Side Pane Command Bar (Option 3):** Placed on `<YOUR_PREFIX>_servicerequest` (no existing command bar) so it won't conflict with Lab 2.3's `Flag Needs Service` button on `<YOUR_PREFIX>_equipmentasset`.
- **AI Preflight (Option 4):** Read-only check; any AI toggle disabled in Power Platform Admin Center is skipped cleanly with a warning instead of failing deployment.

## Verify It Worked

- [ ] *(Option 1)* Selecting a Site Location (e.g., **Oslo Logistics Hub**) in **Fleet Health & SLA Command Center** shows live **MSN Weather** beside your Dataverse KPIs.
- [ ] *(Option 2)* Opening any **Equipment Asset** record in **Contoso Operations Console** and clicking the **Asset Pulse** tab displays that exact asset's live health, linked Service Requests, and quick-log button.
- [ ] *(Option 3)* Opening a **Service Request** and clicking **Triage Side Pane** slides out **Request Triage Pane** with that record's context; clicking **Mark Triage Complete & Close** saves to Dataverse, closes the pane, and refreshes the form.
- [ ] *(Option 4)* `ai-preflight.js` reported environment AI status and enabled Copilot Row Summaries / app AI settings deployed cleanly.

## Troubleshooting

- **MSN Weather shows no data:** Check that `<YOUR_PREFIX>_city` is filled on the selected `Site Location` record (e.g., `Oslo`, `Amsterdam`, `Hamburg`, `Chicago`, `Stockholm`).
- **Prefer adding the Option 2 Form Tab visually instead of via XML?** Open `make.powerapps.com` → **Solutions → `<YOUR_SOLUTION_NAME>` → Tables → Equipment Asset → Forms → Operations Equipment Asset**, add a tab named **Asset Pulse**, click **+ Component → Generative page**, select **Asset Pulse**, and publish.
- **Want to navigate between two Generative Pages too?** The same `Xrm.Navigation.navigateTo({ pageType: "generative", pageId, data: { siteId } })` API from Option 3 works page-to-page — pass custom IDs inside `data` and read them via `pageInput?.data?.siteId`.

## Next Step

- Section 2 complete! Continue to **[Section 3 · Power Automate](../03-power-automate/README.md)** → **[Lab 3.1 — Discover Environment & Connectors](../03-power-automate/01-discover-environment-and-connectors.md)** — open its Markdown guide to review the steps and copy the full prompt.
