# Lab 6.10 — Optional: Maker-to-Pro-Dev Handoff — Create in Copilot Studio / Cowork / Code, Edit via `ms` CLI

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~10 min | **Track:** Extended | **Mode:** Optional Bonus (Standalone — No Dataverse Needed!)
> **Plugins & Skills:** `copilot-managed-runtime` (`/list-apps`, `/dev`, `/play`, `/deploy`, `/delete-app`), `ms` CLI (`app list --permission edit`, `app clone`)

## Goal

Experience one of **Copilot Managed Runtime's** most powerful hybrid-development
superpowers: **seamless handoff from a no-code/chat creator experience to
pro-code Git & CLI**.

1. **Create a simple 1-screen app outside the CLI** — using **Copilot Studio → Create apps** *(Preview)*, **Copilot Cowork** *(GA)*, or **Copilot Code** *(Frontier Preview)*.
2. **Discover and clone that exact app into VS Code / GitHub Copilot / CLI** with `ms app list --permission edit` and **`ms app clone --app <app-id>`** — proving that every first-party creation path builds the **exact same Git-backed CMR App** under the hood!
3. **Make a quick, visible pro-code UI edit on a feature branch** (zero Dataverse or connector setup required!), review it live via a **Cloud Preview URL**, then **merge & deploy** straight back to the same live app URL!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Prompt 1 — Create a Starter App in Copilot Studio, Cowork, or Code (2 min in browser):** Use any first-party CMR creation surface (no CLI yet!) to generate a small standalone **Contoso Quick Shift Checklist** app. *(Bonus for workshops: have a teammate create it and share **Edit** access with you!)*
2. **Discover & clone (`ms app list --permission edit` + `ms app clone`):** Back in GitHub Copilot / VS Code / CLI, discover the newly created app by permission, inspect its `appId` and platform-managed Git remote, and clone it into `workspaces/maker-handoff-app`.
3. **Local dev + pro-code UI enhancement on a Git branch (`/dev` + Git):** Run `npm install` and `ms app dev` to verify the maker's app runs locally, create branch `feat/prodev-polish`, and add a crisp UI improvement (for example: a Light/Dark theme toggle, a quick filter pill bar, and a subtle **"Enhanced via CMR CLI"** badge) — no Dataverse tables needed!
4. **Cloud Preview, merge & deploy (`/play` + `/deploy`):** Push the branch, open its **Cloud Preview URL** (`ms app play --mode preview --branch feat/prodev-polish --no-browser`) so the original maker can inspect your change before production is touched, then merge to `main`, deploy live with `/deploy`, and see your pro-code update appear immediately in the original app!

## Copy Prompt

> **How to run:** First spend ~2 minutes creating a simple starter app in **Copilot Studio → Create apps**, **Copilot Cowork**, or **Copilot Code** using **Step 1** below. Once it exists, paste **Step 2** into your AI coding agent (GitHub Copilot Desktop App, VS Code, or CLI)!

### Step 1 — Create a Quick App in Copilot Studio / Cowork / Code (Paste in Browser)

Open **Copilot Studio → Apps / Create apps**, **Copilot Cowork**, or **Copilot Code** (signed into the same tenant as `ms auth status`), and paste this short prompt:

```text
Create a simple, clean 1-screen React web app called "Contoso Quick Shift Checklist" with a short interactive list of 5 sample field-technician shift handoff tasks (title, area, checkbox to mark complete, and a live "X of 5 complete" progress counter). Keep it self-contained with local sample data — no external database or connectors needed.
```

*(Working in pairs? Have Maker A create the app and share **Edit** access with Developer B so Developer B takes over in Step 2!)*

### Step 2 — Discover, Clone, Polish & Redeploy via `ms` CLI (Paste in Your AI Coding Agent)

