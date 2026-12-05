# Lab 6.4 — Sharing (`play` vs. `edit`), Cloning Existing Apps, Share Links & Ownership

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~12 min | **Track:** Extended | **Mode:** Standalone or Linked
> **Plugins & Skills:** `copilot-managed-runtime` (`/share`, `/share-link`, `/list-apps`, `/dev`, `/play`, `/deploy`), `ms` CLI (`clone`, `info`, `admin`)

## Goal

Master **every collaboration and sharing model** in Copilot Managed Runtime:
1. Inspect your accessible app catalog (`ms app list --permission edit` & `ms app info`).
2. Share an app with named colleagues for **Play** access vs. **Edit** access (and see how `edit` grants platform-managed Git access while staying completely independent from `play`).
3. **Hands-on "Connect to an Existing App" drill (`ms app clone`):** Practice the exact workflow a developer uses to take over or collaborate on an existing CMR app (including apps originally built in **Copilot Cowork** or **Copilot Studio**!) — finding its App ID, cloning into a clean folder, running `ms app dev`, making an edit on a branch, previewing, and deploying!
4. Create, inspect, and revoke a tenant-wide JIT **Share Link** (`/share-link`) and review admin ownership transfer (`ms admin add/remove owner`).

## How It Works (Step-by-Step & Skills Breakdown)

1. **Inventory & metadata inspection (`/list-apps` + `ms app info`):** Lists all apps you have `edit` or `play` permission to across your tenant and retrieves exact `appId`, `environmentId`, and Git repository metadata.
2. **Named sharing (`play` vs. `edit` via `/share`):** Demonstrates `ms app share <email>` (default `play`) vs. `ms app share <email> --access edit` (which grants platform-managed Git push/clone access too!), verifying with `ms app share list --access edit` and showing how `ms app unshare --access edit` leaves `play` access untouched.
3. **Collaborating on an existing CMR app (`ms app clone`):** Clones **Technician Shift Workbench** by `--app <app-id>` into a fresh collaborator directory (`workspaces/shift-workbench-collab`), installs dependencies (`npm install`), launches `ms app dev`, pushes a small edit from the clone, previews it, and proves how `git pull` syncs both workspaces.
4. **Revocable org-wide Share Links (`/share-link`):** Creates a *People in your organization* JIT redemption link (`Microsoft App Reader`), inspects redeemers via `ms app share link list`, and cleanly revokes it (`ms app share link revoke` — which also strips role assignments from prior redeemers!).

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (`Run Lab 6.4` also works as a shortcut).

### Prompt 1 — Inspect Inventory, Named Sharing (`play` vs. `edit`) & Revocable Share Links

```text
Inside workspaces/technician-shift-workbench, walk me through Copilot Managed Runtime's sharing and access controls step by step (ALWAYS ask explicit confirmation before modifying any shares or creating/revoking links):

1. Use `/list-apps` (`ms app list --permission edit --json` and `ms app info --json`) to show my App ID (`appId`), environment, play URL, and current sharing state (`ms app share list --access play` and `ms app share list --access edit`).
2. Explain the difference between:
   - Named Play access (`ms app share <email>` — run only; app sharing ≠ data sharing!)
   - Named Edit access (`ms app share <email> --access edit` — grants contribute + platform-managed Git access, independent from `play`; for GitHub-backed apps, GitHub repo permissions are granted separately)
   - Tenant-wide JIT Share Links (`/share-link`)
   - Admin ownership transfer (`ms admin add owner` / `ms admin remove owner --app <appId>` for offboarding)
3. Ask me if I have a test colleague email (or security group) in my lab tenant to practice named `/share` (`--access play` and/or `--access edit`, followed by `ms app share list` and optional `unshare`). If I don't have a second account handy, skip named sharing cleanly and show the exact commands.
4. Use `/share-link`: ask my approval to run `ms app share link create`, list active links with `ms app share link list`, and then ask my approval to revoke that test link via `ms app share link revoke --link-id <id> --force` so tenant-wide sharing stays tidy.
```

### Prompt 2 — Connect to an Existing CMR App & Edit It (`ms app clone` Collaboration Drill)

