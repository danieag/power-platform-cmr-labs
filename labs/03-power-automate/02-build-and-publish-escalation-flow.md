# Lab 3.2 — Build, Validate & Publish an Escalation Flow

> **Section:** 3 · Power Automate | **Time:** ~10 min | **Track:** Core | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `power-automate` (`/create-flow`), `power-platform-router`

## Goal

Use `/create-flow` to design, validate (`validate_flow` + `preflight_flow`),
create, and publish a modern `OpenApiConnection` cloud flow (**Contoso High-Priority
Service Request Triage**) that queries open High/Critical Service Requests from
Dataverse, formats an escalation summary, and (if an Outlook or Teams connection
is connected) notifies the operator — then ensure the flow is linked into
solution `<YOUR_SOLUTION_NAME>`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Guided flow design (`power-automate` `/create-flow`):** Builds a clean `Button`-triggered flow querying `<YOUR_PREFIX>_servicerequest` (`Estimated Cost > 500`) and composing a structured escalation digest (plus optional Outlook email if connected).
2. **Modern schema enforcement & preflight:** Uses strict `OpenApiConnection` syntax with `$authentication` and `$connections` parameters, then runs `validate_flow` and `preflight_flow` before creating anything.
3. **Safe staged publish:** Creates the flow in `Stopped` state first, publishes via `publish_flow` only after your confirmation, and ensures the flow is added to `<YOUR_SOLUTION_NAME>`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 3.2` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the power-automate /create-flow wizard to create and publish a cloud flow named "Contoso Service Request Escalation Summary":

1. Use a manual Button trigger (so we can trigger and test it on demand immediately in Lab 3.3, and optionally trigger it from Power Pages later) with one optional text input: "SiteCodeFilter" (default empty = all sites).
2. Query my Dataverse table <YOUR_PREFIX>_servicerequest using the verified Microsoft Dataverse OpenApiConnection operation (list rows) to retrieve Service Requests where Estimated Cost is greater than 500 (or top 10 rows sorted by Estimated Cost descending).
3. Use a Compose action to build a clean JSON summary containing totalCount, highestEstimatedCost, and a concise text digest of the matched requests.
4. If I have an active Office 365 Outlook connection in <YOUR_ENV_ALIAS>, ask whether I want to append a "Send an email (V2)" step to my own signed-in address; otherwise keep the flow self-contained with the Compose summary output.
5. Run validate_flow and preflight_flow before creating, show me the flow design for approval, create the flow, publish it after my confirmation, and guide/execute adding the flow to solution <YOUR_SOLUTION_NAME> so it stays tracked with the rest of our lab.
```

## What to Expect & Approvals

- `/create-flow` strictly enforces modern `OpenApiConnection` actions with `$authentication` and `$connections` parameters — it will **never** skip validation or emit legacy `ApiConnection` syntax.
- The flow is created in `Stopped` state first, then enabled via `publish_flow` only after your explicit approval.
- Using a `Button` trigger avoids Premium HTTP trigger licensing friction and guarantees instant, repeatable run-and-wait testing in Lab 3.3.

## Verify It Worked

- [ ] `validate_flow` and `preflight_flow` passed with zero errors.
- [ ] **Contoso Service Request Escalation Summary** exists in `<YOUR_ENV_ALIAS>` in **Started** (`Published`) state.
- [ ] The flow is added to unmanaged solution `<YOUR_SOLUTION_NAME>` (check in Maker Portal → Solutions → `<YOUR_SOLUTION_NAME>` → Cloud flows, or via Dataverse solution components).

## Troubleshooting

- **Missing Dataverse connection:** Use FlowAgent's `pick_or_create_connection` or create one in `make.powerapps.com` → **Connections** → **+ New connection** → **Microsoft Dataverse**, then retry.
- **OData `$filter` column name error:** Double-check the lowercase logical name `<YOUR_PREFIX>_estimatedcost` via `get_operation_details` or `resolve_entity`.

## Next Step

- Continue to **[Lab 3.3 — Test Run, Surgical Edit & Backup Safety](03-test-surgical-edit-and-backups.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
