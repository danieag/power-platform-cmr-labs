# Lab 2.2 — Round-Trip Edit: Command Button & App Branding

> **Section:** 2 · Model-Driven Apps & Generative Pages | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `model-apps` (`/app-builder` edit), `power-platform-router`

## Goal

Test `/app-builder`'s **spec round-trip edit lifecycle**: download the live
**Contoso Operations Console** back into its editable App Spec JSON, add a
modern command-bar button (`Mark Needs Service` using safe label lookup via
`getOptions()`, never hardcoded Choice integers) plus custom app header theme
colors, inspect the idempotent dry-run diff, and redeploy cleanly.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Live spec download (`model-apps` `/app-builder` edit):** Downloads the deployed **Contoso Operations Console** back into an editable App Spec JSON so your existing forms, Business Rules, and BPF stay intact.
2. **Modern command-bar action + safe JS web resource:** Adds a **Flag Needs Service** button with a `function(primaryControl)` handler that resolves the Choice integer dynamically via `getOptions()` (never hardcoding publisher-specific option values).
3. **Custom app theme (`app.theme`):** Adds an explicit brand palette to the app header and warns that app publication publishes all pending app customizations together.
4. **Idempotent dry-run & redeploy:** Diffs only the new button, web resource, and theme, then publishes and verifies API state.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 2.2` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the model-apps /app-builder skill to edit my existing "Contoso Operations Console" Model-Driven App (download its live state into an editable App Spec under workspaces/operations-console if needed):

1. Add a modern command-bar button on the Equipment Asset Main form labeled "Flag Needs Service" backed by a JavaScript web resource (taking primaryControl and resolving the "Needs Service" Choice option dynamically by label via getOptions() — never hardcoding Choice integers) that sets Status to "Needs Service" and saves the record.
2. Add an explicit app theme (app.theme) using a clean deep-teal basePaletteColor (#0F6CBD or #0E7490) for the Operations Console header branding.
3. Show me the dry-run build plan and publish confirmation before applying changes, then redeploy and verify the updated app.
```

## What to Expect & Approvals

- `/app-builder` warns you before publishing that app theme publication publishes all pending changes on the app.
- The JavaScript command handler uses `function flagNeedsService(primaryControl)` and resolves Choice values dynamically via `getOptions()`, avoiding publisher-specific integer bugs.
- Existing tables, forms, Business Rules, and Business Process Flows are preserved idempotently without being recreated.

## Verify It Worked

- [ ] Opening any **Equipment Asset** record in **Contoso Operations Console** shows the new **Flag Needs Service** button in the modern command bar.
- [ ] Clicking **Flag Needs Service** on an `Active` asset (e.g., `EQ-1011`) updates its Status to `Needs Service` without JavaScript errors (you can set it back to `Active` afterward).
- [ ] The app header reflects your custom theme palette after refreshing the browser tab.

## Troubleshooting

- **Button deploys but does nothing when clicked:** Inspect the generated JS web resource to confirm the function signature accepts `primaryControl` and matches the exact logical name `<YOUR_PREFIX>_status`. Remember that updating an existing web resource requires explicit `reconcile: "declared"` authorization in `/app-builder`.
- **Theme didn't change visually right away:** Do a hard refresh (`Ctrl+F5`) after verifying `--verify` reports the theme state as `live` (not `pending publish`).

## Next Step

- Continue to **[Lab 2.3 — Create a Data-Bound Generative Page](03-create-generative-page.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
