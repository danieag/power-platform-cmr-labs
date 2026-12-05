# Lab 6.3 — Git Inner Loop: Branching, App Branding, Cloud Preview, Deploy & Rollback

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~12 min | **Track:** Extended | **Mode:** Standalone or Linked
> **Plugins & Skills:** `copilot-managed-runtime` (`/play`, `/deploy`), `ms` CLI (`set-setting`, `get-settings`, `build-status`)

## Goal

Master Copilot Managed Runtime's **Git-native release workflow** end to end:
customize app settings (`show-header` + custom `iconPath`), work safely on a
Git **feature branch**, push to your platform-managed Git repository (seeing
firsthand that `git push` updates source control & triggers **Secret Scanning**
but **never** alters the live app), validate your branch via a **cloud-hosted
Preview URL** (`ms app play --mode preview --branch ...`), promote to live with
`/deploy`, and practice a real **instant short-SHA rollback** (`ms app deploy
--commit <7-char-sha>`)!

## Lifecycle Diagram & Command Reference

```mermaid
flowchart LR
    A["1. Sign In\nms auth login"] --> B["2. Create or Init\nms app create (new)\nms app init (existing)"]
    B --> C["3. Local Inner Loop\nnpm install + ms app dev\n(+ optional connectors)"]
    C --> D["4. Branch & Push\ngit checkout -b feat/...\ngit push (Secret Scan)"]
    D --> E["5. Cloud Preview\nms app play --mode preview\n(on-demand build)"]
    E -->|Merge to main| F["6. Deploy Live\nms app deploy\n(stable Live URL)"]
    F <-->|"Instant Rollback / Roll Forward\nms app deploy --commit <7-char-sha>\n(Git history stays intact)"| G["Any Earlier Commit\n(V1_SHA / V2_SHA)"]
```

