# Lab 1.2 — Relationships & Alternate Keys

> **Section:** 1 · Dataverse | **Time:** ~10 min | **Track:** Core | **Mode:** Linked
> **Plugins & Skills:** `dataverse` (`dv-metadata`), `power-platform-router`

## Goal

Link the four tables together with **1:N lookups**, add an **N:N relationship**
between `Equipment Asset` and the standard `Contact` table (for authorized
operators), and create **Alternate Keys** on the natural business codes so
Lab 1.3 can run idempotent upserts without creating duplicates.

## How It Works (Step-by-Step & Skills Breakdown)

1. **1:N Lookup creation (`dv-metadata`):** Adds strongly typed lookups (`Category` and `Site Location` on `Equipment Asset`; `Equipment Asset` and `Site Location` on `Service Request`) scoped to `<YOUR_SOLUTION_NAME>`.
2. **N:N relationship (`dv-metadata`):** Links `Equipment Asset` many-to-many with standard `Contact` (`Authorized Operators`) to demonstrate Dataverse intersect tables.
3. **Alternate Keys (`dv-metadata`):** Creates unique natural-key indexes (`categorycode`, `sitecode`, `assettag`, `requestcode`) and polls until Dataverse's async index job reaches **`Active`** status.
4. **Case-sensitive Navigation Property capture:** Prints exact mixed-case `ReferencingEntityNavigationPropertyName` values from `$metadata` so downstream OData `@odata.bind` and `$expand` calls never hit HTTP 400 errors.

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 1.2` also works as a shortcut).

```text
Target environment <YOUR_ENV_ALIAS> and solution <YOUR_SOLUTION_NAME> (prefix <YOUR_PREFIX>, using power-platform-router if installed or my active CLI/MCP/custom environment setup), then use the Dataverse dv-metadata skill to wire up relationships and alternate keys inside solution <YOUR_SOLUTION_NAME>:

1. Create 1:N Lookup relationships:
   - Equipment Asset -> Asset Category (lookup column: Category)
   - Equipment Asset -> Site Location (lookup column: Site Location)
   - Service Request -> Equipment Asset (lookup column: Equipment Asset)
   - Service Request -> Site Location (lookup column: Site Location)
2. Create an N:N relationship between Equipment Asset (<YOUR_PREFIX>_equipmentasset) and the standard Contact (contact) table named "Authorized Operators".
3. Create Alternate Keys on each table's natural business key:
   - Asset Category: <YOUR_PREFIX>_categorycode
   - Site Location: <YOUR_PREFIX>_sitecode
   - Equipment Asset: <YOUR_PREFIX>_assettag
   - Service Request: <YOUR_PREFIX>_requestcode
4. Publish customizations, wait for the alternate key indexes to reach Active status, and print the exact Navigation Property Names (exact casing!) for each lookup so later labs never hit OData 400 casing errors.
```

## What to Expect & Approvals

- `dv-metadata` presents the relationship and key creation plan for your approval before mutating schema.
- Alternate Keys create asynchronous SQL index jobs in Dataverse — expect a short wait (10–60 seconds) while key status transitions from `Pending` to `Active`.
- Recording exact case-sensitive **Navigation Property Names** (for `$expand` and `@odata.bind`) is one of the highest-value real-world habits taught by `dv-overview`.

## Verify It Worked

- [ ] All four 1:N lookup columns appear on `Equipment Asset` and `Service Request` inside `<YOUR_SOLUTION_NAME>`.
- [ ] The N:N relationship between `Equipment Asset` and `Contact` exists.
- [ ] All four Alternate Keys show status **`Active`**.
- [ ] Exact Navigation Property Names for each lookup were printed and confirmed.

## Troubleshooting

- **Alternate Key stuck in `Pending`:** Wait 30–60 seconds and query `EntityKeyDefinitions` again before running upserts in Lab 1.3; upserts fail until key status is `Active`.
- **400 Bad Request on `@odata.bind` later:** Always verify the exact mixed-case `ReferencingEntityNavigationPropertyName` from `$metadata` rather than guessing lowercase names.

## Next Step

- Continue to **[Lab 1.3 — Sample Data & Idempotent Upserts](03-sample-data-and-upserts.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
