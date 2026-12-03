# Lab 1.4 — FetchXML Analytics & Security Check

> **Section:** 1 · Dataverse | **Time:** ~5 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `dataverse` (`dv-query`, `dv-security`), `power-platform-router`

## Goal

Exercise `dv-query` for real FetchXML aggregations and N:N joins over your new
data, and use `dv-security` to verify your user security role and confirm all
Dataverse components belong cleanly to `<YOUR_SOLUTION_NAME>`.

## How It Works (Step-by-Step & Skills Breakdown)

1. **Server-side FetchXML analytics (`dv-query`):** Runs `client.query.fetchxml()` aggregations (`GROUP BY`, `SUM`, `AVG`, date filtering) directly in Dataverse instead of pulling raw tables client-side.
2. **N:N join read (`dv-query`):** Queries the `Authorized Operators` intersect relationship via FetchXML `link-entity` / `$expand` to list contacts assigned to each equipment asset.
3. **Security & solution audit (`dv-security`):** Checks your current user's security roles and inspects every schema component registered inside `<YOUR_SOLUTION_NAME>`.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 1.4` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the Dataverse dv-query and dv-security skills (read-only) to:
1. Run FetchXML aggregation queries showing:
   - Count of Service Requests and total Estimated Cost grouped by Site Location and Priority.
   - Average Condition Score and asset count grouped by Asset Category.
   - Equipment Assets whose Warranty Expiry is within the next 180 days (or already expired).
2. Query our N:N relationship to list Authorized Operators (Contacts) linked to Equipment Assets.
3. Use dv-security to check my current user's security roles in <YOUR_ENV_ALIAS> and list the solution components currently inside <YOUR_SOLUTION_NAME>.
Present the results as clean summary tables.
```

## What to Expect & Approvals

- All operations in this chapter are **read-only** queries (`client.query.fetchxml()`, `records.list(expand=...)`, or Dataverse MCP / CLI reads).
- Notice how `dv-query` uses **FetchXML** for server-side `GROUP BY` / `AVG` / `SUM` aggregations and link-entity joins (rather than pulling everything client-side or hitting unsupported OData `$apply` limits).

## Verify It Worked

- [ ] You see real grouped metrics matching the seeded records (e.g., Critical requests at Oslo & Amsterdam totaling 3,650, average condition score per category).
- [ ] The N:N join returns your linked Contact(s) on `EQ-1001` / `EQ-1002`.
- [ ] All four tables and their relationships/keys show up inside solution `<YOUR_SOLUTION_NAME>`.

## Troubleshooting

- **FetchXML aggregate error (`AggregateQueryRecordLimit` or missing alias):** Ensure every grouped/aggregated attribute in FetchXML has an explicit `alias` attribute.
- **Empty N:N query result:** Confirm the N:N intersect entity name from Lab 1.2 via metadata before running the link-entity join.

## Next Step

- **Optional Bonus:** Try **[Lab 1.5 — Optional Dataverse Deep Dive: Security Roles, Forms/Views, MCP Q&A, Admin & Managed Export](05-optional-dataverse-deep-dive.md)** to test `dv-security`, `dv-metadata` forms/views, Dataverse MCP Q&A, `dv-admin`, and `dv-solution` managed export.
- **Core Track:** Continue directly to **[Section 2 · Model-Driven Apps & Generative Pages](../02-model-apps-genpage/README.md)** → **[Lab 2.1 — Build the Operations Console](../02-model-apps-genpage/01-build-operations-console.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