| Stage | Command(s) | What Happens |
| --- | --- | --- |
| **1. Sign in** | `ms auth login` | One-time Entra ID sign-in per machine; every CLI command reuses this identity. |
| **2. Create or Init** | `ms app create <dir>` *(new)* · `ms app init` *(existing)* | Registers the app and links a platform-managed Git repo (`ms.config.json`) without overwriting existing code on `init`. |
| **3. Local Dev Loop** | `npm install` → `ms app dev` | Runs Vite locally with hot reload through the **Local Play** URL (open in your tenant's Edge profile; allow Local Network Access if prompted). |
| **4. Add Data *(opt.)*** | `ms connector list` → `ms app add data-source` | Checks org DLP/ACP policy (`--only-allowed`) and generates typed models & services under `generated/`. |
| **5. Branch & Push** | `git checkout -b feat/...` → `git commit` → `git push` | Uploads commits to the platform Git repo & runs pre-push Secret Scanning. **Does not trigger a build or touch Live.** |
| **6. Cloud Preview** | `ms app play --mode preview [--branch <name>]` | Triggers an on-demand cloud build when opened (shows *Build in progress* → *Build complete / Refresh* or *Build failed*). Optionally pre-warm with `ms app build` or inspect logs via `ms app build-status --commit <sha> --show-log`. |
| **7. Deploy Live** | `ms app deploy` | Promotes a pushed commit to the governed, stable **Live URL** (`https://play.managedapps.cloud.microsoft/apps/<appId>`). |
| **8. Instant Rollback** | `ms app deploy --commit <7-char-sha>` | Re-points Live straight back to any earlier commit (e.g., `V1_SHA`) without deleting or rewriting newer commits in Git history! |

## How It Works (Step-by-Step & Skills Breakdown)

1. **App settings & branding (`ms app get-settings` / `set-setting` + `iconPath`):** Inspects effective settings, demonstrates toggling `--show-header`, and adds a custom PNG/SVG icon via `iconPath` in `ms.config.json` (which appears in `managedapps.cloud.microsoft` after deploy).
2. **Feature branch + Cloud Preview (`/play` → `ms app play --mode preview`):** Creates a branch (`feat/shift-banner-v2`), commits and pushes a visible UI enhancement, and opens the **on-demand cloud Preview URL** (`/branch/feat%2Fshift-banner-v2`) running under real Entra ID, Conditional Access, CSP, and DLP — while leaving production completely untouched!
3. **Secret Scanning safety check:** Explains how native Git blocks leaked credentials pre-push and how `.grs/secrets-allowlist.json` handles documented test-fixture false positives (without ever committing real secrets).
4. **Explicit Production Deploy (`/deploy`) + Short-SHA Rollback Drill:** Merges to `main`, runs `/deploy` (shared-connection `allowedActions` preflight → `npm run build` → Git push → explicit approval → `ms app deploy --commit <sha>`), records `v1` SHA, deploys a quick `v2` badge update, then rolls production instantly back to `v1` using a **7-char short SHA** (`ms app deploy --commit <v1-short-sha>`) and rolls forward again!

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (`Run Lab 6.3` also works as a shortcut).

### Prompt 1 — App Branding, Feature Branch & Cloud Preview (Before Deploying Live!)

```text
Inside workspaces/technician-shift-workbench, walk me through CMR's Git-native branching, branding, and cloud Preview workflow (do NOT deploy to live yet!):

1. Run `ms app get-settings --json` to show my current app settings (e.g., `show-header`). Ask if I want to keep `show-header: true` or toggle it with `ms app set-setting --show-header false`, and add a clean Contoso Equipment icon file under `public/contoso-workbench-icon.png` wired via `"iconPath": "public/contoso-workbench-icon.png"` in `ms.config.json`.
2. Ensure `main` has a clean baseline commit of our Lab 6.2 app and push `main` to `origin` (`git push -u origin main`), recording the baseline 7-character commit SHA (`V1_SHA`).
3. Create and switch to a feature branch `feat/shift-banner-v2`, add a subtle visible "Release v2 · Preview Verified" badge in the Workbench header, verify `npm run build` succeeds (0 errors), commit, and push the branch (`git push -u origin feat/shift-banner-v2`).
4. Use `/play` (`ms app play --mode preview --branch feat/shift-banner-v2 --no-browser`) and check `ms app build-status` to give me the cloud-hosted branch Preview URL (`.../branch/feat%2Fshift-banner-v2`) so I can verify the cloud build before anything goes live!
5. Briefly explain how CMR's native Git pre-push Secret Scanning works (and when `.grs/secrets-allowlist.json` is used for false positives vs. rotating/rewriting history for real secrets).
```

### Prompt 2 — Merge, Production Deploy (`/deploy`) & Instant Short-SHA Rollback Drill

```text
Now that I verified the cloud branch Preview of workspaces/technician-shift-workbench, let's practice CMR's production release and instant rollback workflow:

1. First deploy our baseline `main` commit (`V1_SHA`) using the `/deploy` skill (running the `allowedActions` preflight, `npm run build`, Git status check, and asking my explicit approval before `ms app deploy --commit <V1_SHA>`). Surface the stable live URL (`https://play.managedapps.cloud.microsoft/apps/<appId>`).
2. Next, merge `feat/shift-banner-v2` into `main`, push `main`, record the new 7-character commit SHA (`V2_SHA`), ask my approval, and deploy `V2_SHA` live via `/deploy`.
3. Now demonstrate a real production rollback: ask my explicit approval to revert the live app back to `V1_SHA` using its 7-character short SHA (`ms app deploy --commit <V1_SHA>` — notice how nothing is lost in Git history!), verify the rollback succeeded, and ask whether I want to roll forward back to `V2_SHA` so the latest version stays live.
4. Update `memory-bank.md` with the stable live URL, `V1_SHA`, and `V2_SHA`.
```

## What to Expect & Approvals

- **Pushing never changes live:** `git push` only updates source control. Preview URLs trigger an on-demand cloud build when opened (or via `ms app build`); live production changes **only** when you explicitly approve `ms app deploy`.
- **Dirty-tree protection:** `ms app deploy` (with no flags) targets local `HEAD` and fails with `exitCode: 2` if you have uncommitted changes or unpushed commits (`--force` only skips the warning — it never uploads uncommitted files).
- **Cached live refresh:** Right after redeploying (or rolling back), an open browser tab may initially serve the cached bundle until you click the app's refresh banner or hard-reload (`Ctrl + Shift + R`).
- **Delete/clean up the feature branch** anytime once merged (`git branch -d feat/shift-banner-v2`) — every commit SHA remains addressable forever in `git log`!

## Verify It Worked

- [ ] `ms app get-settings` reported app settings and `iconPath` was added to `ms.config.json`.
- [ ] Opening the branch **Preview URL** (`.../branch/feat%2Fshift-banner-v2`) rendered the `Release v2` badge in the cloud while the live URL was still un-deployed (or on `v1`).
- [ ] `/deploy` deployed `V1_SHA`, then `V2_SHA`, and returned the stable live URL (`https://play.managedapps.cloud.microsoft/apps/<appId>`).
- [ ] Rolling back with `ms app deploy --commit <V1_SHA>` (7-char short SHA) reverted live cleanly without losing `V2_SHA` in Git history!

## Troubleshooting

- **Branch preview shows older build first:** That's normal while the new commit builds on demand! Wait ~30–60s, check `ms app build-status --commit <sha> --show-log`, and press **Refresh** when the banner appears.
- **`SecretsScan` rejected a push:** Never allowlist a real secret — rotate it and remove it from commit history (`git commit --amend` / `git rebase`). For a genuine test-fixture false positive, add an exact `patternId` + `path` + `reason` entry in `.grs/secrets-allowlist.json` (`version: 1`).
- **Git push fails with `RepositorySize` / `FileCount` timeout (GitHub Issue #50):** Verify `node_modules/` and `dist/` are in `.gitignore` and not accidentally tracked in Git (`git ls-files node_modules`), then retry pushing.

## Next Step

- Continue to **[Lab 6.4 — Sharing (`play` vs. `edit`), Cloning Existing Apps, Share Links & Ownership](04-sharing-cloning-and-collaboration.md)** — learn how to share apps safely, grant edit access, and clone & edit an existing CMR app!
