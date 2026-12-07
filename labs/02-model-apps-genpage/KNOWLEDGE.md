# Model-Driven Apps & Generative Pages — Knowledge & Architecture Guide

Section 2 combines classic metadata-driven **Model-Driven Apps** (`/app-builder`) with custom **React + Fluent UI Generative Pages** (`/genpage`). Spend 2 minutes scanning how the two engines work together — expand **See details** whenever you want the technical deep dive.

## 1. Two Engines in One Plugin (`/app-builder` vs. `/genpage`)

| Engine | Owns | Under the Hood |
| --- | --- | --- |
| **`/app-builder`** (Labs 2.1–2.3 & 2.6 Opt 4) | App shell, sitemap navigation, Main/QuickView forms, views, charts, Business Process Flows, command buttons, HTML web resources, app theme, security roles, AI summaries | Declarative `app-spec.json` compiled & published via `build-model-app.js` |
| **`/genpage`** (Labs 2.4–2.5 & 2.6 Opts 1–3) | Custom interactive **React 17 + Fluent UI v9 + D3.js** pages with live Dataverse CRUD and external connectors | Scaffolds TypeScript (`RuntimeTypes.ts`), builds `.tsx`, and deploys into your solution (`uxagentproject`) |

> [!TIP] Best of Both Worlds
> Let `/app-builder` generate your reliable CRUD forms, views, process bar, and navigation in minutes — then drop `/genpage` pages wherever users need executive KPIs, visual watchlists, external connectors (MSN Weather), or slide-out triage drawers!

## 2. Fast, Safe Iterative Editing (`download-model-app.js` & `--changed-only`)

Every non-page `/app-builder --apply` runs a full app-shell + sitemap + `PublishXml` cycle (~3.5 minutes). Two habits keep Section 2 fast and safe:

> [!IMPORTANT] Always Pull a Fresh Spec Before Editing an Existing App
> Whenever you run `/app-builder` again *after* adding Generative Pages or command buttons (like in Lab 2.6 Options 3 & 4), always start with **`download-model-app.js`** into a fresh folder — reusing an older `app-spec.json` will try to remove your live Generative Pages!

> [!TIP] Batch Non-Page Edits; Fast-Path `.tsx` Page Edits
> Grouping QuickView + BPF into one deploy (Lab 2.2) and Command Button + HTML Widget + Theme into one deploy (Lab 2.3) cuts deploy time in half. Editing a Generative Page's `.tsx` code takes the much faster `--changed-only` path.

## 3. Extending Forms: QuickView Cards, BPFs, Command Buttons & HTML Widgets

- **QuickView Form Card (Lab 2.2):** Displays live read-only columns from a parent lookup record (e.g., Equipment Asset Condition Score & Warranty) right inside the Service Request form — zero custom code!
- **Business Process Flow (Lab 2.2):** Adds the guided 4-stage chevron bar across the top of Service Request (`Log → Triage → Repair → Verify`) backed by its own process table (`<prefix>_contososervicelifecycle`).
- **Modern Command Bar Button + JS Web Resource (Lab 2.3):** Adds one-click actions (e.g., *Flag Needs Service*) directly to the form toolbar.
- **Dynamic HTML Web Resource (Lab 2.3):** Mounts a lightweight standalone HTML/JS page (`$webresource:<prefix>_fleet_pulse.html`) straight into the sitemap querying live Dataverse KPIs.

<details>
<summary>See more: Embedding a Generative Page Inside a Form Tab (Lab 2.6 Option 2)</summary>

Because `/app-builder`'s `forms[].genPages` automation is currently gated, Lab 2.6 Option 2 shows the exact native pattern that works today:
1. Deploy a compact form-only Generative Page solution-only (`--solution <YOUR_SOLUTION_NAME>`, omitting `--add-to-sitemap`) reading `pageInput.recordId` & `pageInput.entityName`.
2. Embed it on a single-component form tab via `MscrmControls.UxAgentControl` (`classid {F9A8A302-114E-466A-B582-6771B2AE0D92}`, static `RefId = <pageId>`) through `dv-metadata` — or click **+ Component → Generative page** in Maker Portal!

</details>

## 4. Generative Pages: Data, External Connectors & Client API Side Panes

Generative Pages aren't isolated static dashboards — they participate directly in Model-Driven App navigation and external connectors:

- **Verified Schema (`RuntimeTypes.ts`):** `/genpage` inspects live Dataverse metadata before generating TSX so column logical names and Choice numbers never mismatch. *(Watch out for virtual lookup `*idname` shadow fields like `<prefix>_sitelocationidname`: TypeScript allows them in `select: [...]`, but Dataverse Web API rejects them at runtime with HTTP 400 — always select `_<lookup>_value` and read `_<lookup>_value@OData.Community.Display.V1.FormattedValue` per `model-apps` DataAPI Rule 12.)*
- **External Connectors (`genpage-connector-builder`):** Binds Power Platform connectors (like **MSN Weather** in Lab 2.6 Option 1) via a Dataverse connection reference recorded in `connectors.json`.
- **Client API Side Panes (`Xrm.Navigation.navigateTo`):** Open any Generative Page in a right-hand 420px drawer from a form command button (`pageType: "generative"`, `target: 2, position: 2`), return data via `setPageOutput({ updated: true })`, and automatically refresh the parent form on close!

<details>
<summary>See more: Custom APIs & Built-In Functions Note</summary>

`/genpage` also supports Dataverse Custom APIs via `actions.json`, though built-in `dataverse-operations` (`WhoAmI`, `RetrieveVersion`) ship Off by default — Labs 2.4–2.5 omit them intentionally so creation stays fast and clean.

</details>

## 5. Built-In App AI Features (`ai-preflight.js`)

Before enabling **Form Fill Assist**, **Natural-Language Grid Search**, **NL Charts**, or tailored **Copilot Row Summaries** (Insight Cards on your forms), `/app-builder` runs read-only **`ai-preflight.js`** to check which AI toggles are turned on in Power Platform Admin Center — skipping disabled toggles gracefully instead of breaking deployment.
