# Section 2 · Model-Driven Apps & Generative Pages

Build an enterprise-grade back-office **Operations Console** on top of your
Dataverse tables using the **`model-apps` plugin** — exercising both
**`/app-builder`** (full declarative App Spec create + round-trip edit) and
**`/genpage`** (custom React 17 + Fluent UI v9 + D3.js Generative Pages bound
to specific Dataverse tables, functions, and iterative data edits).

## Required Plugin

- `model-apps` *(from `microsoft/power-platform-skills` — requires Git, Node.js 22+, .NET 10 SDK, PAC CLI > 2.10.0, Azure CLI)*

## Standalone Option

If you skipped Section 1, **`/app-builder` can create the 4 tables and seed
sample data for you in Lab 2.1** — just tell the agent in Lab 2.1 that the
tables don't exist yet and point it to `assets/sample-data/standalone-seed-schema.json`.
If you completed Section 1, `/app-builder` automatically detects and **reuses**
your existing tables inside `<YOUR_SOLUTION_NAME>`.

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [2.1](01-build-operations-console.md) | Build the Operations Console Model-Driven App | ~15 min | `model-apps` (`/app-builder` create) |
| [2.2](02-edit-app-spec-roundtrip.md) | Round-Trip Edit: Command Button & App Branding | ~10 min | `model-apps` (`/app-builder` download & edit) |
| [2.3](03-create-generative-page.md) | Add a Data-Bound Generative Page (`Fleet Command Center`) | ~10 min | `model-apps` (`/genpage` create + `RuntimeTypes` + `WhoAmI`) |
| [2.4](04-edit-generative-page-data.md) | Edit the Generative Page to Add Specific Data & Actions | ~10 min | `model-apps` (`/genpage` edit + optional connector) |

---

Start with **[Lab 2.1 — Build the Operations Console Model-Driven App](01-build-operations-console.md)** or type `Run Lab 2.1`.
