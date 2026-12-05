# Lab 5.5 — Production Build, Deploy & Cross-App Verification

> **Section:** 5 · Power Apps Code Apps | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `code-apps-preview` (`/deploy`)

## Goal

Use `/deploy` to run a clean production build and push your finished **Contoso
Equipment Portal** Code App into `<YOUR_SOLUTION_NAME>` in `<YOUR_ENV_ALIAS>`,
then prove full end-to-end interoperability by creating a Service Request in
the live Code App and seeing it immediately inside your Section 2 Model-Driven
App, Generative Page, and Section 4 Canvas App!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Build safety gate (`code-apps-preview` `/deploy`):** Reads `memory-bank.md` and `power.config.json`, then runs `npm run build` (halting on any TypeScript error so broken bundles never ship).
2. **Solution-aware production deploy (`pa app push --solution-id <solution-guid>`):** Pushes the finished Code App into `<YOUR_SOLUTION_NAME>` in `<YOUR_ENV_ALIAS>` after your confirmation and returns the live Power Apps play URL.
3. **Cross-app verification:** Confirms the Code App is tracked inside `<YOUR_SOLUTION_NAME>` and that a Service Request created in the live Code App immediately appears in your Section 2 Model-Driven App, Generative Page, and Section 4 Canvas App.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 5.5` also works as a shortcut).

```text
Inside workspaces/contoso-equipment-codeapp (environment <YOUR_ENV_ALIAS>, solution <YOUR_SOLUTION_NAME>), use the code-apps-preview /deploy skill to:
1. Read memory-bank.md and confirm the target app name, environmentId in power.config.json, and solutionId GUID for <YOUR_SOLUTION_NAME>.
2. Run npm run build and verify zero TypeScript or bundler errors (fixing any unused-import TS6133 issues before pushing).
3. Ask my explicit approval to deploy, then run pa app push --solution-id <solution-guid> (keeping the Code App associated with <YOUR_SOLUTION_NAME>) and return the live Power Apps play URL.
4. Confirm "Contoso Equipment Portal" is listed inside solution <YOUR_SOLUTION_NAME> and give me a quick 3-step live verification script to test Dataverse create/read, Outlook/Teams action, and cross-app visibility in "Contoso Operations Console".
```

## What to Expect & Approvals

- `/deploy` never deploys a broken build — it halts on TypeScript errors first.
- Passing `--solution-id <solution-guid>` ensures the Code App stays packaged inside `<YOUR_SOLUTION_NAME>` alongside your tables, Model-Driven App, Generative Page, Flow, and Canvas App.
- This is the step that replaces the Lab 5.1 baseline Vite template on the **hosted** Power Apps play URL (`https://apps.powerapps.com/play/e/<envId>/app/<appId>`) with everything you previewed locally during Labs 5.2–5.4. Once verified on the hosted URL, you can safely stop the background `npm run dev` server.
- After `pa app push` succeeds, open the live hosted play URL in the browser profile signed into `<YOUR_ENV_ALIAS>` and consent to your connected data sources when prompted on first launch.

## Verify It Worked

- [ ] `npm run build` and `pa app push --solution-id <solution-guid>` succeeded cleanly.
- [ ] **Contoso Equipment Portal** appears inside unmanaged solution `<YOUR_SOLUTION_NAME>` in Power Apps Maker Portal.
- [ ] Opening the live Code App play URL displays your 12 seeded Equipment Assets, 8 Service Requests, and your Office 365 user profile in the header.
- [ ] Creating a new Service Request (e.g., `SR-2099 — Code App Live Test`) inside the Code App succeeds and **immediately appears** when you refresh:
  - **Contoso Operations Console** & **Fleet Health & SLA Command Center** (Section 2), and
  - **Contoso Field Check-In** Canvas App (Section 4).
- [ ] Clicking **Send Dispatch Email** sends a real test email to your own address.

## Troubleshooting

- **First-launch connector consent dialog:** Approve Dataverse / Outlook / Teams / Work IQ permissions on the Power Apps player consent screen (normal for first run).
- **Blank screen after deploy:** Open browser DevTools Console (`F12`) to check for missing environment CORS/connector permissions or an uninitialized lookup column, fix locally, and re-run `/deploy`.

## Next Step

- **Want to showcase how flexible Code Apps are?** Try the pick-any **[Lab 5.6 — Optional UI Polish Studio: Theme Toggle, Charts & Design Skills](06-optional-ui-polish-and-design-skills.md)** (Light/Dark toggle, click-to-filter Fleet Insights charts, Asset Inspector + CSV export, and an optional `impeccable` / `design-taste-frontend` visual craft pass!).
- **Or move straight on — Core Apps & Automation Track complete!**
  - Continue into the Extended Tracks: **[Section 6 · Copilot Managed Runtime (Managed Apps)](../06-copilot-managed-runtime/README.md)** → **[Knowledge Guide](../06-copilot-managed-runtime/KNOWLEDGE.md)** & **[Lab 6.1](../06-copilot-managed-runtime/01-prereqs-auth-env-and-scaffold.md)**, OR
  - Jump to **[Section 7 · Power Pages](../07-power-pages/README.md)**, **[Section 8 · Copilot Studio](../08-copilot-studio/README.md)**, **[Section 9 · Pro-Dev Deep Dives](../09-pro-dev-deep-dives/README.md)**, or wrap up with **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