```text
Let's practice the exact workflow a developer uses to connect to an existing CMR app (whether shared by a teammate with `--access edit`, or created in Copilot Cowork / Copilot Studio!) and iterate on it safely:

1. From the repo root, run `ms app list --permission edit` to locate the App ID (`<appId>`) of "Technician Shift Workbench" (or ask me if I want to clone a different existing CMR app I built in Cowork / Copilot Studio instead!).
2. Clone the existing platform-managed Git app into a brand-new folder `workspaces/shift-workbench-collab` using:
   `ms app clone --app <appId> workspaces/shift-workbench-collab`
   (Note: `ms app clone` configures Git Credential Manager automatically; on macOS if libcurl rejects TLS 1.3, retry with `GIT_SSL_VERSION=`).
3. Inside `workspaces/shift-workbench-collab`, run `npm install` and start `ms app dev` (/dev) to verify the cloned app runs locally in the App Player with all connectors intact.
4. Make one small, safe visual addition (for example, a "Last synced from clone" footer stamp) on a new branch `feat/collab-test`, commit & push, open its cloud Preview URL (`ms app play --mode preview --branch feat/collab-test --no-browser`), and ask whether I want to merge & `/deploy` it live or discard the test branch and remove the temporary `workspaces/shift-workbench-collab` folder.
```

## What to Expect & Approvals

- **Every ACL change asks approval first:** `/share` and `/share-link` always display the exact principals or link IDs and wait for your explicit confirmation before mutating permissions.
- **Remember the golden rule — App sharing ≠ data sharing:** Sharing **Technician Shift Workbench** lets colleagues open the app UI, while Dataverse (`<YOUR_ENV_ALIAS>`), Outlook, Teams, and Office 365 Users still enforce each user's own Entra ID permissions (unless you use a Shared Connection or **Fabric BaaS** from Lab 6.6!).
- **Collaborating on Cowork / Copilot Studio apps:** Apps created in Copilot Cowork or Copilot Studio are native Git-backed CMR apps too — once the maker grants you `--access edit`, the exact `ms app list --permission edit` → `ms app clone --app <guid>` workflow in Prompt 2 lets you pull them straight into VS Code or GitHub Copilot!
- **GitHub-backed apps difference:** If an app uses `--repo <github-url>`, `ms app clone` does not apply — collaborators get repo access in GitHub and use standard `git clone <url>`.

## Verify It Worked

- [ ] `ms app list --permission edit` and `ms app info` surfaced your App ID and edit-access catalog cleanly.
- [ ] You tested `/share-link` end to end (`create` → `list` → `revoke`) and optionally practiced named `/share` (`play` / `edit`).
- [ ] `ms app clone --app <appId> workspaces/shift-workbench-collab` cloned the existing app, installed packages, and ran cleanly via `ms app dev` + branch cloud preview!

## Troubleshooting

- **Colleague can open the app but sees a Dataverse 403 / empty grid:** App sharing grants access to the CMR app, not Dataverse security roles — assign them a Dataverse Security Role in `<YOUR_ENV_ALIAS>` (such as the custom role from Lab 1.5!) or ensure they are in the environment's Entra security group.
- **Guest (B2B) user can't open the app even when guest sharing is On:** Known platform limitation — B2B guest users cannot currently open CMR apps.
- **`ms app clone` fails on macOS with a libcurl TLS 1.3 error:** Run `GIT_SSL_VERSION= ms app clone --app <app-id>` (setting `GIT_SSL_VERSION` to an empty string overrides the CLI's explicit TLS 1.3 flag while keeping encryption on).
- **`ms admin add owner` didn't update the Owner column in M365 Admin Center:** Known UI limitation — ownership access *does* transfer immediately for Git and maintenance, even though MAC `All apps` currently keeps showing the original creator.

## Next Step

- Continue to **[Lab 6.5 — Bring an Existing Web App (`/init-app`), Troubleshooting & Safe Cleanup](05-init-existing-app-troubleshoot-and-cleanup.md)** — learn how to onboard an existing non-CMR React/Vite app without overwriting its code!
