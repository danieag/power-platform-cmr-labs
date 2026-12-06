# Power Apps Code Apps — Knowledge & Architecture Guide

Power Apps Code Apps let you write standard **React + Vite + TypeScript** apps while hosting them natively inside Power Apps with Entra SSO, connector governance, and **full Dataverse solution packaging**. Spend 2 minutes scanning how the loop works before Lab 5.1.

## 1. Power Apps Code Apps (`pa`) vs. CMR Apps (`ms`)

| Dimension | Power Apps Code Apps (`pa` · Section 5) | CMR Apps (`ms` · Section 6) |
| --- | --- | --- |
| **CLI & Config** | Project-local `pa` (`@microsoft/power-apps-cli@^1.3.0`) · `power.config.json` | Global `ms` (`@microsoft/cmr-cli`) · `ms.config.json` |
| **Hosting** | Power Apps (`apps.powerapps.com`) | Copilot Managed Runtime (`play.managedapps.cloud.microsoft`) |
| **Dataverse Solution** | **Yes!** `pa app push --solution-id <solution-guid>` adds the app straight into `<YOUR_SOLUTION_NAME>` | **No** — Git-native app outside solutions (connects to Dataverse cross-environment) |
| **Generated Code** | `src/generated/models/` & `src/generated/services/` | `generated/` |

> [!IMPORTANT] Always Pass `--solution-id <solution-guid>`
> `pa app push --solution-id` expects your solution's Dataverse **GUID (`solutionid`)**, not its string name. Omitting it drops your Code App into your Default/preferred solution instead of `<YOUR_SOLUTION_NAME>`!

## 2. Instant Local Preview Loop (`@microsoft/power-apps-vite`)

You don't need to re-push to Power Apps on every UI edit! The Vite template ships **`@microsoft/power-apps-vite`** (`powerApps()` in `vite.config.ts`). Running **`npm run dev`** prints a clickable **`Local Play:` URL** that renders your local Vite server **inside the real Power Apps host** with hot reload and live Dataverse/M365 data.

> [!WARNING] Open the `Local Play:` URL — Not Bare `http://localhost:5173/`
> Bare `localhost:5173` runs outside the Power Apps SDK host, so Dataverse and connector auth won't work. Always open the full **`https://apps.powerapps.com/play/e/<envId>/a/local?_localAppUrl=...`** link in your signed-in tenant browser profile!

<details>
<summary>See more: Why the Hosted App Shows the Blank Vite Starter Until Lab 5.5</summary>

- **Lab 5.1** pushes the blank template once to verify hosting and attach the Code App to `<YOUR_SOLUTION_NAME>`.
- **Labs 5.2–5.4** iterate rapidly locally via **`npm run dev` → `Local Play:`** (auto-restarting whenever `power.config.json` gains a new connector) without overwriting the hosted app with half-finished code.
- **Lab 5.5 (`/deploy`)** runs a strict `npm run build` check and pushes the complete app to the hosted URL inside `<YOUR_SOLUTION_NAME>`.

</details>

## 3. Typed Dataverse & M365 Connectors (`src/generated/`)

Running `pa app add data-source` introspects live schemas and generates strongly typed `*Model.ts` and `*Service.ts` clients under `src/generated/` — never call Dataverse or M365 APIs with raw `fetch()`.

> [!TIP] Dedicated Skills vs. Generic Fallback
> `code-apps-preview` provides dedicated skills for **Dataverse** (`/add-dataverse`), **Outlook** (`/add-office365`), **Teams** (`/add-teams`), **SharePoint**, **Excel**, **OneDrive**, and **Azure DevOps** — and falls back seamlessly to **`/add-connector`** (or `/add-datasource`) for any other connector like `shared_office365users`!

<details>
<summary>See more: Critical Dataverse & Connection Details</summary>

- **Project-local CLI `1.3.0+` (`PA_INLINE_CONNECTIONS=yes`):** Automatically discovers existing environment connections (`/list-connections`) and asks permission before creating new SSO connections.
- **Inspect generated models first:** Dataverse Choice fields use generated numeric enums, and Lookup writes use `@odata.bind` properties — inspecting `src/generated/models/` avoids guesswork.
- **Strict TypeScript (`TS6133`):** `/deploy` blocks pushing if any unused import or TypeScript error exists in `npm run build`.

</details>

## 4. AI & Agent Integration (`/add-workiq` & `/add-mcscopilot`)

- **Work IQ Copilot Search (`/add-workiq`):** Connects `shared_a365copilotchatmcp` using the skill's stateless-tolerant JSON-RPC **`McpSession`** wrapper (omits `Mcp-Session-Id` on `initialize`, sequences request IDs, and auto-retries on `-32001 Session not found`).
- **Copilot Studio (`/add-mcscopilot`):** Connects `microsoftcopilotstudio` (`ExecuteCopilotAsyncV2`) so your Code App can invoke any published **standard-harness** Copilot Studio agent out of the box. *(Note: **modern / GitHub Copilot harness** agents — such as the Section 8 agent built via `copilot-studio` MCP — currently cannot be called directly via `ExecuteCopilotAsyncV2` because `ExecuteCopilotAsyncV2OnAgenticRuntime` is internal-only per `microsoft/Copilot-Managed-Runtime#16`. Use the agent's **MCP/A2A client channel (Preview)** wrapped as a Power Platform Custom Connector/MCP server, a **`Web app` iframe**, or a **standard-harness facade agent** until the agentic operation is public.)*

## 5. Unlimited Frontend Craft (Optional Lab 5.6)

Because everything outside `src/generated/` is standard React, TypeScript, and CSS, you can layer on **Light/Dark themes**, **click-to-filter SVG charts**, **slide-over drawers**, **browser CSV export**, or design skills like **`impeccable`** — previewing every tweak live via `Local Play:` without ever risking your Dataverse or M365 data bindings!
