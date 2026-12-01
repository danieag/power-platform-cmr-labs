# Lab 2.3 — Command Button, Dynamic HTML Widget & App Branding

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~5 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `model-apps` (`/app-builder` webResources, commands, theme), `power-platform-router`

## Goal

Add three high-impact Model-Driven App customizations to your local
`workspaces/operations-console/app-spec.json` and ship all three in **one
single `--apply --publish`** (~4–5 min total instead of ~10.5 min across two
separate publishes):
1. A **modern command-bar button** (`Flag Needs Service`) on Equipment Asset
   using safe dynamic Choice label lookup (`getOptions()`).
2. A lightweight **dynamic HTML Web Resource widget** (`webResources[]` type
   `"html"` mounted in the sitemap via `$webresource:...`) that queries live
   Dataverse records via `window.parent.Xrm.WebApi` to show real-time fleet
   health numbers.
3. A custom deep-teal **App Header Theme** (`app.theme`).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Modern Command-Bar Button (`commands[]` + JS `webResources[]`):** Declares a small JS handler accepting `primaryControl` and resolving `"Needs Service"` dynamically via `getOptions()` (never hardcoding publisher-specific Choice integers), then attaches it as a `MainTab` button on `<YOUR_PREFIX>_equipmentasset` (~3s actual deploy work).
2. **Dynamic HTML Web Resource (`webResources[]` type `"html"` + `$webresource:` sitemap subarea):** Creates a self-contained dynamic HTML page querying `<YOUR_PREFIX>_equipmentasset` and `<YOUR_PREFIX>_servicerequest` live through `window.parent.Xrm.WebApi.retrieveMultipleRecords` and surfaces it directly in the **Operations** navigation.
3. **App Branding & Single Batched Deploy (`app.theme` + `--apply --publish --verify`):** Adds the deep-teal header theme and deploys all three additions in **one single publish** — avoiding paying `/app-builder`'s ~3.5 min fixed publish floor (`app-shell` + `finalize sitemap` + `PublishXml`) twice!
4. **Comparing HTML Web Resources vs. Generative Pages:** Seeing a classic `$webresource:` HTML widget here sets up the direct contrast with **React 17 + Fluent UI v9 Generative Pages** in Labs 2.4–2.5!

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the prompt below into your AI agent (it updates `app-spec.json` with all three additions, shows the ~10-second dry-run plan for approval, and deploys them in **one single publish**).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the model-apps /app-builder skill to update workspaces/operations-console/app-spec.json and deploy all three additions in ONE single --apply --publish --verify run:

1. Modern command-bar button: add a button on the Equipment Asset Main form (location: MainTab) labeled "Flag Needs Service", backed by a JavaScript web resource whose handler accepts primaryControl, resolves the "Needs Service" Choice option on <YOUR_PREFIX>_status dynamically by label via getOptions() (never hardcoding Choice integers), sets Status to "Needs Service", and saves the record.
2. Dynamic HTML web resource: add a small, self-contained HTML web resource (webResources[] type "html", name: "<YOUR_PREFIX>_fleet_pulse.html") that uses window.parent.Xrm.WebApi.retrieveMultipleRecords to dynamically fetch live <YOUR_PREFIX>_equipmentasset and <YOUR_PREFIX>_servicerequest records and render a clean live KPI card (Total Assets, Average Condition Score, Assets Needing Service, Open Service Requests, and a Refresh button), then mount it under Operations -> Daily Work as a sitemap subarea titled "Live Fleet Pulse" pointing to "$webresource:<YOUR_PREFIX>_fleet_pulse.html".
3. App header theme: add an app theme (app.theme) using a clean deep-teal basePaletteColor (#0E7490).

Show me the live dry-run plan and publish confirmation for approval, then apply, publish, and verify all three additions in "Contoso Operations Console".
```

## What to Expect & Approvals

- **Why batched into one deploy?** `build-model-app.js` enforces full builds on non-page changes (~3.5 min fixed floor for `app-shell`, `finalize sitemap`, and Dataverse `PublishXml`), while the command button (~3s), HTML web resource, and theme (~18s) take only ~21 seconds combined — batching them cuts deploy wait time in half!
- `/app-builder` reuses all existing forms, views, charts, QuickView card, and BPF automatically while adding only the new web resources, command button, sitemap entry, and theme.
- Remember that editing an *existing* web resource later requires explicit `reconcile: "declared"` authorization (`--authorize adopt:webresource:...`), and publishing an `app.theme` publishes all pending changes on the app.

## Verify It Worked

- [ ] Opening any **Equipment Asset** record (e.g., `EQ-1011`) shows **Flag Needs Service** in the modern command bar; clicking it sets Status to `Needs Service` cleanly (feel free to switch it back to `Active` afterward).
- [ ] Clicking **Live Fleet Pulse** in the left navigation renders your dynamic HTML widget with live numbers fetched from Dataverse (12 assets, 8 service requests, live average condition score) and updates when you click **Refresh**.
- [ ] Hard-refreshing (`Ctrl+F5`) displays the deep-teal custom header theme on **Contoso Operations Console**.

## Troubleshooting

- **HTML widget says `Xrm` is undefined:** Confirm the script accesses `window.parent.Xrm.WebApi` (web resources run inside a same-origin iframe hosted by Unified Interface) and includes a graceful fallback error message if opened standalone outside the app.
- **Command button deploys but does nothing when clicked:** Confirm the handler signature accepts `primaryControl` and matches exact lowercase logical name `<YOUR_PREFIX>_status`.

## Next Step

- Continue to **[Lab 2.4 — Create a Data-Bound Generative Page (`/genpage` Create)](04-create-generative-page.md)** — open its Markdown guide to see how modern React 17 + Fluent UI v9 Generative Pages compare to classic HTML web resources.
