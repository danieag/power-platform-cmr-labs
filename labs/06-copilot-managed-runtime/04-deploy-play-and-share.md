# Lab 6.4 — Git Sync, Cloud Deploy, Play & Share Links

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~10 min | **Track:** Extended | **Mode:** Standalone or Linked
> **Plugins & Skills:** `copilot-managed-runtime` (`/deploy`, `/play`, `/share`, `/share-link`, `/list-apps`)

## Goal

Ship **Technician Shift Workbench** to the cloud with `/deploy` (including
CMR's Git commit & push sync flow), open the cloud-hosted live app with `/play`,
inspect your environment's app catalog with `/list-apps`, and test tenant-wide
JIT share link lifecycle management (`create`, `list`, `revoke`) via
`/share-link`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Git sync & cloud deploy (`copilot-managed-runtime` `/deploy`):** Verifies build, commits & pushes changes to Git, asks explicit confirmation, and runs `ms app deploy`.
2. **Live launch & inventory (`/play`, `/list-apps`):** Opens the cloud-hosted app (`ms app play`) and verifies its listing via `ms app list --json`.
3. **JIT share-link lifecycle (`/share-link`):** Demonstrates `ms app share link create`, `list`, and `revoke` (leaving tenant-wide sharing tidy when finished).

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 6.4` also works as a shortcut).

```text
Inside workspaces/technician-shift-workbench, run the full Copilot Managed Runtime release & sharing lifecycle:

1. Use /deploy: verify build cleanly, sync source control (stage, commit, push to remote), ask my explicit confirmation before cloud deployment, and run ms app deploy.
2. Use /play (ms app play) to surface the live cloud-hosted URL so I can verify the deployed app in my browser.
3. Use /list-apps (ms app list --json) to confirm "Technician Shift Workbench" appears in my CMR environment inventory.
4. Use /share-link: ask my confirmation to create a tenant-wide share link (ms app share link create), list active share links (ms app share link list), and then demonstrate revoking that test link (ms app share link revoke) so we leave sharing permissions clean.
```

## What to Expect & Approvals

- `/deploy` enforces a strict sequence: build verification → Git add/commit/push → explicit user confirmation → `ms app deploy`.
- `/share-link` creates tenant-wide JIT-redemption links (recipients automatically receive `Microsoft App Reader` on first open); revoking the test link right afterward is great security hygiene!
- For sharing with specific named colleagues (play or edit access), use `/share` (`ms app share`).

## Verify It Worked

- [ ] `ms app deploy` completed and `/play` opened the cloud-hosted **Technician Shift Workbench**.
- [ ] `ms app list --json` lists the deployed app and its metadata.
- [ ] A share link was created, verified in `ms app share link list`, and cleanly revoked.

## Troubleshooting

- **Git push fails during `/deploy`:** Check Git Credential Manager sign-in (`git push` diagnostics) or run `/troubleshoot` for CMR-specific diagnosis.

## Next Step

- Section 6 complete! Continue to **[Section 7 · Power Pages](../07-power-pages/README.md)** → **[Lab 7.1 — Scaffold Portal & Solution](../07-power-pages/01-scaffold-portal-and-solution.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
