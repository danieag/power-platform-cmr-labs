# Lab 5.6 — Optional UI Polish Studio: Theme Toggle, Charts & Design Skills

> **Section:** 5 · Power Apps Code Apps | **Time:** ~5–15 min (pick any) | **Track:** Extended | **Mode:** Optional Bonus (Pick Any)
> **Plugins & Skills:** `code-apps-preview` (`/deploy`), plus optional frontend design skills (`impeccable` or `design-taste-frontend`)

## Goal

Showcase **why Power Apps Code Apps are a frontend superpower**: because
`workspaces/contoso-equipment-codeapp` is a real **React + Vite + TypeScript**
project wired to strongly typed Dataverse & M365 services, you can iterate
rapidly on UX details — **Light/Dark themes, interactive live-bound charts,
slide-over drawers, CSV export, and design-skill makeovers** — previewing every
change instantly via **`npm run dev` → `Local Play:` URL**, without ever
breaking your underlying Power Platform data bindings.

Run **any one, several, or all** of the optional mini-prompts below in any
order, then optionally re-deploy your polished app into `<YOUR_SOLUTION_NAME>`
with `pa app push --solution-id <solution-guid>`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Pick any bite-sized UI upgrade:** Each mini-prompt below is completely self-contained and strictly preserves `src/generated/`, your 4 Dataverse tables, Outlook/Teams/Office 365 Users connectors, and Work IQ MCP integration.
2. **Instant live preview (`npm run dev` → `Local Play:` URL):** `@microsoft/power-apps-vite` hot-reloads UI edits inside the real Power Apps host against your live Dataverse records so you can visually judge every tweak in seconds.
3. **Optional design-skill composition (`impeccable` / `design-taste-frontend`):** Option 4 demonstrates combining Microsoft's `code-apps-preview` data layer with an optional frontend craft/taste skill (or built-in visual polish if no external design skill is installed) — while keeping 100% of your data, metrics, and actions intact.
4. **Ship when happy (`code-apps-preview` `/deploy`):** Once you love how it looks in `Local Play`, run `npm run build` + `pa app push --solution-id <solution-guid>` to update the hosted app inside `<YOUR_SOLUTION_NAME>`.

## Visual Preview

![Options 1–2 (Before Impeccable) — Light Mode Toggle & Collapsible Fleet Insights Charts (Condition Score by Site + Assets by Status Donut)](../../docs/images/sec05-lab56-light-mode-and-charts-before.png)
![Option 2 — Interactive Cross-Filtering: Clicking 'Needs Service' on the Donut Chart Filters the Equipment Assets Grid Live with One-Click Reset](../../docs/images/sec05-lab56-interactive-chart-filtering.png)
![Option 3 — Slide-Over Asset Inspector Drawer with Computed Warranty Countdown (486 days left), Condition Gauge & Linked Service Requests](../../docs/images/sec05-lab56-asset-inspector-drawer.png)
![Option 4 (After Impeccable Visual Craft Pass) — Unified Hairline-Divided KPI Strip, Flattened Fleet Insights Split, Tabular Numerals & Export CSV](../../docs/images/sec05-lab56-impeccable-polished-light-mode.png)

## Copy Prompt

> **How to run:** This chapter is **100% optional** — pick whichever mini-prompts look fun, copy them one at a time into your AI agent, and preview each change live via your `Local Play:` URL!

### Option 1 — Light & Dark Mode Theme Toggle

Add a clean Sun/Moon theme switcher to the header with `localStorage` persistence and full CSS-variable theming across cards, tables, modals, and the Work IQ drawer.

```text
Inside workspaces/contoso-equipment-codeapp (do NOT modify anything under src/generated/ or remove any existing Dataverse/M365/Work IQ features):

1. Refactor the UI colors in src/index.css and src/App.css onto semantic CSS custom properties supporting both a refined Dark theme (default) and a crisp, high-contrast Light theme (data-theme="light" / "dark" on the root container).
2. Add a sleek Sun/Moon theme toggle button in the top header right beside Refresh, persisting the user's preference in localStorage and respecting prefers-color-scheme on first load.
3. Verify readable contrast across every surface in BOTH themes: KPI cards, Equipment Assets cards, Condition Score progress bars, Status/Priority pills, Service Requests form & table, Dispatch Email & Teams Escalation modals, and the Ask Work IQ slide-out drawer.
4. Run npm run build (zero TypeScript errors), ensure npm run dev is running in the background, and print my clickable "Local Play" URL so I can test toggling Light and Dark mode live.
```

