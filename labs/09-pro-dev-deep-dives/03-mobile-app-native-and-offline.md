# Lab 9.3 — Native Mobile App with Camera/QR & Offline Profile

> **Section:** 9 · Pro-Dev & Preview Deep Dives | **Time:** ~25 min | **Track:** Deep Dive *(Private Preview)* | **Mode:** Linked or Standalone
> **Plugins & Skills:** `mobile-app` (`/create-mobile-app`, `/add-dataverse`, `/add-native`, `/setup-offline-profile`, `/preview-offline-scope`), `power-platform-router`

## Goal

Explore the **`mobile-app` plugin** (Expo / React Native / TypeScript for iOS &
Android, Private Preview) using its recommended **Screens-First** build order:
scaffold a native field technician app under `workspaces/contoso-field-mobile`,
add a native **Barcode/QR Asset Tag Scanner** wrapper via `/add-native`, connect
your lab Dataverse tables via `/add-dataverse`, and design + preview a
**Dataverse Mobile Offline Profile** (`/setup-offline-profile` +
`/preview-offline-scope`) so technicians can inspect equipment without cell
signal!

## Prerequisites

- `mobile-app` plugin enabled (Private Preview — requires Node 24 LTS, Azure CLI, Git Bash/WSL on Windows, and Power Apps Mobile Preview for device QR testing).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Screens-first mobile build (`mobile-app` `/create-mobile-app`):** Checks release compatibility (`resolve-mobile-release.js`), plans & renders interactive Expo/React Native screens on sample data first, then transitions to real Dataverse services via `/add-dataverse`.
2. **Release-matched native wrapper (`/add-native`):** Generates a typed camera/QR scanner wrapper under `src/native/` while strictly obeying the fixed-base rule (never running `expo install` or editing `app.config.js`).
3. **Offline design & footprint preview (`/setup-offline-profile` + `/preview-offline-scope`):** Runs the 3-gate Dataverse Mobile Offline Profile wizard and estimates device download size/sync cost read-only before assigning users.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 9.3` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the mobile-app plugin inside a fresh empty folder workspaces/contoso-field-mobile:

1. Start /create-mobile-app using the recommended "Screens first" build order for a native field technician app named "Contoso Field Mobile":
   - Screen 1: Equipment Assets list with search, condition score indicators, and a "Scan Asset Tag" button.
   - Screen 2: Asset Detail & Quick Inspection Check-In (log a new Service Request or update Condition Score).
   - Screen 3: Offline Sync & Queue Status screen.
2. Wire our existing lab Dataverse tables (<YOUR_PREFIX>_equipmentasset, <YOUR_PREFIX>_servicerequest, <YOUR_PREFIX>_sitelocation) via /add-dataverse when transitioning from sample preview to real data.
3. Use /add-native to generate a release-matched camera/QR barcode scanner wrapper under src/native/ (following the skill's hard rule: NEVER run expo install or edit app.config.js / native dependencies directly).
4. Use /setup-offline-profile followed by /preview-offline-scope to design a Mobile Offline Profile for Equipment Asset and Service Request (estimating download size and sync frequency cost before pushing or assigning to users).

Pause at every approval gate (screens, architecture/data model, offline profile) before executing writes.
```

## What to Expect & Approvals

- `/create-mobile-app` checks published template compatibility (`resolve-mobile-release.js`) first; in **Screens-First** mode you see interactive screens on sample data within minutes before connecting real Dataverse services.
- `/add-native` strictly respects the verified native host capability base — it generates typed wrappers under `src/native/` and **never** runs `expo install` or edits `app.config.js`.
- `/setup-offline-profile` uses a 3-gate approval flow to create `mobileofflineprofile` records and `offline-profile.json`, and `/preview-offline-scope` estimates device download footprint read-only before you assign users (`/assign-offline-profile`).

## Verify It Worked

- [ ] Screens preview rendered cleanly (`/preview-screens` or Dev Player QR).
- [ ] `src/native/` contains the typed QR/camera wrapper without mutating `app.config.js`.
- [ ] Dataverse tables were bound cleanly and `/preview-offline-scope` reported an estimated offline download footprint.

## Troubleshooting

- **Private Preview registry or Player mismatch:** `resolve-mobile-release.js` reports clearly when a template version or Dev Player binary requires Private Preview access — treat a `BLOCKED` gate as working safety validation rather than overriding it manually.

## Next Step

- Continue to **[Lab 9.4 — Process Intelligence Investigation](04-process-intelligence-investigation.md)** or wrap up in **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)** — — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
