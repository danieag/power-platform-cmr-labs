# Lab 9.1 — PCF Asset Condition Gauge Control

> **Section:** 9 · Pro-Dev & Preview Deep Dives | **Time:** ~20 min | **Track:** Deep Dive | **Mode:** Linked to Section 2 (Standalone capable)
> **Plugins & Skills:** `pcf` (`/pcf`), `power-platform-router`

## Goal

Exercise the **`pcf` plugin** end to end: run `pcf-doctor.js`, scaffold a
virtual React/Fluent UI v9 field control (**Asset Condition Gauge**, rendering a
0–100 whole-number column as a visual segmented gauge + threshold badge), pass
every manifest/lint/unit-test/build quality gate, deploy via `pac pcf push` into
`<YOUR_SOLUTION_NAME>`, bind it to the **Condition Score** field on your
**Equipment Asset** Main form in **Contoso Operations Console**, and run
`verify` + `inventory`!

## Copy Prompt

> **Shortcut (inside this repo):** type `Run Lab 9.1`.

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the pcf /pcf skill (working directory workspaces/pcf-condition-gauge, with --out as a fresh empty subfolder inside it) to build, verify, and deploy a React virtual PCF field control named "ConditionGaugeControl" (namespace: ContosoLab):

1. Run pcf-doctor.js and check-auth.js --env <EnvironmentUrl> --require-pac first.
2. Design a Whole.None (0-100 integer) field control targeting model-driven apps that renders a clean Fluent UI v9 gauge bar with dynamic status badges (< 50 Critical Red, 50-79 Service Watch Amber, 80-100 Healthy Green) and supports read-only & interactive editing.
3. Show me the rendered pcf-plan.md in Plan Mode for approval before scaffolding.
4. Scaffold from the pinned Microsoft template, implement the control + unit tests, pass every quality gate (manifest lint, host lint, source checks, lint, unit tests, production build).
5. Ask my explicit confirmation before pushing with pac pcf push into solution <YOUR_SOLUTION_NAME> (publisher prefix <YOUR_PREFIX>), then guide binding it to <YOUR_PREFIX>_conditionscore on the Equipment Asset Main form and run verify / inventory checks.
```

## What to Expect & Approvals

- `/pcf` runs interactively in the main loop and enforces strict working-directory hygiene (`--out` must be a brand-new empty directory — session files `pcf-intent.json` and `pcf-plan.md` stay outside `--out`).
- Every push requires explicit `--env` confirmation and passes manifest, host, lint, test, and build gates first.

## Verify It Worked

- [ ] `pcf-doctor.js` and all PCF quality gates (lint, unit tests, production build) passed green.
- [ ] `pac pcf push` deployed `ContosoLab.ConditionGaugeControl` into `<YOUR_ENV_ALIAS>` / `<YOUR_SOLUTION_NAME>`.
- [ ] Opening an **Equipment Asset** form in **Contoso Operations Console** renders the **Condition Score** column with your live interactive gauge control.
- [ ] `verify-pcf.js` / `pcf-inventory.js` confirmed registration cleanly.

## Troubleshooting

- **`--out` refused because directory is non-empty:** Keep `pcf-intent.json` and `pcf-plan.md` in `workspaces/pcf-condition-gauge` and pass `--out workspaces/pcf-condition-gauge/control` (an empty subfolder).

## Next Step

- Continue to **[Lab 9.2 — Codeful MCP Tool & HTML Widget](02-mcp-apps-tool-and-widget.md)** or jump to **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)** — or type `Next step`.
