# Lab 7.4 — Security Review, Deploy, Activate & Runtime Test

> **Section:** 7 · Power Pages | **Time:** ~10 min | **Track:** Extended | **Mode:** Linked
> **Plugins & Skills:** `power-pages` (`/scan-code`, `/security-review`, `/deploy-site`, `/activate-site`, `/test-site`), `power-platform-router`

## Goal

Run the end-to-end production-readiness loop for **Contoso Service Portal**:
static code & dependency security scanning (`/scan-code`, `/security-review`),
PAC CLI deployment (`/deploy-site`), portal activation (`/activate-site`), and
automated Playwright browser crawling & `/_api/` runtime verification
(`/test-site`).

## Copy Prompt

> **Shortcut (inside this repo):** type `Next step` or `Run Lab 7.4`.

```text
Inside workspaces/contoso-service-portal (environment <YOUR_ENV_ALIAS>, solution <YOUR_SOLUTION_NAME>):

1. Run /scan-code (or /security-review) to inspect the React SPA source code, dependencies, and portal configuration for security findings before deploying.
2. Run /deploy-site (with my explicit confirmation before upload or any environment setting change) to build and upload the latest code site to <YOUR_ENV_ALIAS>, ensuring its site components are tracked in <YOUR_SOLUTION_NAME>.
3. If the portal is not yet provisioned/activated, run /activate-site (after my confirmation) to provision the live Power Pages URL.
4. Run /test-site against the live portal URL to crawl pages via Playwright, verify HTTP status codes and /_api/ Web API network responses (pausing for me to sign in via the browser window if authentication is required), and summarize the categorized test report.
```

## What to Expect & Approvals

- `/deploy-site` asks explicit consent before uploading or modifying any environment attachment settings (such as unblocking `.js` web file uploads if needed).
- `/test-site` is strictly **read-only** and never tries to automate your login — if a page requires sign-in, it pauses and asks you to sign in inside the browser window before checking authenticated `/_api/` calls.

## Verify It Worked

- [ ] `/scan-code` / `/security-review` completed with no unresolved critical findings.
- [ ] `/deploy-site` and `/activate-site` succeeded and returned a live Power Pages URL.
- [ ] `/test-site` generated its categorized runtime report confirming pages load and `/_api/` requests succeed.
- [ ] The Power Pages site components appear inside solution `<YOUR_SOLUTION_NAME>`.

## Troubleshooting

- **Upload error during `/deploy-site`:** Invoke the `power-pages` `/diagnose-deployment` skill — it pattern-matches PAC CLI and Dataverse async upload errors automatically!

## Next Step

- Section 7 complete! Continue to **[Section 8 · Copilot Studio](../08-copilot-studio/README.md)** → **[Lab 8.1 — Author the Equipment Desk Agent](../08-copilot-studio/01-author-equipment-desk-agent.md)** or type `Next step`.
