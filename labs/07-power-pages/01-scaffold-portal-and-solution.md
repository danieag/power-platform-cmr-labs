# Lab 7.1 — Scaffold SPA Portal & Package in Solution

> **Section:** 7 · Power Pages | **Time:** ~15 min | **Track:** Extended | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `power-pages` (`/create-site`, `/setup-solution`), `power-platform-router`

## Goal

Use `/create-site` to scaffold and visually design a polished **React SPA**
external portal (**Contoso Vendor & Service Portal**) under
`workspaces/contoso-service-portal` with live browser preview, and associate it
with your existing unmanaged solution `<YOUR_SOLUTION_NAME>` using
`/setup-solution`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **SPA discovery & live preview (`power-pages` `/create-site`):** Launches a React SPA dev server early with `public/scaffold-status.json`, builds all 3 pages with per-page Git checkpoints, and runs a Playwright visual critique pass.
2. **Solution alignment (`/setup-solution`):** Registers the Power Pages code site against your existing publisher (`<YOUR_PREFIX>`) and unmanaged solution `<YOUR_SOLUTION_NAME>` instead of creating a duplicate solution.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 7.1` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (using power-platform-router if installed, or my active CLI/MCP/custom environment setup), then use the power-pages /create-site skill to create a new React SPA Power Pages code site named "Contoso Service Portal" in workspaces/contoso-service-portal.

Requirements:
1. Target audience: External service partners and site coordinators who check equipment warranty/service status and submit maintenance requests.
2. Pages:
   - Home: clean executive landing overview with live service metrics and quick call-to-action.
   - Equipment Status: searchable list of equipment assets with condition indicators and site filtering.
   - Service Requests: list + detail view with a "Submit Service Request" form (we will wire live Dataverse Web API in Lab 7.2).
3. Follow the SPA live-preview & design critique workflow with git checkpoints per page/component.
4. Once scaffolded, use /setup-solution to ensure the site targets my existing publisher (<YOUR_PREFIX>) and unmanaged solution <YOUR_SOLUTION_NAME> (do not create a separate duplicate solution).
```

## What to Expect & Approvals

- `/create-site` launches a local dev server early with a live progress loader (`public/scaffold-status.json`), walks you through design/aesthetic confirmation, commits each page/component cleanly, and performs a Playwright visual critique pass.
- Supported SPA frameworks in `/create-site` are React, Vue, Angular, and Astro (not Next.js/Nuxt/SvelteKit).

## Verify It Worked

- [ ] `workspaces/contoso-service-portal/powerpages.config.json` exists.
- [ ] All three portal pages render cleanly in the local preview with responsive layout and no broken images.
- [ ] `/setup-solution` confirmed targeting existing solution `<YOUR_SOLUTION_NAME>`.

## Troubleshooting

- **Missing terminal prompt while looking at browser preview:** The scaffold loader raises a pulsing banner whenever `awaitingInput: true` — switch back to Copilot/Claude to answer the discovery/plan question.

## Next Step

- Continue to **[Lab 7.2 — Web Roles, Dataverse Web API & Permission Grading](02-webroles-webapi-and-permission-audit.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
