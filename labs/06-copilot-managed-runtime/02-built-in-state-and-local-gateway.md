# Lab 6.2 — Built-in App State & Local Gateway Testing

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~10 min | **Track:** Extended | **Mode:** Standalone
> **Plugins & Skills:** `copilot-managed-runtime` (`/state`, `/dev`)

## Goal

Test Copilot Managed Runtime's built-in NoSQL **`/state`** skill: run the
mandatory signed-in feature gate (`ms feature status --name state --json`),
define a typed `ShiftCheckItem` collection via `ms project state` CLI commands,
generate the TypeScript client (`ms project state generate-code`), enable
`devMode: 'localGateway'` in `vite.config.ts`, and verify persistence locally!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Signed-in feature gate (`copilot-managed-runtime` `/state`):** Verifies `ms auth status`, then evaluates `ms feature status --name state --json` (halting cleanly with connector recommendations if disabled in your org).
2. **CLI-driven schema & codegen:** Defines the `ShiftCheckItem` collection exclusively via `ms project state` commands (never hand-editing schema JSON) and runs `ms project state generate-code`.
3. **Local gateway wiring (`vite.config.ts`):** Configures `copilotManagedRuntime({ devMode: 'localGateway' })` via `@microsoft/cmr-apps-vite-plugin@^1.0.0` so built-in NoSQL persistence works locally across browser refreshes.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 6.2` also works as a shortcut).

```text
Inside workspaces/technician-shift-workbench, use the copilot-managed-runtime /state skill:

1. Verify ms auth status first, then run ms feature status --name state --json.
2. If feature.enabled is true:
   - Use ms project state CLI commands (never edit schema JSON by hand) to define a typed "ShiftCheckItem" collection with fields: title (string), siteCode (string), assetTag (string), completed (boolean), and handoffNote (string).
   - Run ms project state generate-code to produce the typed TypeScript state client.
   - Ensure @microsoft/cmr-apps-vite-plugin@^1.0.0 is installed and update vite.config.ts to pass devMode: 'localGateway' to copilotManagedRuntime(...) so state calls work locally.
   - Wire the Shift Checklist & Handoff Notes UI to create, toggle, and delete persisted ShiftCheckItem records, then restart ms app dev.
3. If feature.enabled is false in my tenant, stop before running any ms project state commands, report the feature gate status honestly, and recommend the right connector fallback (such as /add-sharepoint or /add-dataverse in Lab 6.3).
```

## What to Expect & Approvals

- `/state` enforces a strict signed-in JSON feature check before running any `ms project state` commands — if your organization hasn't enabled built-in state yet, the skill tells you honestly instead of guessing workarounds.
- For local testing of built-in state, `copilotManagedRuntime({ devMode: 'localGateway' })` is required in `vite.config.ts`.

## Verify It Worked

- [ ] `ms feature status --name state --json` was checked while signed in.
- [ ] *(If enabled)* Typed state services were generated via `ms project state generate-code`, `vite.config.ts` uses `devMode: 'localGateway'`, and checklist items added in the local App Player **persist across page refresh (`F5`)**.
- [ ] *(If disabled)* The skill halted cleanly and gave a clear connector recommendation without editing state schema JSON manually.

## Troubleshooting

- **`ms feature status` reports disabled when you expect it enabled:** Verify `ms auth status` first — signed-out checks cannot evaluate org-default feature flags.

## Next Step

- Continue to **[Lab 6.3 — Connector Policy Check, Dataverse & M365 Users](03-connect-dataverse-and-m365.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
