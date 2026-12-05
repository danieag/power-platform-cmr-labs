# Lab 6.6 — Optional: App-Owned Backends — Fabric BaaS (Ignite Preview) & Built-in App State

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~10–15 min (pick any) | **Track:** Extended | **Mode:** Optional Bonus (Pick Any)
> **Plugins & Skills:** `copilot-managed-runtime` (`/add-backend`, `/state`, `/dev`), `ms` CLI (`feature`)

## Goal

Give **Technician Shift Workbench** its own **app-owned persistent database**
without provisioning Azure SQL or adding custom Dataverse tables! Try **either
or both** of CMR's native persistence capabilities:
1. **Option 1 — Fabric Backend-as-a-Service (Ignite Public Preview, `/add-backend`):** Scaffold a managed relational database using `ms app add backend --provider fabric` (Rayfin 2.x, TypeScript entities in `rayfin/data/`, `@microsoft/cmr-apps/rayfin`) where **sharing the app automatically shares database permissions with those same users!**
2. **Option 2 — Built-in App State (Experimental, `/state`):** Test CMR's host-authenticated NoSQL store (`ms project state`) with `devMode: 'localGateway'`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Fabric BaaS (`copilot-managed-runtime` `/add-backend`):** Verifies CLI/SDK `>=1.0.0`, checks `ms feature status --name fabric --json`, runs `ms app add backend --provider fabric --json` (which validates your environment's **Allow Backend as a Service (Fabric) for Copilot Managed Runtime** admin rule live!), installs Rayfin `^2.0.0` dependencies, models a `ShiftHandoffLog` entity under `rayfin/data/`, initializes through `@microsoft/cmr-apps/rayfin` (`initializeRayfin()`), and waits for `rayfin/rayfin.yml` before running `ms app dev`.
2. **Built-in App State (`copilot-managed-runtime` `/state`):** Runs the mandatory signed-in feature gate (`ms feature status --name state --json`), defines a typed `ShiftCheckItem` collection via `ms project state` CLI commands (never hand-editing schema JSON), generates the typed client (`ms project state generate-code`), enables `copilotManagedRuntime({ devMode: 'localGateway' })`, and verifies persistence across browser reloads.

## Copy Prompt

> **How to run:** This chapter is **100% optional** — pick Option 1 (Fabric BaaS), Option 2 (App State), or both! Both options check your environment's live feature/admin gates first and stop cleanly without breaking your app if a preview toggle isn't enabled yet in your tenant.

### Option 1 — Add a Managed Relational Database with Fabric BaaS (Ignite Preview, `/add-backend`)

Scaffold a Rayfin 2.x Fabric database backend directly inside **Technician Shift Workbench** so shift checklists and handoff logs persist natively — and auto-share with everyone who has app access.

```text
Inside workspaces/technician-shift-workbench, use the copilot-managed-runtime `/add-backend` skill to add an Ignite Preview Fabric Backend-as-a-Service database:

1. Check prerequisites and feature gate first:
   - Confirm `@microsoft/cmr-cli` >= 1.0.0, `@microsoft/cmr-apps` >= 1.0.0, and `ms.config.json` has `"repoType": "native"` (note: external GitHub repos currently block sharing with Fabric BaaS per GitHub Issue #45!).
   - Run `ms feature status --name fabric --json` and `ms app add backend --help` to confirm the `fabric` provider is available.
2. Ask my confirmation, then run `ms app add backend --provider fabric --json`.
   - If the environment admin rule "Allow Backend as a Service (Fabric) for Copilot Managed Runtime" is Off (exitCode: 4), STOP cleanly, report the exact message, and show me where an admin enables it in Microsoft 365 Admin Center (`Apps > Settings > Environment groups > <group> > Allow Backend as a Service (Fabric)` — plus the Power BI Pro / PPU / Fabric Free + Copilot Credits prerequisite).
3. If scaffolding succeeds:
   - Run `npm install` to install the Rayfin `^2.0.0` dependencies and verify `rayfin/rayfin.yml` is in place BEFORE starting `ms app dev`.
   - Define a typed `ShiftHandoffLog` entity under `rayfin/data/` (fields: `shiftName`, `siteCode`, `assetTag`, `summary`, `severity`, `completed`, `createdBy`) initialized via the host-backed `@microsoft/cmr-apps/rayfin` helper (`initializeRayfin()`).
   - Wire the "Shift Checklist & Handoff Notes" tab to create, toggle, and list live `ShiftHandoffLog` records while preserving all existing Dataverse and M365 features.
   - Run `npm run build`, launch `ms app dev`, and print my Local App Player URL so I can verify persistence across page refreshes (`F5`)!
```

