# Lab 6.8 — Optional: Enterprise GitHub Integration & Multi-Environment CI/CD (GitHub Actions)

> **Section:** 6 · Copilot Managed Runtime | **Time:** ~10 min (pick any) | **Track:** Extended | **Mode:** Optional Bonus (Pick Any)
> **Plugins & Skills:** `ms` CLI (`pack`, `git auth refresh`, `--repo`), Official CMR GitHub Actions (`install-ms-cli`, `ms-app-pack`, `ms-app-deploy`)

## Goal

Understand and prepare **enterprise software engineering & multi-environment
ALM** for Copilot Managed Runtime apps — covering both **GitHub Enterprise
Cloud (GHEC) platform-managed builds (`--repo <url>`)** and **Bring-Your-Own-Build
multi-environment CI/CD (`--repo none` + GitHub Actions with an Entra Service
Principal)**, plus hands-on local packaging verification via **`ms app pack`**!

## How It Works (Step-by-Step & Skills Breakdown)

1. **Local packaging & policy verification (`ms app pack`):** Runs `ms app pack` on `workspaces/technician-shift-workbench` to validate your production build and shared-connection `allowedActions` locally, inspecting the staged artifact under `.ms/packed/apps/<appId>/client/`.
2. **GitHub Enterprise Cloud integration (`--repo <url>` + `ms git auth refresh`):** Walks through installing the Microsoft first-party GitHub App (`github.com/marketplace/microsoft-managed-apps` vs. `https://<subdomain>.ghe.com/apps/external-app/microsoft-copilot-managed-runtime`), device-code Entra ↔ GitHub mapping, PR-gated branch previews, and commit-pinned deploys — plus key differences from `native` Git (`git clone` instead of `ms app clone`, separate GitHub repo permissions, and Issue #45 Fabric caveat).
3. **Multi-environment CI/CD (`--repo none` + GitHub Actions):** Generates a production-ready `.github/workflows/deploy-cmr-app.yml` (saved safely inside `workspaces/technician-shift-workbench/` — not modifying this lab repo!) using Microsoft's official `install-ms-cli@v1`, `ms-app-pack@v1`, and `ms-app-deploy@v1` actions with Service Principal auth (covering both Dataverse App Users and non-Dataverse BAP API `EnvironmentAdmin` grants), plus Purview Audit (`519`) & MAC Monitor OTLP Export readiness.

## Copy Prompt

> **How to run:** This chapter is **100% optional** — pick Option 1 (local `ms app pack` + GitHub Actions CI/CD blueprint) and/or Option 2 (GHEC platform-build walkthrough)!

### Option 1 — Local `ms app pack` Verification & Multi-Environment GitHub Actions Workflow (`--repo none`)

Test local CMR packaging right now and generate a clean, reusable Dev → Test → Prod GitHub Actions workflow using Microsoft's official CMR GitHub Actions (`v1`).

```text
Inside workspaces/technician-shift-workbench, help me prepare enterprise CI/CD and verify local packaging (do NOT modify any tracked files in the parent lab repository!):

1. Run `ms app pack` inside `workspaces/technician-shift-workbench` to verify local production bundling and shared-connection `allowedActions` validation, and inspect the generated artifact directory under `.ms/packed/apps/<appId>/client/` (confirming `.ms/` is gitignored).
2. Generate a clean, commented reference CI/CD workflow file at `workspaces/technician-shift-workbench/.github/workflows/deploy-cmr-app.example.yml` demonstrating Microsoft's 3 official GitHub Actions (`microsoft/Copilot-Managed-Runtime/github-actions/install-ms-cli@v1`, `ms-app-pack@v1`, and `ms-app-deploy@v1` on Node 24) with secrets `PP_SP_CLIENT_ID`, `PP_SP_CLIENT_SECRET`, and `PP_SP_TENANT_ID` for multi-environment (`dev` -> `test` -> `prod`) artifact promotion (`repoType: "none"`).
3. Summarize the exact one-time admin checklist required before turning this workflow on in a real enterprise repo:
   - Enabling PPAC **External artifacts in managed apps** on target environments.
   - Granting the Entra Service Principal **System Administrator + System Customizer** (Dataverse environments) OR **EnvironmentAdmin** via the BAP API using the **Enterprise Application's Service Principal Object ID** (non-Dataverse environments — avoiding the common `400 Principal not found` App Registration Object ID trap!).
   - Monitoring deployments via Microsoft Purview (`CopilotManagedRuntime`, Record Type `519`) and MAC Monitor's OTLP Metrics Export API.
```

### Option 2 — GitHub Enterprise Cloud (GHEC) Platform Builds (`--repo <url>`) Walkthrough

Have an organization-owned **GitHub Enterprise Cloud** repository and want PR reviews + branch protection *with* CMR cloud Preview URLs?

```text
Prepare a tailored step-by-step setup guide (and run read-only `ms git --help` / `ms app create --help` verification) for binding a CMR app to a GitHub Enterprise Cloud (GHEC) organization repository (`--repo <url>`):

1. Contrast `repoType: "native"` vs. `repoType: "github"` vs. `repoType: "none"` (including the fact that `repoType` is immutable after creation, why personal GitHub repos aren't supported, why `git clone` replaces `ms app clone`, and GitHub Issue #45 warning against combining `--repo <url>` with Fabric BaaS if you plan to share the app).
2. Show the exact GitHub App installation URLs for `github.com` vs. `*.ghe.com` data-residency hosts, how `ms git auth refresh --repo <url>` maps Entra ↔ GitHub identities without storing a local GitHub token, and the exact PR-branch → `ms app play --mode preview --commit <sha>` → `ms app deploy --commit <sha>` release loop.
3. Ask if I actually have an empty GHEC org repo ready to test right now; if not, keep this read-only and make zero cloud changes.
```

## What to Expect & Approvals

- **`ms app pack` is 100% local & safe:** It builds your app, validates `allowedActions`, and stages `.ms/packed/` without touching any cloud environment.
- **No accidental secrets:** The example workflow uses GitHub Actions secrets (`${{ secrets.PP_SP_* }}`) and lives inside gitignored `workspaces/technician-shift-workbench/`.

## Verify It Worked

- [ ] *(Option 1)* `ms app pack` succeeded cleanly and staged your client bundle under `.ms/packed/apps/<appId>/client/`, and `deploy-cmr-app.example.yml` uses all three official CMR GitHub Actions (`@v1`).
- [ ] *(Option 2)* You reviewed the exact GHEC GitHub App setup, `ms git auth refresh`, and `native` vs. `github` vs. `none` trade-offs.

## Troubleshooting

- **`External artifact deployment is disabled for this environment` in GitHub Actions:** An admin must enable **External artifacts in managed apps** in PPAC (`Copilot > Settings > Managed apps` or `Manage > Environment groups > Rules`).
- **`400 Principal not found` when assigning `EnvironmentAdmin` on a non-Dataverse environment:** Make sure you used the **Service Principal's Object ID** from **Entra ID → Enterprise applications**, not the **App registration's** Object ID.

## Next Step

- Continue to **[Lab 6.9 — Optional (Ignite Preview): Code-First Copilot Studio Agents with `msagent` CLI](09-optional-msagent-cli-copilot-studio.md)**, or jump to **[Section 7 · Power Pages](../07-power-pages/README.md)**!
