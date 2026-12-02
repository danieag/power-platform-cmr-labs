# Lab 4.1 — Create Solution Canvas App & Connect MCP

> **Section:** 4 · Canvas Apps | **Time:** ~5 min | **Track:** Core | **Mode:** Linked (Standalone capable)
> **Plugins & Skills:** `canvas-apps` (`/configure-canvas-mcp`)

## Goal

Create a new Canvas App **inside solution `<YOUR_SOLUTION_NAME>`**, turn on
Power Apps Studio **Coauthoring**, and connect the Canvas Authoring MCP server
to your live browser session using `/configure-canvas-mcp`.

## One-Time Studio Prep (Before Running the Prompt)

1. Open `make.powerapps.com` in the browser profile signed into `<YOUR_ENV_ALIAS>` and switch to your lab environment.
2. Go to **Solutions** → open **`<YOUR_SOLUTION_NAME>`** → **+ New → App → Canvas app**.
3. Name it **`Contoso Field Check-In`**, select **Tablet** format, and click **Create**.
4. In Power Apps Studio, click the **`...`** toolbar menu → **Settings** → **Updates → New**, toggle **Coauthoring** **On**, and click **Save** (`Ctrl+S`) so the URL receives its `app-id=...` query parameter.
5. **Keep this browser tab open** and copy the full Studio URL from the browser address bar.

![Step 1 — Create blank Canvas app "Contoso Field Check-In" (Tablet format) inside your solution](../../docs/images/sec04-studio-prep-01-new-canvas-app-blank.png)
![Step 2 — In Power Apps Studio, open the "..." toolbar menu and select Settings](../../docs/images/sec04-studio-prep-02-open-settings-menu.png)
![Step 3 — Go to Settings → Updates → New and toggle Coauthoring On, then Save (Ctrl+S)](../../docs/images/sec04-studio-prep-03-enable-coauthoring-toggle.png)

## How It Works (Step-by-Step & Skills Breakdown)

1. **Studio coauthoring setup (manual prep):** Creates `Contoso Field Check-In` inside `<YOUR_SOLUTION_NAME>`, enables **Settings → Updates → Coauthoring**, and saves once so Power Apps Studio assigns an `app-id`.
2. **URL parsing (`canvas-apps` `/configure-canvas-mcp`):** Extracts `ENV_ID`, `APP_ID`, and `ENVIRONMENT_CATEGORY` from your open Studio URL.
3. **Live MCP handshake (`canvas-authoring/connect`):** Connects the `.NET 10` Canvas Authoring MCP server to your open Studio tab (handling account-match recovery with `force_account_select` if HTTP 404 occurs).

## Copy Prompt

> **How to run:** Open this Markdown guide to see what each step does, then copy the full prompt below into your AI agent (if you completed the previous chapter here, the agent also prints this prompt pre-filled with your environment, solution, and prefix; `Run Lab 4.1` also works as a shortcut).

```text
Use the canvas-apps /configure-canvas-mcp skill to connect the Canvas Authoring MCP server to my open Power Apps Studio coauthoring session for "Contoso Field Check-In" (created inside solution <YOUR_SOLUTION_NAME>).
Ask me for my Studio URL, extract ENV_ID, APP_ID, and ENVIRONMENT_CATEGORY, call connect, and verify the live coauthoring connection is active.
```

## What to Expect & Approvals

- `/configure-canvas-mcp` asks for your Studio URL (`https://make.powerapps.com/e/.../canvas/?action=edit&app-id=...`), parses `ENV_ID` and `APP_ID`, and invokes `canvas-authoring/connect`.
- Sign in with the **exact same Microsoft account** that owns your open Power Apps Studio browser tab (a mismatched account produces HTTP 404).

## Verify It Worked

- [ ] `canvas-authoring/connect` succeeds without 401/403/404 errors.
- [ ] Your **Contoso Field Check-In** app appears inside solution `<YOUR_SOLUTION_NAME>` and remains open in Power Apps Studio.

## Troubleshooting

- **HTTP 404 on `connect`:** Almost always means the MCP auth prompt signed into a different account than the Studio browser tab. Let `/configure-canvas-mcp` retry with `force_account_select: true` and pick your Studio account.
- **Canvas Authoring MCP tool not available:** Run `dotnet --list-sdks` — the Canvas Authoring MCP server requires **.NET 10 SDK**.
- **No `app-id` in the Studio URL:** Click **Save** (`Ctrl+S`) in Power Apps Studio first, then copy the updated URL.

## Next Step

- Continue to **[Lab 4.2 — Bind Lab Dataverse Tables in Studio](02-bind-dataverse-tables.md)** — open its Markdown guide to review the steps and copy the full prompt (your agent also prints the pre-filled prompt right in chat).