### Option 2 — Built-in NoSQL App State & Local Gateway (Experimental, `/state`)

Test CMR's lightweight built-in NoSQL store (`ms project state`) with `devMode: 'localGateway'`.

```text
Inside workspaces/technician-shift-workbench, use the copilot-managed-runtime `/state` skill:

1. Verify `ms auth status` first, then run `ms feature status --name state --json`.
2. If `feature.enabled` is `true`:
   - Use `ms project state` CLI commands ONLY (never edit state schema JSON by hand) to define a typed `ShiftCheckItem` collection with fields: `title` (string), `siteCode` (string), `assetTag` (string), `completed` (boolean), and `handoffNote` (string).
   - Run `ms project state generate-code` to produce the typed TypeScript state client.
   - Ensure `@microsoft/cmr-apps-vite-plugin@^1.0.0` is installed and update `vite.config.ts` to pass `devMode: 'localGateway'` to `copilotManagedRuntime(...)`.
   - Wire the Shift Checklist & Handoff Notes UI to create, toggle, and delete persisted `ShiftCheckItem` records (keep existing Dataverse & M365 views intact), run `npm run build`, and restart `ms app dev`.
3. If `feature.enabled` is `false` in my tenant (the current default for Experimental App State), STOP before running any `ms project state` commands, report the feature gate honestly, and summarize how to opt in (`ms feature enable --name state`) or stick with Fabric BaaS / Dataverse / SharePoint instead.
```

## What to Expect & Approvals

- **Fabric BaaS (Option 1) advantages & rules:**
  - **Auto-shared data permissions:** Unlike connectors (where app sharing ≠ data sharing), sharing a Fabric-backed CMR app automatically grants those users access to the app's Fabric database!
  - **Admin & License prerequisites:** Requires **Allow Backend as a Service (Fabric) for Copilot Managed Runtime** enabled on the environment's Environment Group + a Power BI Pro, Power BI PPU, or Fabric Free license + Copilot Credits.
  - **Database-only scope today:** CMR's Fabric integration provides managed relational DB storage (`rayfin/data/`); custom Fabric server Functions (`rayfin functions init`) belong to standalone Fabric Apps today.
  - **Native Git required for sharing (GitHub Issue #45):** Only combine Fabric BaaS with `repoType: "native"` if you plan to share the app — sharing currently fails for GitHub-backed (`--repo <url>`) Fabric apps.
- **Built-in App State (Option 2):** Experimental and disabled by default in CLI v1.1.0; has a separate Preview vs. Live data store and supports file attachments (10 MiB/file, 1 GiB/app — note GitHub Issue #47 regarding relative attachment URI validators if adding attachments).

## Verify It Worked

- [ ] *(Option 1)* `ms app add backend --provider fabric` checked the environment's Fabric rule; if enabled, `rayfin/rayfin.yml` + `ShiftHandoffLog` entity exist, `npm run build` passed, and handoff records persist across `F5` in `ms app dev`.
- [ ] *(Option 2)* `ms feature status --name state --json` was verified while signed in; if enabled, typed state codegen + `devMode: 'localGateway'` persisted `ShiftCheckItem` records across refresh.

## Troubleshooting

- **`ms app add backend --provider fabric` exits with code `4`:** The environment's Environment Group has **Enable Backend as a Service (Fabric)** turned Off (the safe default). Enable it in Microsoft 365 Admin Center (`Apps > Settings > Environment groups`) for your routed group, wait a few minutes for propagation, and re-run Option 1.
- **`ms app dev` fails immediately after adding Fabric backend:** Always finish `npm install` and verify `rayfin/rayfin.yml` exists before starting `ms app dev` (never start Vite in parallel with backend setup).

## Next Step

- Continue exploring optional deep dives in **[Lab 6.7 — AI & Connector Power Pack (Work IQ, Copilot Studio, Power BI ACP & Shared Connections)](07-optional-ai-connectors-and-shared-policies.md)**, or jump to **[Section 7 · Power Pages](../07-power-pages/README.md)**!
