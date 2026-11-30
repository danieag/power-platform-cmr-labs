# Lab 6.4 — Git Sync, Cloud Deploy, Play & Share Links

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~10 min | **Track:** Extended | **Mode:** Standalone or Linked
> **Plugins & Skills:** `copilot-managed-runtime` (`/deploy`, `/play`, `/share`, `/share-link`, `/list-apps`)

## Goal

Ship **Technician Shift Workbench** to the cloud with `/deploy` (including
CMR's Git commit & push sync flow), open the cloud-hosted live app with `/play`,
inspect your environment's app catalog with `/list-apps`, and test tenant-wide
JIT share link lifecycle management (`create`, `list`, `revoke`) via
`/share-link`.

## Copy Prompt

> **Shortcut (inside this repo):** type `Next step` or `Run Lab 6.4`.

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

- Section 6 complete! Continue to **[Section 7 · Power Pages](../07-power-pages/README.md)** → **[Lab 7.1 — Scaffold Portal & Solution](../07-power-pages/01-scaffold-portal-and-solution.md)** or type `Next step`.