```text
Walk me through the Maker-to-Pro-Dev handoff workflow in Copilot Managed Runtime — taking over the app I just created in Copilot Studio / Cowork / Code (no Dataverse or connectors needed for this exercise!):

1. Run `/list-apps` (`ms app list --permission edit --json`) to show all CMR apps I have edit access to, and ask me to confirm the exact App ID (`<appId>`) of my newly created "Contoso Quick Shift Checklist" (or any other browser-created CMR app I pick).
2. Clone that app's platform-managed Git repository into a clean folder `workspaces/maker-handoff-app` using:
   `ms app clone workspaces/maker-handoff-app --app <appId>`
   Then inspect its generated project layout (`ms.config.json`, `package.json`, `src/`) and show me that it is the exact same standard React + Vite + CMR structure as a CLI-created app!
3. Inside `workspaces/maker-handoff-app`, run `npm install` and start `/dev` (`ms app dev`) so I can verify the maker-built app runs locally in the Local App Player.
4. Create a feature branch `feat/prodev-polish` and make one clean, clearly visible pro-code UI upgrade (keeping all existing checklist functionality intact):
   - Add a Light / Dark theme toggle in the header,
   - Add quick status filter pills ("All" / "Remaining" / "Completed"), and
   - Add a subtle footer badge reading `Enhanced via CMR CLI · Branch feat/prodev-polish`.
5. Run `npm run build` to verify zero TypeScript/Vite errors, commit & push `feat/prodev-polish`, and open its Cloud Preview URL (`ms app play --mode preview --branch feat/prodev-polish --no-browser`) so I can compare the branch preview side by side with the untouched live app!
6. After my explicit approval, merge `feat/prodev-polish` into `main`, push, and run `/deploy` so the live app updates in place — then give me the live URL (`ms app play --no-browser`) so I can verify the upgrade right inside the original app (and ask whether I want to keep or later clean up this test app with `/delete-app`).
```

## What to Expect & Approvals

- **One runtime, seamless handoff:** Apps built in **Copilot Studio → Create apps**, **Copilot Cowork**, or **Copilot Code** are backed by the same platform-managed Git repo (`ms.config.json` + React + Vite) as CLI-created apps — no export/import or rewrite required!
- **Branch previews protect the maker's live app:** Pushing `feat/prodev-polish` **never** changes the deployed app. The maker can review your exact UI polish at the `--mode preview --branch feat/prodev-polish` URL before you merge and `/deploy`.
- **Optional next step for real enterprise apps:** Once a maker prototype is cloned locally, a pro developer can also wire corporate data at any time using `/add-dataverse` (connecting your `<YOUR_SOLUTION_NAME>` tables from `<YOUR_ENV_ALIAS>`) or `/add-teams` / `/add-office365`!

## Verify It Worked

- [ ] Your app created in Copilot Studio, Cowork, or Code appeared directly in `ms app list --permission edit`.
- [ ] `ms app clone workspaces/maker-handoff-app --app <appId>` cloned the full React + Vite source code and ran locally via `ms app dev`.
- [ ] Your UI upgrade rendered at the Cloud Preview URL (`--mode preview --branch feat/prodev-polish`) while the live URL stayed unchanged.
- [ ] After merging and running `/deploy`, opening the original app URL showed your Light/Dark toggle, filter pills, and CLI footer badge live!

## Troubleshooting

- **My newly created app doesn't appear in `ms app list --permission edit`:** Verify `ms auth status` is signed into the **exact same tenant and user account** you used in Copilot Studio / Cowork / Code (or, if a teammate created it, confirm they granted you **Edit** access — `play` access alone cannot clone).
- **`ms app clone` says the app uses an external repository or has no source control:** `ms app clone` applies to platform-managed (`native`) Git repos. If an app was linked to an external GitHub Enterprise repo (`--repo <url>`), clone it with standard `git clone <url>` instead.
- **macOS libcurl TLS 1.3 error on `ms app clone`:** Retry with `GIT_SSL_VERSION= ms app clone workspaces/maker-handoff-app --app <appId>`.

## Next Step

- **Section 6 · Copilot Managed Runtime complete!** Continue to **[Section 7 · Power Pages](../07-power-pages/README.md)** → **[Lab 7.1 — Scaffold Portal & Solution](../07-power-pages/01-scaffold-portal-and-solution.md)**, or jump to **[Section 8 · Copilot Studio](../08-copilot-studio/README.md)**!