### Option 2 — Interactive Fleet Analytics Charts (Live Dataverse Data)

Add a compact, collapsible **Fleet Insights** chart strip right below the KPI cards — with click-to-filter charts driven directly by your live Dataverse records.

```text
Inside workspaces/contoso-equipment-codeapp (keep all existing Dataverse tables, KPI cards, tabs, CRUD forms, Outlook/Teams modals, and Work IQ panel intact; do NOT edit src/generated/):

1. Add a sleek, collapsible "Fleet Insights" visual strip directly between the top KPI bar and the main tabs, powered directly by the already-loaded Equipment Assets and Service Requests arrays (no extra Dataverse queries needed).
2. Include two clean, responsive visualizations built with lightweight inline SVG (or recharts if preferred) that look sharp in both dark and light mode:
   - "Condition Score by Site" — horizontal bar chart showing each Site Location's average condition score (0–100) with color-coded thresholds and exact value labels. Clicking a site bar filters the Equipment Assets grid to that site!
   - "Assets by Status" — interactive donut/ring chart (Active, Needs Service, Under Repair, Retired) with a center count readout and clickable legend/slices that filter the grid by status, plus a one-click "Clear chart filter" chip when active.
3. Run npm run build (zero TypeScript errors), ensure npm run dev is running in the background, and print my clickable "Local Play" URL so I can click the charts and watch the Equipment Assets grid filter live.
```

### Option 3 — Slide-Over Asset Inspector & One-Click CSV Export

Make any equipment card open a rich slide-over detail drawer showing warranty countdown + Service Request history, and add instant browser CSV export for the filtered asset list.

```text
Inside workspaces/contoso-equipment-codeapp (keep all existing features intact and do NOT edit src/generated/):

1. Make each Equipment Asset card clickable (while keeping its "Log Service Request" button independently clickable) to open a smooth slide-over "Asset Inspector" drawer displaying:
   - Asset tag, name, Site Location, Category, Status badge, Purchase Cost, and a computed Warranty Countdown badge (e.g., "Valid · 240 days left", "Expiring Soon", or "Expired").
   - A large Condition Score gauge bar and quick summary stats.
   - All linked Service Requests for that specific asset (filtered from the loaded Service Requests list), plus a "+ Log Service Request for this Asset" button that opens the pre-filled request form.
2. Add a subtle "Export CSV" button in the Equipment Assets filter bar that downloads the currently filtered assets (Asset Tag, Name, Site, Category, Status, Condition Score, Purchase Cost, Warranty Expiry) as contoso-equipment-assets.csv directly in the browser.
3. Run npm run build (zero TypeScript errors), ensure npm run dev is running in the background, and print my clickable "Local Play" URL so I can preview both features live.
```

### Option 4 — Elevated Visual Design Pass (Impeccable / Taste Skill or Built-In Craft Polish)

Use an optional frontend design skill (`impeccable` or `design-taste-frontend`, if installed in your agent — or built-in senior UI craft if not) to give the entire app a cohesive visual upgrade **without losing a single feature, metric, or data binding**.

```text
Inside workspaces/contoso-equipment-codeapp, perform a focused visual design and UX craft upgrade on the UI (src/App.tsx, src/App.css, src/index.css, and any UI components):

- If I have a frontend design skill installed (such as `impeccable`, `design-taste-frontend`, or `emil-design-eng`), load and apply its visual craft principles (clean visual hierarchy, intentional typography, refined surface depth, subtle hover/focus transitions, generous breathing room, and disciplined restraint — avoiding generic AI card clutter). If no external design skill is installed, apply those same high-craft UI design principles directly.
- STRICT FUNCTIONAL PRESERVATION CONTRACT — do NOT remove, rename, or break ANY existing capability or data binding:
  1. Never edit files inside src/generated/ or break any Dataverse/Outlook/Teams/Office 365 Users/Work IQ service calls.
  2. Keep all 4 KPI metrics (Total Assets, Avg Condition Score, Open Requests, Total Estimated Cost), all filters (Search, Site, Category, Status), all tabs (Equipment Assets, Service Requests, Ask Equipment Agent), the Log New Service Request form + inline Status/Cost updates, Send Dispatch Email modal, Post Escalation to Teams modal, Operator profile badge, Ask Work IQ slide-out drawer, and any optional theme toggle / charts / inspector / CSV export already present.
  3. Upgrade visual polish: cohesive typography & tabular numerals on metrics/costs, sharper card hierarchy & badge styling, smooth accessible focus/hover micro-interactions, clean empty/loading skeletons, and responsive polish across desktop and narrower viewports.
- Run npm run build (zero TypeScript errors), ensure npm run dev is running in the background, and print my clickable "Local Play" URL so I can compare the before/after live!
```

### Option 5 — Push Your Polished Upgrades to `<YOUR_SOLUTION_NAME>`

Happy with your preview in `Local Play`? Run this quick deploy prompt to update the hosted **Contoso Equipment Portal** inside `<YOUR_SOLUTION_NAME>`.

```text
Inside workspaces/contoso-equipment-codeapp (environment <YOUR_ENV_ALIAS>, solution <YOUR_SOLUTION_NAME>), use the code-apps-preview /deploy skill to:
1. Run npm run build and verify zero TypeScript or bundler errors.
2. Ask my confirmation, then push my polished UI upgrades to the hosted app inside <YOUR_SOLUTION_NAME> using pa app push --solution-id <solution-guid> (reading solutionId from memory-bank.md).
3. Print the live hosted Power Apps play URL so I can verify the upgraded UI in production!
```

## What to Expect & Approvals

- **No extra connections or permissions required:** Options 1–4 work purely on your React/CSS frontend over the Dataverse, M365, and Work IQ data already loaded in Labs 5.2–5.4.
- **Zero dependency on third-party design skills:** Option 4 automatically leverages `impeccable`, `design-taste-frontend`, or `emil-design-eng` if you have them installed — and gracefully applies high-craft visual design directly if you don't.
- **Safe local iteration:** Every option previews via **`npm run dev` → `Local Play:` URL** first, leaving your hosted app from Lab 5.5 untouched until you explicitly run Option 5 (`pa app push --solution-id <solution-guid>`).

## Verify It Worked

- [ ] Each optional enhancement you ran compiled cleanly with `npm run build` (zero TypeScript errors).
- [ ] Previewing via the **`Local Play:` URL** shows your UI upgrade working live while preserving all 12 Equipment Assets, 8 Service Requests, KPI metrics, CRUD actions, Outlook/Teams modals, and the Ask Work IQ drawer.
- [ ] *(If you ran Option 5)* Opening the hosted Power Apps play URL reflects your polished UI and remains packaged inside `<YOUR_SOLUTION_NAME>`.

## Troubleshooting

- **Charts or theme look off in one mode:** Tell the agent *"Audit contrast and SVG fill/stroke tokens in both `data-theme='light'` and `data-theme='dark'` so labels and gridlines stay crisp in both themes."*
- **Design pass accidentally hid a button or tab:** Remind the agent to diff against your previous `src/App.tsx` (or check `memory-bank.md`) and restore the missing control while keeping the upgraded styling.
- **`Local Play:` shows cached old UI:** Hard-refresh the browser tab (`Ctrl + Shift + R`) or check that `npm run dev` is still running in `workspaces/contoso-equipment-codeapp`.

## Next Step

- **Section 5 · Power Apps Code Apps complete!**
  - Continue into the Extended Tracks: **[Section 6 · Copilot Managed Runtime (Managed Apps)](../06-copilot-managed-runtime/README.md)** → **[Knowledge Guide](../06-copilot-managed-runtime/KNOWLEDGE.md)** & **[Lab 6.1](../06-copilot-managed-runtime/01-prereqs-auth-env-and-scaffold.md)**, OR
  - Jump to **[Section 7 · Power Pages](../07-power-pages/README.md)**, **[Section 8 · Copilot Studio](../08-copilot-studio/README.md)**, **[Section 9 · Pro-Dev Deep Dives](../09-pro-dev-deep-dives/README.md)**, or wrap up with **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)**.
