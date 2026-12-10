(() => {
  const STORAGE_KEY = "pp_cmr_labs_state_v1";
  const THEME_KEY = "pp_cmr_labs_theme_v1";

  const SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const CHEVRON_SVG =
    '<svg class="ref-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  const NAV_CHEVRON_SVG =
    '<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  const CHECK_SVG =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"/></svg>';
  const HOME_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>';
  const EXT_SVG =
    '<svg class="surface-ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h6v6"/><path d="M12.5 3.5L6 10"/><path d="M10.5 9.5v2.5a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1H6"/></svg>';
  const COPY_SVG =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"/></svg>';
  const ARROW_SVG =
    '<svg viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="2" y1="8" x2="20" y2="8"/><polyline points="14 3 20 8 14 13"/></svg>';
  const IMAGE_SVG =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="5.5" cy="6.2" r="1"/><path d="M14 10.5l-3.2-3.2L4.5 13"/></svg>';

  const MANAGED_APPS_URL = "https://managedapps.cloud.microsoft/";

  const PORTAL_GUIDES = {
    "4.1": {
      mode: "before-prompts",
      title: "Before Prompt 1: One-Time Studio Prep",
      subtitle: "Required once in Power Apps Studio",
      steps: [
        {
          title: "Create blank Canvas App inside your lab solution",
          surface: "maker",
          path: "make.powerapps.com > Solutions > <YOUR_SOLUTION_NAME>",
          bullets: [
            "Open [make.powerapps.com](https://make.powerapps.com/) in the browser profile signed into `<YOUR_ENV_ALIAS>` and switch to your lab environment.",
            "Open **Solutions > `<YOUR_SOLUTION_NAME>` > + New > App > Canvas app**.",
            "Name it **`Contoso Field Check-In`**, pick **Tablet** format, and click **Create**.",
          ],
        },
        {
          title: "Enable Coauthoring, save, and copy the Studio URL",
          surface: "canvas",
          path: "Studio > ... > Settings > Updates > New",
          bullets: [
            "In Power Apps Studio, open the **`...`** toolbar menu > **Settings > Updates > New** and toggle **Coauthoring** **On**.",
            "Press **Save (`Ctrl+S`)** so the URL gets its `app-id=...` query parameter.",
            "**Keep the Studio tab open** and copy the full address-bar URL for Prompt 1 below.",
          ],
          media: [
            {
              label: "Show screenshots: Studio Coauthoring Prep (3)",
              images: [
                {
                  src: "images/sec04-studio-prep-01-new-canvas-app-blank.png",
                  alt: 'Step 1 — Create blank Canvas app "Contoso Field Check-In" (Tablet format) inside your solution',
                },
                {
                  src: "images/sec04-studio-prep-02-open-settings-menu.png",
                  alt: 'Step 2 — In Power Apps Studio, open the "..." toolbar menu and select Settings',
                },
                {
                  src: "images/sec04-studio-prep-03-enable-coauthoring-toggle.png",
                  alt: "Step 3 — Go to Settings > Updates > New and toggle Coauthoring On, then Save (Ctrl+S)",
                },
              ],
            },
          ],
        },
      ],
    },
    "6.1": {
      mode: "before-prompts",
      title: "Before Prompt 1: Local developer setup",
      subtitle: "Required once on your machine",
      steps: [
        {
          title: "Install Node.js 24.11.0+, Git 2.27.0+ (GCM), and global ms CLI",
          surface: "cli",
          path: "Terminal (one-time)",
          bullets: [
            "**Guided Windows setup:** Run [Power Platform CMR Setup](https://github.com/danieag/power-platform-cmr-setup) and select **Copilot Managed Runtime (Managed Apps)** to check and install everything with your approval.",
            "**Manual setup:** Install **Node.js 24.11.0+** (with npm) and **Git 2.27.0+** (with Git Credential Manager), then install `@microsoft/cmr-cli` globally (never use `npx ms`).",
          ],
          links: [
            {
              label: "Open Power Platform CMR Setup",
              url: "https://github.com/danieag/power-platform-cmr-setup",
            },
            {
              label: "Detailed CMR-Only Lab (33 chapters)",
              url: "https://danieag.github.io/copilot-managed-runtime-lab/",
            },
          ],
          snippets: [
            { label: "Install CMR CLI globally", text: "npm install -g @microsoft/cmr-cli" },
          ],
        },
        {
          title: "Install the Managed Apps plugin (copilot-managed-runtime)",
          surface: "cli",
          path: "GitHub Copilot App / VS Code",
          bullets: [
            "Click **Add CMR marketplace** below and confirm **Add**, then click **Install plugin** and confirm **Install**.",
            "If deep links don't open the desktop app, go to **Customize > Browse**, add `microsoft/Copilot-Managed-Runtime`, and install `copilot-managed-runtime`.",
            "Verify `ms --version` is **1.1.0+** and the plugin appears under **Customize > Installed** before running Prompt 1.",
          ],
          links: [
            {
              label: "1. Add CMR marketplace",
              url: "https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Fmarketplace%2Fadd%3Fsource%3Dmicrosoft%252FCopilot-Managed-Runtime",
            },
            {
              label: "2. Install copilot-managed-runtime plugin",
              url: "https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Finstall%3Fsource%3Dcopilot-managed-runtime%2540Copilot-Managed-Runtime",
            },
          ],
        },
      ],
      agentAlt: {
        heading: "OR paste this to your coding agent",
        note: "Let GitHub Copilot or Claude Code check prerequisites and guide the CLI + plugin install for you (with your approval before installing anything).",
        prompts: [
          {
            label: "Setup Prompt 1: Check and install Node.js 24.11.0+ and Git 2.27.0+ (GCM)",
            text: "Check my local prerequisites for Microsoft Copilot Managed Runtime: verify Node.js >= 24.11.0 (with npm) and Git >= 2.27.0 (with Git Credential Manager). Show me what is installed vs. missing, and ask my approval before installing or upgrading any missing tool (using winget on Windows or Homebrew on macOS).",
          },
          {
            label: "Setup Prompt 2: Install @microsoft/cmr-cli globally and the copilot-managed-runtime plugin",
            text: "Install Microsoft Copilot Managed Runtime CLI and plugin for my coding agent (ask my approval before installing):\n1. Run `npm install -g @microsoft/cmr-cli@latest` (never `npx ms`) and verify `ms --version` is >= 1.1.0.\n2. Help me install the official `copilot-managed-runtime` plugin from https://github.com/microsoft/Copilot-Managed-Runtime/tree/main/plugins/copilot-managed-runtime (GitHub Copilot desktop app Customize > Browse > add `microsoft/Copilot-Managed-Runtime` marketplace, VS Code, Copilot CLI, or Claude Code) and confirm the Managed Apps skills are available.",
          },
        ],
      },
    },
  };

  const SURFACES = {
    pac:      { label: "PAC CLI",           cls: "sf-cli",     url: "", copyCmd: "pac env who",        hint: "Copy 'pac env who' to verify your active PAC CLI environment" },
    dv:       { label: "Dataverse",         cls: "sf-purview", url: "https://make.powerapps.com/",     hint: "Open Dataverse tables & solutions in Maker Portal" },
    maker:    { label: "Maker Portal",      cls: "sf-maker",   url: "https://make.powerapps.com/",     hint: "Open Power Apps Maker Portal" },
    automate: { label: "Power Automate",    cls: "sf-cowork",  url: "https://make.powerautomate.com/", hint: "Open Power Automate Maker Portal" },
    canvas:   { label: "Power Apps Studio", cls: "sf-lovable", url: "https://make.powerapps.com/",     hint: "Open Power Apps Studio for Canvas Apps coauthoring" },
    codeapp:  { label: "Code Apps CLI",     cls: "sf-code",    url: "", copyCmd: "pa --version",       hint: "Copy 'pa --version' to check the Power Apps Code Apps CLI" },
    cli:      { label: "CMR CLI (ms)",      cls: "sf-cli",     url: "", copyCmd: "ms auth status",     hint: "Copy 'ms auth status' to verify your global ms CLI sign-in" },
    portal:   { label: "CMR Portal",        cls: "sf-portal",  url: "", copyUrl: MANAGED_APPS_URL,     hint: "Copy https://managedapps.cloud.microsoft/ to paste in your lab browser" },
    cowork:   { label: "Cowork",            cls: "sf-cowork",  url: "https://m365.cloud.microsoft/",   hint: "Open Microsoft 365 Copilot Cowork" },
    code:     { label: "Code",              cls: "sf-code",    url: "https://m365.cloud.microsoft/",   hint: "Open Microsoft 365 Copilot Code (Frontier)" },
    studio:   { label: "Copilot Studio",    cls: "sf-studio",  url: "https://copilotstudio.microsoft.com/", hint: "Open Microsoft Copilot Studio" },
    pages:    { label: "Power Pages",       cls: "sf-entra",   url: "https://make.powerpages.microsoft.com/", hint: "Open Power Pages Maker Portal" },
    ppac:     { label: "PPAC",              cls: "sf-ppac",    url: "https://admin.powerplatform.microsoft.com/", hint: "Open Power Platform Admin Center" },
    mac:      { label: "MAC",               cls: "sf-mac",     url: "https://admin.microsoft.com/",    hint: "Open Microsoft 365 Admin Center" },
    msagent:  { label: "msagent CLI",       cls: "sf-cli",     url: "", copyCmd: "msagent --version",  hint: "Copy 'msagent --version' to check the Copilot Studio CLI" },
  };

  const CHAPTER_SURFACES = {
    "0.1":  ["pac", "ppac"],
    "0.2":  ["dv", "pac", "maker"],
    "1.1":  ["dv", "maker"],
    "1.2":  ["dv", "maker"],
    "1.3":  ["dv", "pac"],
    "1.4":  ["dv", "maker"],
    "1.5":  ["dv", "ppac", "pac"],
    "2.1":  ["maker", "dv"],
    "2.2":  ["maker", "dv"],
    "2.3":  ["maker"],
    "2.4":  ["maker", "dv"],
    "2.5":  ["maker", "dv"],
    "2.6":  ["maker", "dv"],
    "3.1":  ["automate"],
    "3.2":  ["automate", "dv"],
    "3.3":  ["automate"],
    "3.4":  ["automate"],
    "3.5":  ["automate", "dv"],
    "3.6":  ["automate"],
    "3.7":  ["automate"],
    "4.1":  ["canvas", "maker"],
    "4.2":  ["canvas", "dv"],
    "4.3":  ["canvas"],
    "4.4":  ["canvas"],
    "5.1":  ["codeapp", "maker"],
    "5.2":  ["codeapp", "dv"],
    "5.3":  ["codeapp", "maker"],
    "5.4":  ["codeapp", "studio"],
    "5.5":  ["codeapp", "maker"],
    "5.6":  ["codeapp", "maker"],
    "6.1":  ["cli", "portal"],
    "6.2":  ["cli", "dv"],
    "6.3":  ["cli", "portal"],
    "6.4":  ["cli", "portal"],
    "6.5":  ["cli", "portal"],
    "6.6":  ["cli"],
    "6.7":  ["cli", "studio"],
    "6.8":  ["cli"],
    "6.9":  ["msagent", "studio"],
    "6.10": ["studio", "cowork", "code", "cli", "portal"],
    "7.1":  ["pages", "pac"],
    "7.2":  ["pages", "dv"],
    "7.3":  ["pages", "automate"],
    "7.4":  ["pages"],
    "8.1":  ["studio", "dv"],
    "8.2":  ["studio"],
    "8.3":  ["studio"],
    "8.4":  ["studio", "mac"],
    "8.5":  ["studio"],
    "8.6":  ["msagent", "studio"],
    "8.7":  ["studio", "msagent"],
    "9.1":  ["pac", "maker"],
    "9.2":  ["dv"],
    "9.3":  ["maker", "dv"],
    "9.4":  ["automate", "ppac"],
    "10.1": ["pac", "dv"],
    "10.2": ["pac", "ppac"],
  };

  const PROMPT_SURFACES = {
    "0.2":  { 0: ["dv", "pac"], 1: ["pac", "maker"] },
    "1.3":  { 0: ["dv"], 1: ["pac"] },
    "6.10": { 0: ["studio", "cowork", "code"], 1: ["cli", "portal"] },
    "8.6":  { 0: ["msagent"], 1: ["msagent", "studio"] },
  };

  const SECTION_SHORT_NAMES = {
    "00-setup-and-solution": "Setup & Solution Anchor",
    "01-dataverse": "Dataverse",
    "02-model-apps-genpage": "Model-Driven & GenPages",
    "03-power-automate": "Power Automate",
    "04-canvas-apps": "Canvas Apps",
    "05-code-apps": "Power Apps Code Apps",
    "06-copilot-managed-runtime": "Copilot Managed Runtime",
    "07-power-pages": "Power Pages",
    "08-copilot-studio": "Copilot Studio",
    "09-pro-dev-deep-dives": "Pro-Dev Deep Dives",
    "10-alm-and-cleanup": "ALM & Cleanup",
  };

  const SECTION_SUMMARIES = {
    "00-setup-and-solution":
      "Pick one safe non-Production environment and anchor one unmanaged solution for every workload.",
    "01-dataverse":
      "Build four linked tables, relationships, alternate keys, idempotent sample data, FetchXML analytics, and security.",
    "02-model-apps-genpage":
      "Build the Operations Console with forms, a 4-stage BPF, custom commands, and React + Fluent UI v9 Generative Pages.",
    "03-power-automate":
      "Create an escalation cloud flow, test live runs, make surgical edits, and break, diagnose, and repair a failure.",
    "04-canvas-apps":
      "Connect Power Apps Studio coauthoring over MCP to bind tables and build a multi-screen Field Check-In app.",
    "05-code-apps":
      "Build a React + Vite app hosted in Power Apps with typed Dataverse CRUD, M365 connectors, Work IQ, and Copilot Studio.",
    "06-copilot-managed-runtime":
      "Scaffold, connect cross-environment Dataverse, preview branches, deploy, share, and roll back via the global ms CLI.",
    "07-power-pages":
      "Build an external vendor SPA portal with Web Roles, Dataverse Web API, a Cloud Flow trigger, and AI summaries.",
    "08-copilot-studio":
      "Author the Equipment Desk Agent over MCP, upload knowledge, build workflows, run formal evaluations, and explore msagent CLI.",
    "09-pro-dev-deep-dives":
      "Optional pro-dev modules: PCF controls, codeful MCP widgets, native mobile apps, and process mining.",
    "10-alm-and-cleanup":
      "Audit solution components, export and unpack for Git source control, and run an optional safe teardown.",
  };

  const CHAPTER_NAV_TITLES = {
    "0.1":  "Pick environment",
    "0.2":  "Solution setup",
    "1.1":  "Tables & columns",
    "1.2":  "Relationships & keys",
    "1.3":  "Load sample data",
    "1.4":  "FetchXML & security",
    "1.5":  "Roles, forms & admin",
    "2.1":  "Operations Console",
    "2.2":  "QuickView & BPF",
    "2.3":  "Commands & branding",
    "2.4":  "Create GenPage",
    "2.5":  "Edit GenPage actions",
    "2.6":  "Connectors & embeds",
    "3.1":  "Discover connections",
    "3.2":  "Build escalation flow",
    "3.3":  "Test & surgical edit",
    "3.4":  "Break & diagnose",
    "3.5":  "Templates & build-flow",
    "3.6":  "Loop debug & replay",
    "3.7":  "Audit, forms & RPA",
    "4.1":  "Studio prep & connect",
    "4.2":  "Bind Dataverse tables",
    "4.3":  "Field Check-In UI",
    "4.4":  "Edit & accessibility",
    "5.1":  "Scaffold & push",
    "5.2":  "Dataverse CRUD UI",
    "5.3":  "Outlook & Teams",
    "5.4":  "Work IQ & MCS agent",
    "5.5":  "Build & deploy live",
    "5.6":  "UI polish studio",
    "6.1":  "Auth & local scaffold",
    "6.2":  "Cross-env Dataverse",
    "6.3":  "Git preview & rollback",
    "6.4":  "Sharing & cloning",
    "6.5":  "Init app & cleanup",
    "6.6":  "Fabric & App State",
    "6.7":  "Work IQ, MCS & ACP",
    "6.8":  "GitHub & CI/CD",
    "6.9":  "msagent CLI preview",
    "6.10": "Maker-to-Pro handoff",
    "7.1":  "Scaffold SPA portal",
    "7.2":  "Web roles & Web API",
    "7.3":  "Flow & AI summary",
    "7.4":  "Security & activate",
    "8.1":  "Equipment Desk draft",
    "8.2":  "Knowledge & patching",
    "8.3":  "Agent workflows",
    "8.4":  "Evals, credits & pub",
    "8.5":  "Classic upgrade",
    "8.6":  "Code-first msagent",
    "8.7":  "MCP & CLI hybrid",
    "9.1":  "PCF gauge control",
    "9.2":  "MCP tool & widget",
    "9.3":  "Native mobile app",
    "9.4":  "Process intelligence",
    "10.1": "Audit, export & unpack",
    "10.2": "Safe teardown",
  };

  const CHAPTER_SUMMARIES = {
    "0.1":  "Run a lightweight preflight to select one safe non-Production environment and save your local lab state.",
    "0.2":  "Create a custom publisher and empty unmanaged solution (Path A), or import the 1-minute starter solution zip (Path B).",
    "1.1":  "Create the four linked Contoso custom tables, choice sets, and columns inside your unmanaged solution.",
    "1.2":  "Add 1:N lookups, the N:N Authorized Operators relationship, and four Alternate Keys for idempotent data loads.",
    "1.3":  "Load 30 realistic categories, sites, equipment assets, and service requests using dv-data or Seed-SampleData.ps1.",
    "1.4":  "Run FetchXML aggregates, query the N:N operators relationship, and audit your security roles and solution components.",
    "1.5":  "Pick any Dataverse deep dive: custom security roles, form/view XML edits, MCP Q&A, table auditing, or managed export.",
    "2.1":  "Draft wireframes and build the lean Contoso Operations Console model-driven app inside your solution.",
    "2.2":  "Add a dynamic Equipment Health QuickView card and a 4-stage Service Lifecycle Business Process Flow.",
    "2.3":  "Add a Flag for Service command bar button, an embedded live Fleet Pulse HTML widget, and custom app branding.",
    "2.4":  "Plan and generate a data-bound React + Fluent UI v9 Fleet Health & SLA Command Center Generative Page.",
    "2.5":  "Edit the Generative Page to add inline service-request actions, filters, and live Dataverse refresh.",
    "2.6":  "Optional model-driven deep dives: live weather connector, form-tab GenPage embed, side-pane navigation, or Copilot summaries.",
    "3.1":  "Discover your Power Automate environment, active Dataverse connections, and connector operations over FlowAgent MCP.",
    "3.2":  "Build, preflight-validate, and publish an automated Service Request Escalation cloud flow inside your solution.",
    "3.3":  "Trigger a live test run, inspect outputs, and perform a surgical flow edit with automatic backup protection.",
    "3.4":  "Intentionally break an expression, trigger a failing run, diagnose root cause over MCP, and cleanly repair the flow.",
    "3.5":  "Explore autonomous /build-flow generation, built-in Power Automate templates, and live entity resolution.",
    "3.6":  "Debug an Apply to each loop iteration by iteration, inspect inputs/outputs, and replay or resubmit runs.",
    "3.7":  "Practice enterprise flow operations: health audits, backup rollbacks, confirmation forms, and desktop RPA discovery.",
    "4.1":  "Create the blank Field Check-In Canvas App with Coauthoring enabled and connect Canvas Authoring MCP to Studio.",
    "4.2":  "Bind your four live Contoso Dataverse tables directly into the open Power Apps Studio session.",
    "4.3":  "Generate a multi-screen Field Check-In experience with delegable galleries and service-request submission live in Studio.",
    "4.4":  "Run targeted .pa.yaml screen edits, fix Accessibility Checker issues, and resolve App Checker diagnostics.",
    "5.1":  "Scaffold a React + Vite Power Apps Code App, initialize power.config.json, and push your baseline into the solution.",
    "5.2":  "Generate typed Dataverse service clients and build a live Equipment Assets and Service Requests CRUD workspace.",
    "5.3":  "Inspect live connections and wire Office 365 Outlook, Microsoft Teams, and generic connectors into the Code App.",
    "5.4":  "Add an Ask Work IQ knowledge panel and invoke your published Copilot Studio agent directly from the Code App.",
    "5.5":  "Run a production build, push the final Code App into your solution, and verify live cross-app Dataverse sync.",
    "5.6":  "Optional UI craft studio: add Light/Dark mode, click-to-filter charts, an asset inspector drawer, CSV export, and visual polish.",
    "6.1":  "Verify Node 24.11+, Git, and global ms CLI, scaffold Technician Shift Workbench in your Personal Dev Env, and run Local App Player.",
    "6.2":  "Run connector policy preflight, add Office 365 Users, and bind live Contoso Dataverse tables across environments.",
    "6.3":  "Set a custom app icon, preview a feature branch in the cloud without touching live, deploy V1/V2, and roll back by SHA.",
    "6.4":  "Compare Play vs. Edit sharing, create and revoke an org-wide share link, and clone a CMR app into a fresh workspace.",
    "6.5":  "Register an existing React + Vite app onto CMR with /init-app without overwriting code, run diagnostics, and clean up.",
    "6.6":  "Add an app-owned database using Fabric Backend-as-a-Service (preview) or experimental built-in NoSQL App State.",
    "6.7":  "Add Work IQ search, Copilot Studio agent calls, Power BI ACP discovery, shared connection proxies, or extra M365 connectors.",
    "6.8":  "Verify local ms app pack builds and configure GitHub Actions CI/CD or GitHub Enterprise Cloud platform builds.",
    "6.9":  "Try the Ignite Preview msagent CLI to scaffold, deploy, evaluate, and test a Git-backed Copilot Studio agent.",
    "6.10": "Build a quick app in Copilot Studio, Cowork, or Code, then clone it with ms app clone, polish on a branch, and redeploy.",
    "7.1":  "Scaffold a React + Vite Power Pages SPA portal and package it into your shared unmanaged solution.",
    "7.2":  "Configure Web Roles, Table Permissions, and Dataverse Web API site settings with automated permission grading.",
    "7.3":  "Wire a Power Automate cloud flow trigger and Power Pages generative AI data summarization into the portal.",
    "7.4":  "Run code and security reviews, deploy and activate the portal site, and verify runtime behavior.",
    "8.1":  "Connect Copilot Studio MCP, discover environment resources, and author the Equipment Desk Agent draft.",
    "8.2":  "Upload equipment knowledge files, apply surgical YAML/settings patches, and tune generative orchestration.",
    "8.3":  "Design, author, single-node draft test, and troubleshoot a Copilot Studio agent workflow.",
    "8.4":  "Preview the agent, run formal evaluation suites, check Copilot Credits consumption, and review publish channels.",
    "8.5":  "Walk through upgrading a classic chatbot topic structure to the modern generative Copilot Studio harness.",
    "8.6":  "Install the Public Preview msagent CLI, scaffold a local Git-backed agent, deploy to dev, evaluate, and publish.",
    "8.7":  "Combine cloud Copilot Studio MCP authoring with local Git-backed msagent CLI pull, diff, and evaluation workflows.",
    "9.1":  "Build and push a TypeScript PCF Asset Condition Gauge field control and bind it to your Dataverse form.",
    "9.2":  "Build a codeful MCP tool paired with a single-file interactive HTML widget backed by your equipment data.",
    "9.3":  "Plan and scaffold a native Power Apps mobile app (Private Preview) with camera/QR scanning and an offline profile.",
    "9.4":  "Run a Process Intelligence investigation to inspect bottlenecks, rework loops, and optimization opportunities.",
    "10.1": "Audit every component registered in your solution, export unmanaged/managed zips, and unpack cleanly for Git.",
    "10.2": "Run a read-only dry-run teardown audit first, then optionally execute a confirmed cleanup of lab resources.",
  };

  function isOptionalChapter(ch) {
    return (
      /^Optional\b/i.test(stripMarkdown(ch.title || "")) ||
      /^Optional\b/i.test(String(ch.mode || "").trim())
    );
  }

  function cleanChapterHeading(title) {
    return stripMarkdown(title || "")
      .replace(/^Optional\s*(?:\([^)]*\))?\s*(?:Deep Dive\s*)?[:—–-]\s*/i, "")
      .replace(/^Optional\s+/i, "")
      .trim();
  }

  function getNavChapterTitle(ch) {
    return CHAPTER_NAV_TITLES[ch.id] || cleanChapterHeading(ch.title);
  }

  const manifest = window.LABS_MANIFEST;
  const chapterView = document.getElementById("chapterView");
  if (!manifest || !Array.isArray(manifest.sections)) {
    if (chapterView) {
      chapterView.innerHTML =
        '<div class="prose"><h1>Lab manifest not loaded</h1><p>Run <code>.\\scripts\\Build-DocsManifest.ps1</code> to build <code>docs/labs-data.js</code>.</p></div>';
    }
    return;
  }

  const allChapters = [];
  manifest.sections.forEach((sec) => {
    (sec.chapters || []).forEach((ch) => {
      allChapters.push({ ...ch, sectionTitle: sec.title, sectionSlug: sec.slug });
    });
  });

  const orderedIds = allChapters.map((c) => c.id);
  const validIdSet = new Set(orderedIds);

  const defaultState = {
    envAlias: "my-lab-env",
    solutionName: "ContosoEquipmentHub",
    publisherPrefix: "dny",
    defaultPrefixV2: true,
    completed: [],
    checkedVerify: {},
    activeId: manifest.welcome ? "welcome" : allChapters[0] ? allChapters[0].id : "0.1",
    trackFilter: "all",
    search: "",
    viewAllSteps: false,
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      const merged = {
        ...defaultState,
        ...parsed,
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        checkedVerify:
          parsed.checkedVerify && typeof parsed.checkedVerify === "object"
            ? parsed.checkedVerify
            : {},
      };
      if (!parsed.defaultPrefixV2 && merged.publisherPrefix === "clab") {
        merged.publisherPrefix = "dny";
      }
      if (!["all", "Core", "Extended", "CMR"].includes(merged.trackFilter)) {
        merged.trackFilter = "all";
      }
      merged.defaultPrefixV2 = true;
      return merged;
    } catch {
      return { ...defaultState };
    }
  }

  function parseDoneParam(raw) {
    const out = [];
    String(raw || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((token) => {
        if (token.includes("-")) {
          const parts = token.split("-").map((s) => s.trim());
          if (parts.length === 2) {
            const sIdx = orderedIds.indexOf(parts[0]);
            const eIdx = orderedIds.indexOf(parts[1]);
            if (sIdx !== -1 && eIdx !== -1 && sIdx <= eIdx) {
              for (let k = sIdx; k <= eIdx; k++) out.push(orderedIds[k]);
            }
          }
        } else if (validIdSet.has(token)) {
          out.push(token);
        }
      });
    return out;
  }

  function compactDoneIds(ids) {
    const set = new Set(ids);
    const idxs = [];
    orderedIds.forEach((id, i) => {
      if (set.has(id)) idxs.push(i);
    });
    if (!idxs.length) return "";
    const ranges = [];
    let start = idxs[0];
    let prev = idxs[0];
    for (let i = 1; i < idxs.length; i++) {
      if (idxs[i] === prev + 1) {
        prev = idxs[i];
      } else {
        ranges.push(
          prev - start >= 2
            ? `${orderedIds[start]}-${orderedIds[prev]}`
            : idxs
                .slice(idxs.indexOf(start), idxs.indexOf(prev) + 1)
                .map((x) => orderedIds[x])
                .join(",")
        );
        start = prev = idxs[i];
      }
    }
    ranges.push(
      prev - start >= 2
        ? `${orderedIds[start]}-${orderedIds[prev]}`
        : idxs
            .slice(idxs.indexOf(start), idxs.indexOf(prev) + 1)
            .map((x) => orderedIds[x])
            .join(",")
    );
    return ranges.join(",");
  }

  let state = loadState();
  try {
    const params = new URLSearchParams(window.location.search || "");
    if (params.get("reset") === "1") {
      state = { ...defaultState };
      try {
        const cleanUrl = new URL(window.location.href);
        ["reset", "done", "lab", "section", "guide", "view", "env", "sol", "prefix"].forEach((k) =>
          cleanUrl.searchParams.delete(k)
        );
        window.history.replaceState({}, "", cleanUrl.toString());
      } catch {
        // Ignore history restrictions
      }
    } else {
      const pView = params.get("view");
      const pSection = params.get("section");
      const pGuide = params.get("guide");
      const pLab = params.get("lab");
      if (pView === "welcome" && manifest.welcome) {
        state.activeId = "welcome";
      } else if (
        pGuide &&
        manifest.sections.some((s) => s.slug === pGuide.trim() && s.knowledge)
      ) {
        state.activeId = `guide:${pGuide.trim()}`;
      } else if (pSection && manifest.sections.some((s) => s.slug === pSection.trim())) {
        state.activeId = `sec:${pSection.trim()}`;
      } else if (pLab && allChapters.some((c) => c.id === pLab.trim())) {
        state.activeId = pLab.trim();
      }
      const pEnv = params.get("env");
      if (pEnv) state.envAlias = pEnv.trim();
      const pSol = params.get("sol");
      if (pSol) state.solutionName = pSol.trim();
      const pPfx = params.get("prefix");
      if (pPfx) state.publisherPrefix = pPfx.trim();
      const pDone = params.get("done");
      if (pDone !== null) {
        const merged = new Set(Array.isArray(state.completed) ? state.completed : []);
        parseDoneParam(pDone).forEach((id) => merged.add(id));
        state.completed = Array.from(merged);
      }
    }
  } catch {
    // Ignore malformed query strings
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota restrictions
    }
  }
  saveState();

  const openSections = new Set();
  const workbenchState = new Map();

  function getActiveSectionSlug() {
    if (typeof state.activeId === "string" && state.activeId.startsWith("sec:")) {
      return state.activeId.slice(4);
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("guide:")) {
      return state.activeId.slice(6);
    }
    const ch = allChapters.find((c) => c.id === state.activeId);
    return ch ? ch.sectionSlug : null;
  }

  const initialSec = getActiveSectionSlug();
  if (initialSec) {
    openSections.add(initialSec);
  } else if (manifest.sections[0]) {
    openSections.add(manifest.sections[0].slug);
  }

  // DOM references
  const envInput = document.getElementById("envAlias");
  const solInput = document.getElementById("solutionName");
  const prefixInput = document.getElementById("publisherPrefix");
  const searchInput = document.getElementById("searchInput");
  const mobileSearchInput = document.getElementById("mobileSearchInput");
  const sidebarEl = document.getElementById("sidebar");
  const drawerToggle = document.getElementById("drawerToggle");
  const drawerClose = document.getElementById("drawerClose");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const brandHomeBtn = document.getElementById("brandHomeBtn");
  const navTree = document.getElementById("navTree");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const toastEl = document.getElementById("toast");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const settingsToggle = document.getElementById("settingsToggle");
  const settingsPopover = document.getElementById("settingsPopover");
  const settingsDot = document.getElementById("settingsDot");
  const settingsDoneBtn = document.getElementById("settingsDoneBtn");
  const topbarResetBtn = document.getElementById("topbarResetBtn");
  const resetModal = document.getElementById("resetModal");
  const resetCancelBtn = document.getElementById("resetCancelBtn");
  const resetCopyAgentBtn = document.getElementById("resetCopyAgentBtn");
  const lightboxEl = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  // Utilities
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripMarkdown(str) {
    return String(str || "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .trim();
  }

  function cleanSectionTitle(title, slug) {
    if (slug && SECTION_SHORT_NAMES[slug]) return SECTION_SHORT_NAMES[slug];
    return String(title || "")
      .replace(/^Section\s+\d+\s*[·\-–—:]\s*/i, "")
      .trim();
  }

  function shortSidebarSectionTitle(sec) {
    const num = Number(String(sec.slug || "").slice(0, 2));
    const names = {
      0: "0. Setup & solution",
      1: "1. Dataverse",
      2: "2. Model-driven & Gen",
      3: "3. Power Automate",
      4: "4. Canvas apps",
      5: "5. Code apps",
      6: "6. CMR apps",
      7: "7. Power Pages",
      8: "8. Copilot Studio",
      9: "9. Pro-dev deep dives",
      10: "10. ALM & cleanup",
    };
    return names[num] || cleanSectionTitle(sec.title, sec.slug);
  }

  function getSimpleSummary(ch) {
    if (CHAPTER_SUMMARIES[ch.id]) return CHAPTER_SUMMARIES[ch.id];
    const raw = stripMarkdown(ch.goal || ch.intro || "");
    const first = raw.split(/(?<=[.!])\s+/)[0] || raw;
    return first.length > 180 ? `${first.slice(0, 177).trim()}...` : first;
  }

  function getSectionSummary(sec) {
    if (SECTION_SUMMARIES[sec.slug]) return SECTION_SUMMARIES[sec.slug];
    const raw = stripMarkdown(sec.summary || "");
    const first = raw.split(/(?<=[.!])\s+/)[0] || raw;
    return first.length > 130 ? `${first.slice(0, 127).trim()}...` : first;
  }

  function interpolate(text) {
    const env = (state.envAlias || "").trim() || "my-lab-env";
    const sol = (state.solutionName || "").trim() || "ContosoEquipmentHub";
    const pfx = (state.publisherPrefix || "").trim() || "dny";
    return String(text || "")
      .replace(/<YOUR_ENV_ALIAS>/g, env)
      .replace(/<YOUR_SOLUTION_NAME>/g, sol)
      .replace(/<YOUR_PREFIX>/g, pfx);
  }

  function hasPlaceholders(text) {
    return /<YOUR_(?:ENV_ALIAS|SOLUTION_NAME|PREFIX)>/.test(String(text || ""));
  }

  function resolveRelativeLabTarget(href) {
    const raw = String(href || "").trim();
    const labQ = /^\?lab=([^&#]+)/i.exec(raw);
    if (labQ) return decodeURIComponent(labQ[1]);
    const clean = raw.split("#")[0].replace(/^\.\//, "");
    if (!clean || /^https?:\/\//i.test(clean) || /^mailto:/i.test(clean)) return null;
    if (/WELCOME\.md$/i.test(clean)) return "welcome";
    const norm = clean.replace(/^(\.\.\/)+/, "");
    const foundCh = allChapters.find((c) => {
      const cf = String(c.file || "");
      return cf === norm || cf.endsWith(`/${norm}`) || cf.endsWith(norm);
    });
    if (foundCh) return foundCh.id;
    const foundSec = manifest.sections.find((s) => {
      const rf = String(s.readmeFile || "");
      return rf === norm || rf.endsWith(`/${norm}`);
    });
    if (foundSec) return `sec:${foundSec.slug}`;
    const foundGuide = manifest.sections.find((s) => {
      const kf = s.knowledge && String(s.knowledge.file || "");
      return kf && (kf === norm || kf.endsWith(`/${norm}`));
    });
    if (foundGuide) return `guide:${foundGuide.slug}`;
    return null;
  }

  function renderCopyUrlPill(url, labelText) {
    const cleanUrl = String(url || MANAGED_APPS_URL);
    const display = labelText || cleanUrl;
    return `<button type="button" class="copy-url-pill" data-copy-url="${escapeHtml(cleanUrl)}" title="Click to copy ${escapeHtml(cleanUrl)}">${COPY_SVG}<span>${escapeHtml(display)}</span></button>`;
  }

  function formatInline(str) {
    const tokens = [];
    const stash = (html) => {
      const idx = tokens.length;
      tokens.push(html);
      return `\u0000${idx}\u0000`;
    };

    let s = String(str || "");
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/managedapps\.cloud\.microsoft\/?)\)/gi, () =>
      stash(renderCopyUrlPill(MANAGED_APPS_URL, MANAGED_APPS_URL))
    );
    s = s.replace(/`((?:https?:\/\/)?managedapps\.cloud\.microsoft\/?)`/gi, () =>
      stash(renderCopyUrlPill(MANAGED_APPS_URL, MANAGED_APPS_URL))
    );
    s = s.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`));
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const internal = resolveRelativeLabTarget(href);
      const renderedLabel = formatInline(label);
      if (internal) {
        return stash(
          `<a href="?lab=${encodeURIComponent(internal)}" data-jump-lab="${escapeHtml(internal)}">${renderedLabel}</a>`
        );
      }
      if (/^https?:\/\//i.test(href)) {
        return stash(
          `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${renderedLabel}</a>`
        );
      }
      if (/^\.\.\//.test(href)) {
        const cleaned = href.replace(/^(\.\.\/)+/, "");
        return stash(
          `<a href="https://github.com/${escapeHtml(manifest.repoSlug)}/blob/main/${escapeHtml(cleaned)}" target="_blank" rel="noopener">${renderedLabel}</a>`
        );
      }
      return stash(renderedLabel);
    });

    s = escapeHtml(s);
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    s = s.replace(/\u0000(\d+)\u0000/g, (_, idx) => tokens[Number(idx)] || "");
    return s;
  }

  function renderMarkdownBlock(md) {
    const raw = String(md || "").trim();
    if (!raw) return "";

    const lines = raw.split("\n");
    const blocks = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        i++;
        continue;
      }

      if (/^<details\b/i.test(line.trim())) {
        let summary = "More details";
        const bodyLines = [];
        i++;
        while (i < lines.length && !/^<\/details>/i.test(lines[i].trim())) {
          const sm = lines[i].match(/<summary>(.*?)<\/summary>/i);
          if (sm) summary = sm[1].trim();
          else bodyLines.push(lines[i]);
          i++;
        }
        i++;
        blocks.push({ type: "details", summary, body: bodyLines.join("\n").trim() });
        continue;
      }

      if (/^```/.test(line.trim())) {
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i].trim())) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        blocks.push({ type: "code", text: codeLines.join("\n") });
        continue;
      }

      if (/^###+\s+/.test(line.trim())) {
        blocks.push({ type: "subhead", text: line.trim().replace(/^###+\s+/, "") });
        i++;
        continue;
      }

      if (/^>\s?/.test(line.trim())) {
        const qLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
          qLines.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        blocks.push({ type: "quote", lines: qLines });
        continue;
      }

      if (
        line.trim().startsWith("|") &&
        i + 1 < lines.length &&
        /^\|[\s:-]+\|/.test(lines[i + 1].trim())
      ) {
        const parseRow = (row) =>
          row
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((cell) => cell.trim());
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        blocks.push({ type: "table", headers, rows });
        continue;
      }

      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
          if (/^\s*[-*]\s+/.test(lines[i])) {
            items.push(lines[i].replace(/^\s*[-*]\s+/, "").trim());
          } else if (items.length) {
            items[items.length - 1] += " " + lines[i].trim();
          }
          i++;
        }
        blocks.push({ type: "ul", items });
        continue;
      }

      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && (/^\s*\d+\.\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) {
          if (/^\s*\d+\.\s+/.test(lines[i])) {
            items.push(lines[i].replace(/^\s*\d+\.\s+/, "").trim());
          } else if (items.length) {
            items[items.length - 1] += " " + lines[i].trim();
          }
          i++;
        }
        blocks.push({ type: "ol", items });
        continue;
      }

      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(```|###+\s+|>\s?|<details\b|\s*[-*]\s+|\s*\d+\.\s+)/i.test(lines[i]) &&
        !(
          lines[i].trim().startsWith("|") &&
          i + 1 < lines.length &&
          /^\|[\s:-]+\|/.test(lines[i + 1].trim())
        )
      ) {
        pLines.push(lines[i].trim());
        i++;
      }
      if (pLines.length) blocks.push({ type: "p", text: pLines.join(" ") });
    }

    return blocks
      .map((b) => {
        if (b.type === "p") return `<p>${formatInline(b.text)}</p>`;
        if (b.type === "subhead") return `<h4 class="md-subhead">${formatInline(b.text)}</h4>`;
        if (b.type === "code") return `<pre class="md-code"><code>${escapeHtml(b.text)}</code></pre>`;
        if (b.type === "ul") {
          return `<ul>${b.items.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ul>`;
        }
        if (b.type === "ol") {
          return `<ol>${b.items.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ol>`;
        }
        if (b.type === "details") {
          return `
            <details class="md-details">
              <summary>${formatInline(b.summary)}</summary>
              <div class="md-details-body">${renderMarkdownBlock(b.body)}</div>
            </details>`;
        }
        if (b.type === "quote") {
          const first = b.lines[0] || "";
          const alertMatch = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i.exec(first);
          if (alertMatch) {
            const kind = alertMatch[1].toLowerCase();
            const heading = alertMatch[2].trim() || alertMatch[1];
            const rest = b.lines.slice(1).join("\n").trim();
            return `
              <div class="md-callout ${escapeHtml(kind)}">
                <div class="md-callout-title">${formatInline(heading)}</div>
                ${rest ? `<div class="md-callout-body">${renderMarkdownBlock(rest)}</div>` : ""}
              </div>`;
          }
          return `<blockquote class="md-quote">${renderMarkdownBlock(b.lines.join("\n"))}</blockquote>`;
        }
        if (b.type === "table") {
          return `
            <div class="table-wrap">
              <table>
                <thead><tr>${b.headers.map((h) => `<th>${formatInline(h)}</th>`).join("")}</tr></thead>
                <tbody>${b.rows
                  .map((r) => `<tr>${r.map((c) => `<td>${formatInline(c)}</td>`).join("")}</tr>`)
                  .join("")}</tbody>
              </table>
            </div>`;
        }
        return "";
      })
      .join("");
  }

  // Toast & clipboard
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  const copyResetTimers = new WeakMap();

  async function copyText(text, label, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(label || "Copied to clipboard");
    if (btn) {
      if (!btn.dataset.origHtml) {
        btn.dataset.origHtml = btn.innerHTML;
      }
      if (copyResetTimers.has(btn)) {
        clearTimeout(copyResetTimers.get(btn));
      }
      btn.classList.add("is-copied");
      const isUrlBtn = btn.hasAttribute("data-copy-url");
      btn.innerHTML = isUrlBtn
        ? `${CHECK_SVG}<span>Copied · ${escapeHtml(text)}</span>`
        : `${CHECK_SVG}<span>Copied</span>`;
      const tid = setTimeout(() => {
        btn.classList.remove("is-copied");
        if (btn.dataset.origHtml) {
          btn.innerHTML = btn.dataset.origHtml;
          delete btn.dataset.origHtml;
        }
        copyResetTimers.delete(btn);
      }, 1600);
      copyResetTimers.set(btn, tid);
    }
  }

  function renderSurfaceButton(key, opts) {
    const sf = SURFACES[key];
    if (!sf) return "";
    const compact = Boolean(opts && opts.compact);
    const jumpLab = opts && opts.jumpLab;
    const customLabel = (opts && opts.label) || sf.label;
    if (jumpLab) {
      return `<button type="button" class="surface-btn ${sf.cls}" data-jump-lab="${escapeHtml(jumpLab)}" title="${escapeHtml((opts && opts.title) || sf.hint)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(customLabel)}</span></button>`;
    }
    if (compact) {
      return `<span class="surface-btn compact ${sf.cls}" title="${escapeHtml(sf.hint)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(customLabel)}</span></span>`;
    }
    if (sf.copyUrl) {
      return `<button type="button" class="surface-btn ${sf.cls}" data-copy-url="${escapeHtml(sf.copyUrl)}" title="${escapeHtml(sf.hint)}" aria-label="Copy ${escapeHtml(sf.copyUrl)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(customLabel)}</span>${COPY_SVG.replace("<svg ", '<svg class="surface-copy" ')}</button>`;
    }
    if (sf.url) {
      return `<a class="surface-btn ${sf.cls}" href="${escapeHtml(sf.url)}" target="_blank" rel="noopener" title="${escapeHtml(sf.hint)}" aria-label="${escapeHtml(sf.hint)} (opens in new tab)"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(customLabel)}</span>${EXT_SVG}</a>`;
    }
    return `<button type="button" class="surface-btn ${sf.cls}" data-cli-cmd="${escapeHtml(sf.copyCmd || "pac env who")}" title="${escapeHtml(sf.hint)}"><span class="surface-dot" aria-hidden="true"></span><span>${escapeHtml(customLabel)}</span>${COPY_SVG.replace("<svg ", '<svg class="surface-copy" ')}</button>`;
  }

  function renderSurfaceBar(keys, labelText) {
    if (!Array.isArray(keys) || !keys.length) return "";
    return `
      <div class="surface-bar" aria-label="Tools and surfaces used">
        <span class="surface-bar-label">${escapeHtml(labelText || "Run in:")}</span>
        ${keys.map((k) => renderSurfaceButton(k)).join("")}
      </div>`;
  }

  function bindSurfaceButtons() {
    chapterView.querySelectorAll("[data-cli-cmd]").forEach((btn) => {
      if (btn.dataset.boundCli) return;
      btn.dataset.boundCli = "1";
      btn.addEventListener("click", () => {
        const cmd = btn.getAttribute("data-cli-cmd") || "pac env who";
        copyText(cmd, `Copied "${cmd}"`, btn);
      });
    });
  }

  // Theme & Settings Popover & Modals
  function applyTheme(theme, suppressTransitions) {
    if (suppressTransitions) {
      document.documentElement.classList.add("theme-switching");
    }
    document.documentElement.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    if (suppressTransitions) {
      void document.documentElement.offsetHeight;
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("theme-switching");
      });
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }

  const initTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  applyTheme(initTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(cur === "dark" ? "light" : "dark", true);
    });
  }

  function updateSettingsIndicator() {
    if (!settingsDot) return;
    const isCustom =
      (state.envAlias || "my-lab-env") !== "my-lab-env" ||
      (state.solutionName || "ContosoEquipmentHub") !== "ContosoEquipmentHub" ||
      (state.publisherPrefix || "dny") !== "dny";
    settingsDot.hidden = !isCustom;
  }

  function setSettingsOpen(open, focusEnv) {
    if (!settingsPopover || !settingsToggle) return;
    settingsPopover.hidden = !open;
    settingsToggle.setAttribute("aria-expanded", String(open));
    if (open && focusEnv && envInput) envInput.focus();
  }

  if (settingsToggle) {
    settingsToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setSettingsOpen(settingsPopover.hidden, false);
    });
  }
  if (settingsDoneBtn) {
    settingsDoneBtn.addEventListener("click", () => setSettingsOpen(false));
  }
  document.addEventListener("click", (e) => {
    if (
      settingsPopover &&
      !settingsPopover.hidden &&
      !settingsPopover.contains(e.target) &&
      e.target !== settingsToggle &&
      !settingsToggle.contains(e.target)
    ) {
      setSettingsOpen(false);
    }
  });

  function setDrawerOpen(open) {
    if (!sidebarEl) return;
    sidebarEl.classList.toggle("open", open);
    if (drawerBackdrop) {
      drawerBackdrop.classList.toggle("open", open);
      drawerBackdrop.setAttribute("aria-hidden", String(!open));
    }
    if (drawerToggle) drawerToggle.setAttribute("aria-expanded", String(open));
  }

  if (drawerToggle) drawerToggle.addEventListener("click", () => setDrawerOpen(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));

  function openResetModal() {
    setSettingsOpen(false);
    if (!resetModal) return;
    resetModal.classList.add("open");
    resetModal.setAttribute("aria-hidden", "false");
  }

  function closeResetModal() {
    if (!resetModal) return;
    resetModal.classList.remove("open");
    resetModal.setAttribute("aria-hidden", "true");
  }

  if (topbarResetBtn) topbarResetBtn.addEventListener("click", openResetModal);
  if (resetCancelBtn) resetCancelBtn.addEventListener("click", closeResetModal);
  if (resetModal) {
    resetModal.addEventListener("click", (e) => {
      if (e.target === resetModal) closeResetModal();
    });
  }
  if (resetCopyAgentBtn) {
    resetCopyAgentBtn.addEventListener("click", () => {
      copyText("Reset lab", 'Copied "Reset lab" for your AI agent', resetCopyAgentBtn);
    });
  }

  function openLightbox(src, caption) {
    if (!lightboxEl || !lightboxMedia) return;
    lightboxMedia.innerHTML = "";
    const img = document.createElement("img");
    img.src = src;
    img.alt = caption || "Lab screenshot";
    lightboxMedia.appendChild(img);
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightboxEl.classList.add("open");
    lightboxEl.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxEl || !lightboxMedia) return;
    lightboxEl.classList.remove("open");
    lightboxEl.setAttribute("aria-hidden", "true");
    lightboxMedia.innerHTML = "";
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxEl) {
    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeResetModal();
      setSettingsOpen(false);
      setDrawerOpen(false);
    }
    if (
      (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) &&
      document.activeElement &&
      !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)
    ) {
      const targetSearch = window.innerWidth > 960 ? searchInput : mobileSearchInput;
      if (targetSearch) {
        e.preventDefault();
        if (window.innerWidth <= 960) setDrawerOpen(true);
        targetSearch.focus();
      }
    }
  });

  if (envInput) {
    envInput.value = state.envAlias || "";
    envInput.addEventListener("input", () => {
      state.envAlias = envInput.value;
      saveState();
      updateSettingsIndicator();
      renderChapter();
    });
  }
  if (solInput) {
    solInput.value = state.solutionName || "";
    solInput.addEventListener("input", () => {
      state.solutionName = solInput.value;
      saveState();
      updateSettingsIndicator();
      renderChapter();
    });
  }
  if (prefixInput) {
    prefixInput.value = state.publisherPrefix || "";
    prefixInput.addEventListener("input", () => {
      state.publisherPrefix = prefixInput.value;
      saveState();
      updateSettingsIndicator();
      renderChapter();
    });
  }
  updateSettingsIndicator();

  function syncSearch(val) {
    state.search = val;
    if (searchInput && searchInput.value !== val) searchInput.value = val;
    if (mobileSearchInput && mobileSearchInput.value !== val) mobileSearchInput.value = val;
    renderNav();
  }

  if (searchInput) {
    searchInput.value = state.search || "";
    searchInput.addEventListener("input", () => syncSearch(searchInput.value));
  }
  if (mobileSearchInput) {
    mobileSearchInput.value = state.search || "";
    mobileSearchInput.addEventListener("input", () => syncSearch(mobileSearchInput.value));
  }

  function syncTrackButtons() {
    document.querySelectorAll(".track-filter-btn").forEach((btn) => {
      const isActive = btn.dataset.track === state.trackFilter;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  document.querySelectorAll(".track-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.trackFilter = btn.dataset.track || "all";
      saveState();
      syncTrackButtons();
      renderNav();
    });
  });
  syncTrackButtons();

  if (brandHomeBtn) {
    brandHomeBtn.addEventListener("click", () => navigateTo("welcome"));
  }

  // Progress & Navigation
  function updateProgress() {
    const total = allChapters.length;
    const doneCount = allChapters.filter((c) => state.completed.includes(c.id)).length;
    if (progressText) progressText.textContent = `${doneCount} / ${total}`;
    if (progressFill) {
      const ratio = total ? doneCount / total : 0;
      progressFill.style.transform = `scaleX(${ratio})`;
    }
  }

  function toggleComplete(id, forceVal) {
    const idx = state.completed.indexOf(id);
    const shouldAdd = typeof forceVal === "boolean" ? forceVal : idx === -1;
    if (shouldAdd && idx === -1) state.completed.push(id);
    if (!shouldAdd && idx !== -1) state.completed.splice(idx, 1);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("done")) {
        const compact = compactDoneIds(state.completed);
        if (compact) url.searchParams.set("done", compact);
        else url.searchParams.delete("done");
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // Ignore history restrictions
    }
    saveState();
    updateProgress();
    renderNav();
  }

  function navigateTo(targetId) {
    state.activeId = targetId;
    saveState();
    const activeSec = getActiveSectionSlug();
    if (activeSec) openSections.add(activeSec);
    setDrawerOpen(false);
    renderNav();
    renderChapter();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindGalleryEvents() {
    chapterView.querySelectorAll(".gallery-card").forEach((card) => {
      const open = () => {
        openLightbox(card.getAttribute("data-gallery-src"), card.getAttribute("data-gallery-alt"));
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function bindJumpLinks() {
    chapterView.querySelectorAll("[data-jump-lab]").forEach((link) => {
      if (link.dataset.boundJump) return;
      link.dataset.boundJump = "1";
      link.addEventListener("click", (e) => {
        const target = link.getAttribute("data-jump-lab");
        if (target) {
          e.preventDefault();
          navigateTo(target);
        }
      });
    });

    chapterView.querySelectorAll("[data-copy-url]").forEach((btn) => {
      if (btn.dataset.boundCopyUrl) return;
      btn.dataset.boundCopyUrl = "1";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const url = btn.getAttribute("data-copy-url") || MANAGED_APPS_URL;
        copyText(url, `Copied ${url}`, btn);
      });
    });
  }

  function renderGalleryGrid(images) {
    if (!Array.isArray(images) || !images.length) return "";
    return `
      <div class="gallery-grid">
        ${images
          .map(
            (img, i) => `
          <figure class="gallery-card" data-gallery-src="${escapeHtml(img.src)}" data-gallery-alt="${escapeHtml(img.alt)}" tabindex="0" role="button" aria-label="Zoom screenshot ${i + 1}: ${escapeHtml(img.alt)}">
            <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
            ${img.alt ? `<figcaption>${escapeHtml(img.alt)}</figcaption>` : ""}
          </figure>`
          )
          .join("")}
      </div>`;
  }

  function dedupeImages(...lists) {
    const seen = new Set();
    const out = [];
    lists.forEach((arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((img) => {
        if (!img || !img.src || seen.has(img.src)) return;
        seen.add(img.src);
        out.push(img);
      });
    });
    return out;
  }

  // Sidebar Navigation
  const CORE_INCLUDE_SECTIONS = ["01-", "02-", "03-", "05-", "08-"];

  function matchesTrackFilter(sec, ch) {
    const slug = String(sec.slug || "");
    if (state.trackFilter === "all") return true;
    if (state.trackFilter === "CMR") {
      return slug.startsWith("00-") || slug.startsWith("01-") || slug.startsWith("06-");
    }
    if (state.trackFilter === "Core") {
      const inCoreSection = CORE_INCLUDE_SECTIONS.some((p) => slug.startsWith(p));
      return String(ch.track || "").startsWith("Core") || inCoreSection;
    }
    if (state.trackFilter === "Extended") {
      return (
        String(ch.track || "").startsWith("Extended") ||
        String(ch.track || "").startsWith("Deep Dive")
      );
    }
    return String(ch.track || "").startsWith(state.trackFilter);
  }

  function renderNav() {
    const q = (state.search || "").toLowerCase().trim();
    navTree.innerHTML = "";
    let anyRendered = false;

    if (manifest.welcome && (!q || "welcome overview intro tracks plugins getting started".includes(q))) {
      anyRendered = true;
      const homeBtn = document.createElement("button");
      homeBtn.type = "button";
      homeBtn.className = `nav-home${state.activeId === "welcome" ? " active" : ""}`;
      if (state.activeId === "welcome") homeBtn.setAttribute("aria-current", "page");
      homeBtn.innerHTML = `${HOME_SVG}<span>Overview</span>`;
      homeBtn.addEventListener("click", () => navigateTo("welcome"));
      navTree.appendChild(homeBtn);
    }

    manifest.sections.forEach((sec) => {
      const chapters = sec.chapters || [];
      const matching = chapters.filter((ch) => {
        if (!matchesTrackFilter(sec, ch)) return false;
        if (!q) return true;
        return (
          ch.id.toLowerCase().includes(q) ||
          ch.title.toLowerCase().includes(q) ||
          getNavChapterTitle(ch).toLowerCase().includes(q) ||
          getSimpleSummary(ch).toLowerCase().includes(q) ||
          (ch.skills || "").toLowerCase().includes(q) ||
          sec.title.toLowerCase().includes(q)
        );
      });
      if (!matching.length) return;
      anyRendered = true;

      const doneInSec = chapters.filter((c) => state.completed.includes(c.id)).length;
      const isOpen = Boolean(q) || openSections.has(sec.slug);

      const group = document.createElement("div");
      group.className = `nav-group${isOpen ? " open" : ""}`;

      const headBtn = document.createElement("button");
      headBtn.type = "button";
      headBtn.className = "nav-group-btn";
      headBtn.setAttribute("aria-expanded", String(isOpen));
      headBtn.innerHTML = `
        ${NAV_CHEVRON_SVG}
        <span class="nav-group-title">${escapeHtml(shortSidebarSectionTitle(sec))}</span>
        <span class="nav-group-count">${doneInSec}/${chapters.length}</span>`;
      headBtn.addEventListener("click", () => {
        if (openSections.has(sec.slug)) openSections.delete(sec.slug);
        else openSections.add(sec.slug);
        renderNav();
      });
      group.appendChild(headBtn);

      const itemsWrap = document.createElement("div");
      itemsWrap.className = "nav-group-items";

      if (!q) {
        const metaRow = document.createElement("div");
        metaRow.className = "nav-meta-links";

        const secKey = `sec:${sec.slug}`;
        const ovBtn = document.createElement("button");
        ovBtn.type = "button";
        ovBtn.className = `nav-meta-link${state.activeId === secKey ? " active" : ""}`;
        ovBtn.textContent = "Overview";
        ovBtn.addEventListener("click", () => navigateTo(secKey));
        metaRow.appendChild(ovBtn);

        if (sec.knowledge) {
          const guideKey = `guide:${sec.slug}`;
          const gdBtn = document.createElement("button");
          gdBtn.type = "button";
          gdBtn.className = `nav-meta-link${state.activeId === guideKey ? " active" : ""}`;
          gdBtn.textContent = "Knowledge";
          gdBtn.addEventListener("click", () => navigateTo(guideKey));
          metaRow.appendChild(gdBtn);
        }
        itemsWrap.appendChild(metaRow);
      }

      let insertedOptionalHeading = false;

      matching.forEach((ch) => {
        const isOpt = !sec.slug.startsWith("09-") && isOptionalChapter(ch);
        if (!q && isOpt && !insertedOptionalHeading) {
          insertedOptionalHeading = true;
          const sub = document.createElement("div");
          sub.className = "nav-sublabel";
          sub.textContent =
            sec.slug.startsWith("06-") || sec.slug.startsWith("08-") || sec.slug.startsWith("03-")
              ? "Optional deep dives"
              : "Optional";
          itemsWrap.appendChild(sub);
        }

        const isDone = state.completed.includes(ch.id);
        const isActive = ch.id === state.activeId;
        const row = document.createElement("div");
        row.className = `nav-row${isActive ? " active" : ""}${isDone ? " done" : ""}${isOpt ? " optional" : ""}`;

        const chk = document.createElement("button");
        chk.type = "button";
        chk.className = "nav-check";
        chk.setAttribute("role", "checkbox");
        chk.setAttribute("aria-checked", String(isDone));
        chk.setAttribute("aria-label", `Mark Lab ${ch.id} as ${isDone ? "incomplete" : "complete"}`);
        chk.innerHTML = isDone ? CHECK_SVG : "";
        chk.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleComplete(ch.id);
          if (
            state.activeId === ch.id ||
            state.activeId === "welcome" ||
            (typeof state.activeId === "string" && state.activeId.startsWith("sec:"))
          ) {
            renderChapter();
          }
        });

        const link = document.createElement("button");
        link.type = "button";
        link.className = "nav-link";
        link.title = stripMarkdown(ch.title);
        if (isActive) link.setAttribute("aria-current", "page");
        link.innerHTML = `<span class="nav-id">${escapeHtml(ch.id)}</span><span class="nav-label">${escapeHtml(getNavChapterTitle(ch))}</span>`;
        link.addEventListener("click", () => navigateTo(ch.id));

        row.appendChild(chk);
        row.appendChild(link);
        itemsWrap.appendChild(row);
      });

      group.appendChild(itemsWrap);
      navTree.appendChild(group);
    });

    if (!anyRendered) {
      const empty = document.createElement("p");
      empty.className = "nav-empty";
      empty.textContent = "No matching chapters.";
      navTree.appendChild(empty);
    }
  }

  // Diagrams (Lab 6.3 and Knowledge Guides)
  function renderFlowStrip(stages, ariaLabel) {
    return `
      <div class="flow-strip" aria-label="${escapeHtml(ariaLabel)}">
        ${stages
          .map(
            (s) => `
          <div class="flow-step">
            <div class="flow-step-head"><span class="flow-step-num">${escapeHtml(s.n)}</span><strong>${escapeHtml(s.t)}</strong></div>
            <code class="flow-step-cmd">${escapeHtml(s.cmd)}</code>
            <span class="flow-step-sub">${escapeHtml(s.sub)}</span>
          </div>`
          )
          .join("")}
      </div>`;
  }

  function renderStackDiagram(layers, ariaLabel) {
    return `
      <div class="stack-diagram" aria-label="${escapeHtml(ariaLabel)}">
        ${layers
          .map(
            (l) => `
          <div class="stack-layer">
            <span class="stack-tag">${escapeHtml(l.tag)}</span>
            <div class="stack-body">
              <strong>${formatInline(l.title)}</strong>
              <span>${formatInline(l.desc)}</span>
            </div>
          </div>`
          )
          .join("")}
      </div>`;
  }

  function renderCmrGitLifecycleVisual() {
    const stages = [
      { n: "1", t: "Sign in", cmd: "ms auth login", sub: "One-time Entra ID login" },
      { n: "2", t: "Create or init", cmd: "ms app create | init", sub: "New app or existing repo" },
      { n: "3", t: "Local dev", cmd: "ms app dev", sub: "Hot reload in Local Player" },
      { n: "4", t: "Push branch", cmd: "git push", sub: "Secret scan; live untouched" },
      { n: "5", t: "Cloud preview", cmd: "ms app play --mode preview", sub: "On-demand branch build" },
      { n: "6", t: "Deploy live", cmd: "ms app deploy", sub: "Stable governed live URL" },
    ];
    return `
      ${renderFlowStrip(stages, "CMR end-to-end lifecycle")}
      <div class="git-branch-box">
        <div class="git-branch-title">Branching, cloud preview, and short-SHA rollback</div>
        <svg class="git-branch-svg" viewBox="0 0 760 158" role="img" aria-label="Git main branch with V1_SHA and V2_SHA commits, feature branch for cloud preview, and rollback to V1_SHA">
          <text x="14" y="46" class="gb-lane-label">main</text>
          <line x1="92" y1="42" x2="640" y2="42" class="gb-line-main" />
          <text x="14" y="106" class="gb-lane-label gb-lane-feat">feat/v2</text>
          <path d="M 210 42 C 236 42, 236 102, 266 102 L 424 102 C 454 102, 454 42, 480 42" class="gb-line-feat" fill="none" />
          <circle cx="150" cy="42" r="8" class="gb-node-v1" />
          <text x="150" y="23" text-anchor="middle" class="gb-commit-lbl">V1_SHA</text>
          <text x="150" y="65" text-anchor="middle" class="gb-sub-lbl">Live v1</text>
          <circle cx="345" cy="102" r="8" class="gb-node-feat" />
          <text x="345" y="128" text-anchor="middle" class="gb-commit-lbl gb-feat-txt">Cloud preview URL</text>
          <text x="345" y="143" text-anchor="middle" class="gb-sub-lbl">ms app play --mode preview --branch feat/shift-banner-v2</text>
          <circle cx="520" cy="42" r="8" class="gb-node-v2" />
          <text x="520" y="23" text-anchor="middle" class="gb-commit-lbl">V2_SHA</text>
          <text x="520" y="65" text-anchor="middle" class="gb-sub-lbl">Live v2 (merged)</text>
          <path d="M 520 53 C 460 88, 220 88, 158 51" class="gb-line-rollback" fill="none" stroke-dasharray="5 4" />
          <polygon points="150,48 162,48 158,57" class="gb-arrow-rollback" />
          <rect x="242" y="61" width="194" height="20" rx="4" class="gb-pill-bg" />
          <text x="339" y="75" text-anchor="middle" class="gb-rollback-txt">Rollback: --commit V1_SHA</text>
          <rect x="646" y="24" width="104" height="36" rx="5" class="gb-live-box" />
          <text x="698" y="40" text-anchor="middle" class="gb-live-title">Live URL</text>
          <text x="698" y="53" text-anchor="middle" class="gb-live-sub">Explicit deploy only</text>
        </svg>
      </div>`;
  }

  function renderGuideVisual(secSlug, heading) {
    if (secSlug.startsWith("01-") && /Tooling|Fits Together/i.test(heading)) {
      return renderStackDiagram(
        [
          { tag: "MCP", title: "Dataverse MCP Server", desc: "Fast conversational discovery, `describe`, SQL `read_query`, and single-record ops" },
          { tag: "CLI", title: "Dataverse CLI (`dataverse`) & PAC CLI (`pac`)", desc: "Authenticated API requests, solution export/import/unpack, and environment auth" },
          { tag: "SDK", title: "Python SDK (`PowerPlatform-Dataverse-Client`)", desc: "Scripted schema/metadata CRUD, batch upserts, and reproducible automation" },
          { tag: "API", title: "Dataverse OData Web API (`v9.2`) + FetchXML", desc: "Underlying REST layer for complex aggregates, Alternate Key PATCH, and FormXML" },
        ],
        "Dataverse Tooling Layers"
      );
    }
    if (secSlug.startsWith("05-") && /Local Preview|Inner Loop/i.test(heading)) {
      return renderFlowStrip(
        [
          { n: "1", t: "Baseline push", cmd: "pa app push --solution-id", sub: "One-time scaffold into your solution" },
          { n: "2", t: "Generate types", cmd: "pa app add data-source", sub: "Typed Dataverse & M365 clients" },
          { n: "3", t: "Local play", cmd: "npm run dev", sub: "Hot reload inside real Power Apps host" },
          { n: "4", t: "Ship to solution", cmd: "npm run build && pa app push", sub: "Updates hosted app in your solution" },
        ],
        "Power Apps Code Apps Inner Loop"
      );
    }
    if (secSlug.startsWith("06-") && /Inner Loop|Git/i.test(heading)) {
      return renderFlowStrip(
        [
          { n: "1", t: "Local dev", cmd: "ms app dev", sub: "Vite hot reload inside App Player" },
          { n: "2", t: "Git push", cmd: "git push", sub: "Saves code + Secret Scan (live untouched)" },
          { n: "3", t: "Cloud preview", cmd: "ms app play --mode preview", sub: "On-demand build for any branch/commit" },
          { n: "4", t: "Deploy live", cmd: "ms app deploy", sub: "Explicit promotion to stable live URL" },
          { n: "5", t: "Rollback", cmd: "--commit <sha>", sub: "Instant revert to any past commit" },
        ],
        "5-stage Git-native Inner Loop"
      );
    }
    if (secSlug.startsWith("06-") && /How It Fits Together|Architecture/i.test(heading)) {
      return renderStackDiagram(
        [
          { tag: "Layer 1", title: "Coding Agent + CMR Plugin", desc: "25 guided skills in GitHub Copilot or Claude Code" },
          { tag: "Layer 2", title: "Global `ms` CLI (`@microsoft/cmr-cli`)", desc: "Auth, scaffold, connectors, Git, preview, deploy & share" },
          { tag: "Layer 3", title: "Your React / Vite repo", desc: "`ms.config.json`, typed `generated/` services & `@microsoft/cmr-apps`" },
          { tag: "Layer 4", title: "Copilot Managed Runtime host", desc: "Microsoft hosting, Entra ID SSO, CSP, DLP/ACP & Purview audit" },
        ],
        "Copilot Managed Runtime 4-Layer Architecture"
      );
    }
    return "";
  }

  // Welcome View (simplified, single-screen overview)
  function renderWelcomeView() {
    const w = manifest.welcome;
    if (!w) {
      navigateTo(allChapters[0] ? allChapters[0].id : "0.1");
      return;
    }

    const nextOpen =
      allChapters.find((c) => !state.completed.includes(c.id)) ||
      allChapters[0];
    const hasProgress = state.completed.length > 0;
    const primaryLabel = hasProgress
      ? `Continue Lab ${nextOpen.id}`
      : `Start Lab ${nextOpen.id}`;
    const cmrSec = manifest.sections.find((s) => s.slug.startsWith("06-"));
    const images = Array.isArray(w.images) ? w.images : [];
    const blocks = Array.isArray(w.blocks) ? w.blocks : [];
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${w.file}`;

    const trackCardsHtml = manifest.sections
      .map((sec) => {
        const num = Number(String(sec.slug || "").slice(0, 2));
        const name = cleanSectionTitle(sec.title, sec.slug);
        const total = (sec.chapters || []).length;
        const done = (sec.chapters || []).filter((c) => state.completed.includes(c.id)).length;
        const desc = getSectionSummary(sec);
        const allDone = done === total && total > 0;
        const statText =
          done > 0
            ? `${done} / ${total} done`
            : `${total} ${total === 1 ? "chapter" : "chapters"}`;

        return `
          <button class="track-card" type="button" data-sec-slug="${escapeHtml(sec.slug)}">
            <span class="track-card-top">
              <span class="track-tag">Section ${num}</span>
              <span class="track-stat${allDone ? " complete" : ""}">${escapeHtml(statText)}</span>
            </span>
            <span class="track-name">${escapeHtml(name)}</span>
            <span class="track-desc">${escapeHtml(desc)}</span>
          </button>`;
      })
      .join("");

    // 12th companion card balances the 2-column grid (6 even rows of 2, zero orphans)
    const companionCmrCardHtml = `
      <a class="track-card track-card-external" href="https://danieag.github.io/copilot-managed-runtime-lab/" target="_blank" rel="noopener">
        <span class="track-card-top">
          <span class="track-tag">CMR-Only Deep Dive</span>
          <span class="track-stat track-stat-ext"><span>33 chapters</span>${EXT_SVG}</span>
        </span>
        <span class="track-name">Detailed Copilot Managed Runtime Lab</span>
        <span class="track-desc">Only want to learn CMR? Open the dedicated companion portal covering Cowork, Code, Studio, Lovable, CLI, and Admin.</span>
      </a>`;

    const refItems = blocks.map((b) => ({
      title: b.heading,
      body: renderMarkdownBlock(interpolate(b.body)),
      isGallery: false,
    }));
    if (images.length) {
      refItems.push({
        title: "Screenshots",
        meta: `${images.length} screenshots`,
        body: renderGalleryGrid(images),
        isGallery: true,
      });
    }

    chapterView.innerHTML = `
      <div class="title-row">
        <div class="title-block">
          <h1 class="page-title">Power Platform &amp; CMR Labs</h1>
          <p class="simple-explain">Hands-on prompts to test Microsoft's official Power Platform, Dataverse, Copilot Managed Runtime, and Copilot Studio plugins against one shared scenario.</p>
        </div>
        <div class="title-actions">
          ${cmrSec ? `<button id="welcomeCmrBtn" class="btn-subtle" type="button">CMR track</button>` : ""}
          <button id="welcomeStartBtn" class="btn-primary" type="button">${escapeHtml(primaryLabel)}</button>
        </div>
      </div>

      <section class="arch-panel" aria-label="How the connected labs fit together">
        <div class="arch-panel-head">
          <h2 class="arch-panel-title">How the lab fits together</h2>
          <span class="arch-panel-hint">Click any workload to jump straight to its track</span>
        </div>
        <div class="arch-flow">
          <div class="arch-stage">
            <div class="arch-stage-label">1. Foundation</div>
            <div class="arch-nodes">
              ${renderSurfaceButton("pac", { jumpLab: "0.1", label: "0.1 Env", title: "Jump to Lab 0.1: Pick Environment" })}
              ${renderSurfaceButton("maker", { jumpLab: "0.2", label: "0.2 Solution", title: "Jump to Lab 0.2: Solution Setup" })}
              ${renderSurfaceButton("dv", { jumpLab: "sec:01-dataverse", label: "Dataverse", title: "Jump to Section 1: Dataverse" })}
            </div>
          </div>
          <div class="arch-connector" aria-hidden="true">${ARROW_SVG}</div>
          <button type="button" class="arch-stage arch-stage-core" data-jump-lab="sec:01-dataverse" title="Jump to Section 1: Shared Dataverse Core">
            <div class="arch-stage-label">2. One shared solution</div>
            <div class="arch-core-name">${escapeHtml(interpolate("<YOUR_SOLUTION_NAME>"))}</div>
            <div class="arch-core-meta">4 linked Dataverse tables, 5 sites, alternate keys &amp; live sync across every app</div>
          </button>
          <div class="arch-connector" aria-hidden="true">${ARROW_SVG}</div>
          <div class="arch-stage">
            <div class="arch-stage-label">3. Build across 8 workloads</div>
            <div class="arch-nodes">
              ${renderSurfaceButton("maker", { jumpLab: "sec:02-model-apps-genpage", label: "Model-Driven", title: "Jump to Section 2: Model-Driven & GenPages" })}
              ${renderSurfaceButton("automate", { jumpLab: "sec:03-power-automate", label: "Automate", title: "Jump to Section 3: Power Automate" })}
              ${renderSurfaceButton("canvas", { jumpLab: "sec:04-canvas-apps", label: "Canvas", title: "Jump to Section 4: Canvas Apps" })}
              ${renderSurfaceButton("codeapp", { jumpLab: "sec:05-code-apps", label: "Code Apps", title: "Jump to Section 5: Code Apps" })}
              ${renderSurfaceButton("portal", { jumpLab: "sec:06-copilot-managed-runtime", label: "CMR Apps", title: "Jump to Section 6: Copilot Managed Runtime" })}
              ${renderSurfaceButton("pages", { jumpLab: "sec:07-power-pages", label: "Power Pages", title: "Jump to Section 7: Power Pages" })}
              ${renderSurfaceButton("studio", { jumpLab: "sec:08-copilot-studio", label: "Copilot Studio", title: "Jump to Section 8: Copilot Studio" })}
              ${renderSurfaceButton("ppac", { jumpLab: "sec:09-pro-dev-deep-dives", label: "Pro-Dev", title: "Jump to Section 9: Pro-Dev Deep Dives" })}
            </div>
          </div>
        </div>
      </section>

      <section class="canvas-section">
        <div class="canvas-section-head">
          <h2 class="section-h2">Choose a track</h2>
          <span class="section-sub num">${allChapters.length} chapters across ${manifest.sections.length} sections</span>
        </div>
        <div class="track-grid">${trackCardsHtml}${companionCmrCardHtml}</div>
      </section>

      ${
        refItems.length
          ? `
        <div class="ref-toolbar">
          <span class="ref-toolbar-label">Getting started &amp; visual preview</span>
          <button id="toggleLabDetailsBtn" class="ref-expand-btn" type="button">Expand all</button>
        </div>
        <div class="ref-list" aria-label="Getting started details">
          ${refItems
            .map(
              (item) => `
            <details class="ref-item">
              <summary class="ref-summary">
                <span class="ref-summary-left"><span>${escapeHtml(item.title)}</span></span>
                <span class="ref-summary-right">${item.meta ? `<span class="ref-meta">${escapeHtml(item.meta)}</span>` : ""}${CHEVRON_SVG}</span>
              </summary>
              <div class="ref-body${item.isGallery ? "" : " prose"}">${item.body}</div>
            </details>`
            )
            .join("")}
        </div>`
          : ""
      }

      <footer class="chapter-footer">
        <div class="footer-left"></div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right"></div>
      </footer>
    `;

    const startBtn = document.getElementById("welcomeStartBtn");
    if (startBtn && nextOpen) startBtn.addEventListener("click", () => navigateTo(nextOpen.id));
    const cmrBtn = document.getElementById("welcomeCmrBtn");
    if (cmrBtn && cmrSec) cmrBtn.addEventListener("click", () => navigateTo(`sec:${cmrSec.slug}`));

    chapterView.querySelectorAll(".track-card[data-sec-slug]").forEach((card) => {
      card.addEventListener("click", () => {
        const slug = card.getAttribute("data-sec-slug");
        if (slug) navigateTo(`sec:${slug}`);
      });
    });

    bindExpandAllDetails();
    bindGalleryEvents();
    bindJumpLinks();
  }

  // Section Overview
  function renderSectionOverview(slug) {
    const secIdx = manifest.sections.findIndex((s) => s.slug === slug);
    const sec = manifest.sections[secIdx];
    if (!sec) {
      renderWelcomeView();
      return;
    }

    const chapters = sec.chapters || [];
    const firstCh = chapters[0] || null;
    const prevSec = secIdx > 0 ? manifest.sections[secIdx - 1] : null;
    const nextSec = secIdx < manifest.sections.length - 1 ? manifest.sections[secIdx + 1] : null;
    const doneInSec = chapters.filter((c) => state.completed.includes(c.id)).length;
    const secNum = Number(String(sec.slug || "").slice(0, 2));
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${sec.readmeFile}`;

    const chaptersHtml = chapters
      .map((ch) => {
        const isDone = state.completed.includes(ch.id);
        const isOpt = !sec.slug.startsWith("09-") && isOptionalChapter(ch);
        const sfKeys = CHAPTER_SURFACES[ch.id] || [];
        const kindPill = isOpt ? '<span class="ch-kind-pill">Optional</span>' : "";
        return `
          <div class="track-ch-row${isDone ? " done" : ""}">
            <button class="nav-check chapter-check" type="button" data-check-id="${escapeHtml(ch.id)}" role="checkbox" aria-checked="${isDone}" aria-label="Mark Lab ${escapeHtml(ch.id)} as ${isDone ? "incomplete" : "complete"}">${isDone ? CHECK_SVG : ""}</button>
            <button class="track-ch-open" type="button" data-ch-id="${escapeHtml(ch.id)}">
              <span class="track-ch-main">
                <span class="track-ch-heading">
                  <span class="track-ch-id">${escapeHtml(ch.id)}</span>
                  <span class="track-ch-title">${escapeHtml(cleanChapterHeading(ch.title))}</span>
                  ${kindPill}
                </span>
                <span class="track-ch-summary">${escapeHtml(getSimpleSummary(ch))}</span>
                ${sfKeys.length ? `<span class="track-ch-surfaces">${sfKeys.map((k) => renderSurfaceButton(k, { compact: true })).join("")}</span>` : ""}
              </span>
              <span class="track-ch-time">${escapeHtml(ch.time || "")}</span>
            </button>
          </div>`;
      })
      .join("");

    const refBlocks = [];
    if (firstCh && firstCh.prereq) {
      refBlocks.push({
        title: "Prerequisites",
        body: renderMarkdownBlock(interpolate(firstCh.prereq)),
      });
    }
    (sec.introBlocks || []).forEach((b) => {
      if (b.heading && b.body) {
        refBlocks.push({
          title: b.heading,
          body: renderMarkdownBlock(interpolate(b.body)),
        });
      }
    });
    if (Array.isArray(sec.images) && sec.images.length) {
      refBlocks.push({
        title: "Screenshots",
        meta: `${sec.images.length} ${sec.images.length === 1 ? "screenshot" : "screenshots"}`,
        body: renderGalleryGrid(sec.images),
        isGallery: true,
      });
    }

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <div class="breadcrumb">
          <button id="crumbHome" class="crumb-btn" type="button">Overview</button>
          <span class="crumb-sep">/</span>
          <span>Section ${secNum}</span>
        </div>
        <span class="meta-time num">${doneInSec} / ${chapters.length} done</span>
      </div>

      <div class="title-row">
        <div class="title-block">
          <h1 class="page-title">${escapeHtml(cleanSectionTitle(sec.title, sec.slug))}</h1>
          <p class="simple-explain">${escapeHtml(getSectionSummary(sec))}</p>
        </div>
        <div class="title-actions">
          ${sec.knowledge ? `<button id="openKnowledgeBtn" class="btn-subtle" type="button">Knowledge guide</button>` : ""}
          ${firstCh ? `<button id="startFirstChBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>` : ""}
        </div>
      </div>

      <section class="canvas-section">
        <div class="canvas-section-head">
          <h2 class="section-h2">Chapters</h2>
          <span class="section-sub num">${chapters.length} in this track</span>
        </div>
        <div class="chapter-list">${chaptersHtml}</div>
      </section>

      ${
        refBlocks.length
          ? `
        <div class="ref-toolbar">
          <span class="ref-toolbar-label">Track details</span>
          <button id="toggleLabDetailsBtn" class="ref-expand-btn" type="button">Expand all</button>
        </div>
        <div class="ref-list" aria-label="Track details">
          ${refBlocks
            .map(
              (rb) => `
            <details class="ref-item">
              <summary class="ref-summary">
                <span class="ref-summary-left"><span>${escapeHtml(rb.title)}</span></span>
                <span class="ref-summary-right">${rb.meta ? `<span class="ref-meta">${escapeHtml(rb.meta)}</span>` : ""}${CHEVRON_SVG}</span>
              </summary>
              <div class="ref-body${rb.isGallery ? "" : " prose"}">${rb.body}</div>
            </details>`
            )
            .join("")}
        </div>`
          : ""
      }

      <footer class="chapter-footer">
        <div class="footer-left">
          ${prevSec ? `<button id="prevSecBtn" class="btn-text-muted" type="button">Previous track</button>` : `<button id="backHomeBtn" class="btn-text-muted" type="button">All tracks</button>`}
        </div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right">
          ${nextSec ? `<button id="nextSecBtn" class="btn-text" type="button">Next track</button>` : ""}
        </div>
      </footer>
    `;

    const crumbHome = document.getElementById("crumbHome");
    if (crumbHome) crumbHome.addEventListener("click", () => navigateTo("welcome"));
    const startFirstChBtn = document.getElementById("startFirstChBtn");
    if (startFirstChBtn && firstCh) startFirstChBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const openKnowledgeBtn = document.getElementById("openKnowledgeBtn");
    if (openKnowledgeBtn && sec.knowledge) openKnowledgeBtn.addEventListener("click", () => navigateTo(`guide:${sec.slug}`));
    const backHomeBtn = document.getElementById("backHomeBtn");
    if (backHomeBtn) backHomeBtn.addEventListener("click", () => navigateTo("welcome"));
    const prevSecBtn = document.getElementById("prevSecBtn");
    if (prevSecBtn && prevSec) prevSecBtn.addEventListener("click", () => navigateTo(`sec:${prevSec.slug}`));
    const nextSecBtn = document.getElementById("nextSecBtn");
    if (nextSecBtn && nextSec) nextSecBtn.addEventListener("click", () => navigateTo(`sec:${nextSec.slug}`));

    chapterView.querySelectorAll(".track-ch-open").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-ch-id");
        if (cid) navigateTo(cid);
      });
    });

    chapterView.querySelectorAll(".chapter-check").forEach((chk) => {
      chk.addEventListener("click", (e) => {
        e.stopPropagation();
        const cid = chk.getAttribute("data-check-id");
        if (!cid) return;
        toggleComplete(cid);
        renderSectionOverview(slug);
      });
    });

    bindExpandAllDetails();
    bindGalleryEvents();
    bindJumpLinks();
  }

  // Knowledge Guide View (all topics collapsible, screenshots at bottom)
  function renderKnowledgeGuide(slug) {
    const sec = manifest.sections.find((s) => s.slug === slug);
    if (!sec || !sec.knowledge) {
      renderSectionOverview(slug);
      return;
    }

    const k = sec.knowledge;
    const firstCh = sec.chapters && sec.chapters[0] ? sec.chapters[0] : null;
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${k.file}`;
    const blocks = Array.isArray(k.blocks) ? k.blocks : [];
    const images = Array.isArray(k.images) ? k.images : [];
    const introPlain = stripMarkdown(k.intro || "").split(/(?<=[.!])\s+/)[0] || getSectionSummary(sec);

    const topicsHtml = blocks
      .map((b) => {
        const cleanHeading = stripMarkdown(String(b.heading || "").replace(/^\d+\.\s*/, ""));
        return `
          <details class="ref-item">
            <summary class="ref-summary">
              <span class="ref-summary-left"><span>${escapeHtml(cleanHeading)}</span></span>
              <span class="ref-summary-right">${CHEVRON_SVG}</span>
            </summary>
            <div class="ref-body prose">
              ${renderGuideVisual(sec.slug, b.heading)}
              ${renderMarkdownBlock(interpolate(b.body))}
            </div>
          </details>`;
      })
      .join("");

    const screenshotsHtml = images.length
      ? `
        <details class="ref-item">
          <summary class="ref-summary">
            <span class="ref-summary-left"><span>Screenshots</span></span>
            <span class="ref-summary-right"><span class="ref-meta">${images.length} ${images.length === 1 ? "screenshot" : "screenshots"}</span>${CHEVRON_SVG}</span>
          </summary>
          <div class="ref-body">${renderGalleryGrid(images)}</div>
        </details>`
      : "";

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <div class="breadcrumb">
          <button id="crumbSec" class="crumb-btn" type="button">${escapeHtml(cleanSectionTitle(sec.title, sec.slug))}</button>
          <span class="crumb-sep">/</span>
          <span>Knowledge guide</span>
        </div>
        <span class="meta-time num">${blocks.length} topics</span>
      </div>

      <div class="title-row">
        <div class="title-block">
          <h1 class="page-title">${escapeHtml(stripMarkdown(k.title || "Knowledge guide"))}</h1>
          <p class="simple-explain">${escapeHtml(introPlain)}</p>
        </div>
        <div class="title-actions">
          <button id="toggleAllTopicsBtn" class="btn-subtle" type="button">Expand all</button>
          ${firstCh ? `<button id="startFirstChBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>` : ""}
        </div>
      </div>

      <div class="ref-list" aria-label="Knowledge guide topics">
        ${topicsHtml}
        ${screenshotsHtml}
      </div>

      <footer class="chapter-footer">
        <div class="footer-left">
          <button id="footerSecBtn" class="btn-text-muted" type="button">Back to track</button>
        </div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right">
          ${firstCh ? `<button id="footerStartBtn" class="btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)}</button>` : ""}
        </div>
      </footer>
    `;

    const crumbSec = document.getElementById("crumbSec");
    if (crumbSec) crumbSec.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const footerSecBtn = document.getElementById("footerSecBtn");
    if (footerSecBtn) footerSecBtn.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const startFirstChBtn = document.getElementById("startFirstChBtn");
    if (startFirstChBtn && firstCh) startFirstChBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const footerStartBtn = document.getElementById("footerStartBtn");
    if (footerStartBtn && firstCh) footerStartBtn.addEventListener("click", () => navigateTo(firstCh.id));

    bindExpandAllTopics();
    bindGalleryEvents();
    bindJumpLinks();
  }

  function bindExpandAllDetails() {
    const btn = document.getElementById("toggleLabDetailsBtn");
    if (!btn) return;
    const getAll = () =>
      Array.from(chapterView.querySelectorAll("details.ref-item, details.step-media, details.md-details"));
    const syncLabel = () => {
      const items = getAll();
      const allOpen = items.length > 0 && items.every((d) => d.open);
      btn.textContent = allOpen ? "Collapse all" : "Expand all";
      const wkBtn = document.getElementById("wkToggleMediaBtn");
      if (wkBtn) {
        const mediaItems = Array.from(chapterView.querySelectorAll(".walkthrough-card .step-media"));
        const allMediaOpen = mediaItems.length > 0 && mediaItems.every((d) => d.open);
        wkBtn.textContent = allMediaOpen ? "Collapse screenshots" : "Expand screenshots";
      }
    };
    btn.addEventListener("click", () => {
      const items = getAll();
      const shouldOpen = !items.every((d) => d.open);
      items.forEach((d) => {
        d.open = shouldOpen;
      });
      syncLabel();
    });
    getAll().forEach((d) => d.addEventListener("toggle", syncLabel));
    syncLabel();
  }

  function bindExpandAllTopics() {
    const btn = document.getElementById("toggleAllTopicsBtn");
    if (!btn) return;
    const getAll = () => Array.from(chapterView.querySelectorAll(".ref-list > .ref-item, .md-details"));
    const syncLabel = () => {
      const items = getAll();
      const allOpen = items.length > 0 && items.every((d) => d.open);
      btn.textContent = allOpen ? "Collapse all" : "Expand all";
    };
    btn.addEventListener("click", () => {
      const items = getAll();
      const shouldOpen = !items.every((d) => d.open);
      items.forEach((d) => {
        d.open = shouldOpen;
      });
      syncLabel();
    });
    getAll().forEach((d) => d.addEventListener("toggle", syncLabel));
    syncLabel();
  }

  // Prompt Box Grouping (titled Prompt 1, Prompt 2, Option 1, Step 1...)
  function buildPromptGroups(ch) {
    const rawList =
      Array.isArray(ch.prompts) && ch.prompts.length
        ? ch.prompts.map((p) => ({
            title: p.title || "Prompt",
            note: p.note || "",
            rawText: p.text || "",
          }))
        : ch.prompt
          ? [{ title: "Prompt", note: "", rawText: ch.prompt }]
          : [];

    if (ch.altPrompt) {
      rawList.push({
        title: `${ch.altPromptTitle || "Alternative prompt"} (Optional)`,
        note: ch.altPromptNote || "",
        rawText: ch.altPrompt,
      });
    }

    const groups = [];
    const byNum = new Map();

    rawList.forEach((item, rawIdx) => {
      const cleanTitle = stripMarkdown(item.title);
      const m = /^(?:Prompt|Step|Option)\s+(\d+)([A-Z])?\s*(?:\(Optional\))?\s*[—–\-:]\s*(.+)$/i.exec(cleanTitle);
      const isOptional = /\(optional\)/i.test(cleanTitle);

      if (m && m[2]) {
        const numKey = m[1];
        const letter = m[2].toUpperCase();
        const shortLabel = m[3]
          .replace(/\s*\((?:Default|Optional|Paste in[^)]*)\)\s*/gi, "")
          .trim();
        const isDefault = /\(default\)/i.test(cleanTitle);
        if (!byNum.has(numKey)) {
          const grp = {
            key: `prompt-${numKey}`,
            stepNum: numKey,
            tabLabel: `Prompt ${numKey}`,
            tooltip: "Choose one path for this prompt",
            optional: false,
            isChoice: true,
            variants: [],
          };
          byNum.set(numKey, grp);
          groups.push(grp);
        }
        byNum.get(numKey).variants.push({
          choiceCode: `${numKey}${letter}`,
          choiceLabel: isDefault
            ? `${numKey}${letter} ${shortLabel} (Default)`
            : `${numKey}${letter} ${shortLabel}`,
          title: shortLabel,
          note: item.note,
          rawText: item.rawText,
          optional: isOptional,
        });
      } else {
        const num = groups.length + 1;
        let tabLabel;
        if (ch.id === "0.2") {
          tabLabel = rawIdx === 0 ? "Path A: Empty solution" : "Path B: Starter zip";
        } else if (ch.id === "1.3") {
          tabLabel = rawIdx === 0 ? "Prompt 1: AI (dv-data)" : "Option 2: PowerShell";
        } else if (/^Option\s+\d+/i.test(cleanTitle)) {
          tabLabel = `Option ${num}`;
        } else if (/^Step\s+\d+/i.test(cleanTitle)) {
          tabLabel = `Step ${num}`;
        } else {
          tabLabel = `Prompt ${num}`;
        }

        let rawAction;
        if (ch.id === "0.2" && rawIdx === 0) {
          rawAction = "Path A — Create a custom publisher & empty unmanaged solution";
        } else if (ch.id === "1.3" && rawIdx === 0) {
          rawAction = "Load 30 sample rows idempotently with dv-data";
        } else if (m) {
          rawAction = m[3].replace(/\s*\(Paste in[^)]*\)\s*/gi, "").trim();
        } else {
          rawAction = cleanTitle
            .replace(/^Personalized Copy Prompt$/i, "Copy and run this prompt")
            .replace(/^Alternative Copy Prompt\s*/i, "")
            .replace(/^\((.*)\)$/, "$1")
            .replace(/\s*\(Optional\)\s*/gi, "")
            .trim();
        }

        groups.push({
          key: `g-${groups.length}`,
          stepNum: String(num),
          tabLabel,
          tooltip: rawAction,
          optional: ch.id === "0.2" && rawIdx === 1 ? false : isOptional,
          badge: ch.id === "0.2" && rawIdx === 1 ? "Recommended" : (isOptional ? "Optional" : ""),
          isChoice: false,
          variants: [
            {
              choiceCode: "",
              choiceLabel: "",
              title: rawAction,
              note: item.note,
              rawText: item.rawText,
              optional: ch.id === "0.2" && rawIdx === 1 ? false : isOptional,
            },
          ],
        });
      }
    });

    return groups;
  }

  function renderWalkthroughCard(guide) {
    if (!guide || !Array.isArray(guide.steps) || !guide.steps.length) return "";
    const hasMedia = guide.steps.some((s) => Array.isArray(s.media) && s.media.length);

    const stepsHtml = guide.steps
      .map((step, idx) => {
        const surfaceBadge = step.surface ? renderSurfaceButton(step.surface, { compact: true }) : "";
        const resolvedPath = interpolate(step.path || "");
        const pathPill = resolvedPath
          ? /^https?:\/\/managedapps\.cloud\.microsoft\/?$/i.test(resolvedPath)
            ? renderCopyUrlPill(MANAGED_APPS_URL, MANAGED_APPS_URL)
            : `<span class="wk-step-path">${escapeHtml(resolvedPath)}</span>`
          : "";
        const bulletsHtml =
          Array.isArray(step.bullets) && step.bullets.length
            ? `<ul class="wk-bullets">${step.bullets.map((b) => `<li>${formatInline(interpolate(b))}</li>`).join("")}</ul>`
            : "";
        const linksHtml =
          Array.isArray(step.links) && step.links.length
            ? `<div class="wk-links">${step.links
                .map(
                  (lk) =>
                    `<a class="wk-link-btn" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener"><span>${escapeHtml(lk.label)}</span>${EXT_SVG}</a>`
                )
                .join("")}</div>`
            : "";
        const snippetsHtml =
          Array.isArray(step.snippets) && step.snippets.length
            ? `<div class="wk-snippets">${step.snippets
                .map(
                  (sn) => `
                  <div class="wk-snippet wk-snippet-clickable" data-copy-box="${escapeHtml(interpolate(sn.text))}" data-copy-label="${escapeHtml(sn.label || "Snippet")}">
                    <div class="wk-snippet-main">
                      ${sn.label ? `<span class="wk-snippet-label">${escapeHtml(sn.label)}</span>` : ""}
                      <code class="wk-snippet-code">${escapeHtml(interpolate(sn.text))}</code>
                    </div>
                    <button type="button" class="wk-copy-mini" data-copy-snippet="${escapeHtml(interpolate(sn.text))}" data-copy-label="${escapeHtml(sn.label || "Snippet")}">${COPY_SVG}<span>Copy</span></button>
                  </div>`
                )
                .join("")}</div>`
            : "";
        const mediaHtml =
          Array.isArray(step.media) && step.media.length
            ? step.media
                .map((m) => {
                  const singleCls = m.images.length === 1 ? " single" : "";
                  return `
                    <details class="step-media">
                      <summary>
                        <span class="step-media-label">${IMAGE_SVG}<span>${escapeHtml(m.label)}</span></span>
                        ${CHEVRON_SVG}
                      </summary>
                      <div class="step-media-body">
                        <div class="gallery-grid${singleCls}">
                          ${m.images
                            .map(
                              (img, i) => `
                            <figure class="gallery-card" data-gallery-src="${escapeHtml(img.src)}" data-gallery-alt="${escapeHtml(img.alt)}" tabindex="0" role="button" aria-label="Zoom screenshot ${i + 1}: ${escapeHtml(img.alt)}">
                              <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
                              ${img.alt ? `<figcaption>${escapeHtml(img.alt)}</figcaption>` : ""}
                            </figure>`
                            )
                            .join("")}
                        </div>
                      </div>
                    </details>`;
                })
                .join("")
            : "";

        return `
          <li class="wk-step">
            <div class="wk-step-head">
              <div class="wk-step-left">
                <span class="wk-step-num">${idx + 1}</span>
                <h2 class="wk-step-title">${escapeHtml(step.title)}</h2>
              </div>
              <div class="meta-right">
                ${surfaceBadge}
                ${pathPill}
              </div>
            </div>
            <div class="wk-step-body">
              ${bulletsHtml}
              ${linksHtml}
              ${snippetsHtml}
              ${mediaHtml}
            </div>
          </li>`;
      })
      .join("");

    const agentAltHtml =
      guide.agentAlt && Array.isArray(guide.agentAlt.prompts) && guide.agentAlt.prompts.length
        ? `
          <div class="wk-or-divider">${escapeHtml(guide.agentAlt.heading || "OR paste this to your coding agent")}</div>
          <div class="wk-or-body">
            ${guide.agentAlt.note ? `<p class="wk-or-note">${formatInline(guide.agentAlt.note)}</p>` : ""}
            <div class="wk-snippets">
              ${guide.agentAlt.prompts
                .map(
                  (pr) => `
                  <div class="wk-snippet wk-snippet-clickable is-prompt" data-copy-box="${escapeHtml(pr.text)}" data-copy-label="${escapeHtml(pr.label)}">
                    <div class="wk-snippet-main">
                      <span class="wk-snippet-label">${escapeHtml(pr.label)}</span>
                      <code class="wk-snippet-code">${escapeHtml(pr.text)}</code>
                    </div>
                    <button type="button" class="wk-copy-mini" data-copy-snippet="${escapeHtml(pr.text)}" data-copy-label="${escapeHtml(pr.label)}">${COPY_SVG}<span>Copy</span></button>
                  </div>`
                )
                .join("")}
            </div>
          </div>`
        : "";

    return `
      <section class="walkthrough-card" aria-label="${escapeHtml(guide.title || "Step-by-step guide")}">
        <div class="wk-header">
          <div class="wk-header-left">
            <span class="wk-title">${escapeHtml(guide.title || "Step-by-step guide")}</span>
            ${guide.subtitle ? `<span class="wk-subtitle">${escapeHtml(guide.subtitle)}</span>` : ""}
          </div>
          ${hasMedia ? `<button id="wkToggleMediaBtn" class="wb-view-toggle" type="button">Expand screenshots</button>` : ""}
        </div>
        <ol class="wk-list">${stepsHtml}</ol>
        ${agentAltHtml}
      </section>`;
  }

  function bindWalkthroughEvents() {
    chapterView.querySelectorAll("[data-copy-box]").forEach((box) => {
      box.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const mini = box.querySelector("[data-copy-snippet]");
        const text = box.getAttribute("data-copy-box") || "";
        const lbl = box.getAttribute("data-copy-label") || "Snippet";
        copyText(text, `Copied ${lbl}`, mini || box);
      });
    });

    const mediaToggle = document.getElementById("wkToggleMediaBtn");
    if (mediaToggle) {
      let openAll = false;
      mediaToggle.addEventListener("click", () => {
        openAll = !openAll;
        chapterView.querySelectorAll(".walkthrough-card .step-media").forEach((d) => {
          d.open = openAll;
        });
        mediaToggle.textContent = openAll ? "Collapse screenshots" : "Expand screenshots";
      });
    }
  }

  function renderWorkbenchGroupBody(ch, groups, ui, g, gIdx, isAllMode, animate) {
    const vIdx = ui.variantByGroup[g.key] || 0;
    const v = g.variants[vIdx] || g.variants[0];
    const livePrompt = interpolate(v.rawText);
    const multiGroup = groups.length > 1;
    const hasNext = !isAllMode && gIdx < groups.length - 1;
    const hasPrev = !isAllMode && gIdx > 0;
    const unitWord = /^Option\b/i.test(g.tabLabel)
      ? "Option"
      : /^Step\b/i.test(g.tabLabel)
        ? "Step"
        : /^Path\b/i.test(g.tabLabel)
          ? "Path"
          : "Prompt";
    const counterLabel = g.badge
      ? g.badge
      : multiGroup
        ? `${unitWord} ${gIdx + 1} of ${groups.length}`
        : "Prompt";

    const promptSf = PROMPT_SURFACES[ch.id] && PROMPT_SURFACES[ch.id][gIdx];
    const stepSurfaceHtml =
      Array.isArray(promptSf) && promptSf.length
        ? `<span class="wb-step-surfaces">${promptSf.map((k) => renderSurfaceButton(k, { compact: true })).join("")}</span>`
        : "";

    const choicesHtml =
      g.variants.length > 1
        ? `
      <div class="wb-choices" role="radiogroup" aria-label="Choose one option for ${escapeHtml(g.tabLabel)}">
        ${g.variants
          .map(
            (opt, oIdx) => `
          <button
            class="wb-choice-btn${oIdx === vIdx ? " active" : ""}"
            type="button"
            role="radio"
            aria-checked="${oIdx === vIdx}"
            data-wb-choice-group="${escapeHtml(g.key)}"
            data-wb-choice-idx="${oIdx}"
          >${escapeHtml(interpolate(opt.choiceLabel))}</button>`
          )
          .join("")}
      </div>`
        : "";

    const headingPrefix = isAllMode ? `${g.tabLabel}: ` : "";

    return `
      <div class="${isAllMode ? "wb-step-item" : `wb-body${animate ? " wb-panel-animate" : ""}`}">
        <div class="wb-step-head">
          <h2 class="wb-step-title">${escapeHtml(headingPrefix + interpolate(v.title))}</h2>
          <div class="meta-right">
            ${stepSurfaceHtml}
            <span class="wb-step-counter">${escapeHtml(counterLabel)}</span>
          </div>
        </div>
        ${choicesHtml}
        ${v.note ? `<div class="wb-step-note">${renderMarkdownBlock(interpolate(v.note))}</div>` : ""}
        <pre class="prompt-pre">${escapeHtml(livePrompt)}</pre>
        <div class="wb-actions">
          <div class="wb-actions-left">
            <button
              class="btn-primary wb-copy-btn"
              type="button"
              data-copy-group="${gIdx}"
              data-copy-variant="${vIdx}"
            >${COPY_SVG}<span>Copy prompt</span></button>
          </div>
          <div class="wb-actions-right">
            ${hasPrev ? `<button class="btn-text-muted wb-prev-step" type="button" data-wb-goto="${gIdx - 1}">Previous prompt</button>` : ""}
            ${hasNext ? `<button class="btn-text wb-next-step" type="button" data-wb-goto="${gIdx + 1}">Next prompt</button>` : ""}
          </div>
        </div>
      </div>`;
  }

  function renderWorkbench(ch) {
    const groups = buildPromptGroups(ch);
    if (!groups.length) return "";

    if (!workbenchState.has(ch.id)) {
      workbenchState.set(ch.id, { groupIdx: 0, variantByGroup: {} });
    }
    const ui = workbenchState.get(ch.id);
    if (ui.groupIdx >= groups.length) ui.groupIdx = 0;

    const usesVars = groups.some((g) =>
      g.variants.some((v) => hasPlaceholders(v.rawText) || hasPlaceholders(v.note))
    );
    const multiGroup = groups.length > 1;
    const viewAll = Boolean(state.viewAllSteps) && multiGroup;

    const railHtml = multiGroup
      ? `
      <div class="wb-rail">
        <div class="wb-tabs" role="tablist" aria-label="Lab prompts">
          ${groups
            .map((g, idx) => {
              const active = !viewAll && idx === ui.groupIdx;
              return `
                <button
                  class="wb-tab${active ? " active" : ""}"
                  type="button"
                  role="tab"
                  aria-selected="${active}"
                  data-wb-group="${idx}"
                  title="${escapeHtml(g.tooltip || g.tabLabel)}"
                >
                  <span>${escapeHtml(g.tabLabel)}</span>
                  ${g.badge ? `<span class="${g.badge === "Recommended" ? "wb-tab-rec" : "wb-tab-opt"}">${escapeHtml(g.badge)}</span>` : ""}
                </button>`;
            })
            .join("")}
          <span class="wb-tab-indicator" aria-hidden="true"></span>
        </div>
        <button id="wbViewToggle" class="wb-view-toggle" type="button">
          ${viewAll ? "Tabbed view" : "Show all"}
        </button>
      </div>`
      : "";

    const bodyHtml = viewAll
      ? `<div class="wb-step-list">${groups.map((g, i) => renderWorkbenchGroupBody(ch, groups, ui, g, i, true, false)).join("")}</div>`
      : `<div id="wbPanelSlot">${renderWorkbenchGroupBody(ch, groups, ui, groups[ui.groupIdx], ui.groupIdx, false, false)}</div>`;

    const footerHtml = `
      <div class="wb-footer">
        <button id="wbShortcutBtn" class="btn-text-muted" type="button">Copy agent shortcut: Run Lab ${escapeHtml(ch.id)}</button>
        ${
          usesVars
            ? `<button id="wbCustomizeBtn" class="btn-text-muted" type="button">Customize values (${escapeHtml(state.envAlias || "my-lab-env")})</button>`
            : ""
        }
      </div>`;

    return `<section class="workbench" aria-label="Prompt box">${railHtml}${bodyHtml}${footerHtml}</section>`;
  }

  // Main Chapter Renderer
  function renderChapter() {
    if (state.activeId === "welcome") {
      renderWelcomeView();
      return;
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("sec:")) {
      renderSectionOverview(state.activeId.slice(4));
      return;
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("guide:")) {
      renderKnowledgeGuide(state.activeId.slice(6));
      return;
    }

    const idx = Math.max(0, allChapters.findIndex((c) => c.id === state.activeId));
    const ch = allChapters[idx];
    if (!ch) return;

    const prev = idx > 0 ? allChapters[idx - 1] : null;
    const next = idx < allChapters.length - 1 ? allChapters[idx + 1] : null;
    const isDone = state.completed.includes(ch.id);
    const isOpt = !ch.sectionSlug.startsWith("09-") && isOptionalChapter(ch);
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${ch.file}`;
    const portalGuide = PORTAL_GUIDES[ch.id] || null;

    const checkedSet = new Set(
      Array.isArray(state.checkedVerify[ch.id]) ? state.checkedVerify[ch.id] : []
    );
    const verifyItems = Array.isArray(ch.verifyItems) ? ch.verifyItems : [];
    const allScreenshots = dedupeImages(ch.previewImages, ch.studioPrepImages);

    const refSections = [];
    if (ch.goal) {
      refSections.push({
        id: "goal",
        title: "Goal",
        body: renderMarkdownBlock(interpolate(ch.goal)),
      });
    }
    if (ch.prereq || (ch.studioPrep && !portalGuide)) {
      const prereqParts = [];
      if (ch.prereq) prereqParts.push(renderMarkdownBlock(interpolate(ch.prereq)));
      if (ch.studioPrep && !portalGuide) {
        prereqParts.push(
          `<h4 class="md-subhead">One-time studio prep</h4>${renderMarkdownBlock(interpolate(ch.studioPrep))}`
        );
      }
      refSections.push({
        id: "prereq",
        title: "Prerequisites",
        body: prereqParts.join(""),
      });
    }
    if (ch.howItWorks || ch.lifecycle) {
      const parts = [];
      if (ch.skills) {
        parts.push(`<p class="skills-caption"><strong>Skills and tools:</strong> ${formatInline(ch.skills)}</p>`);
      }
      if (ch.id === "6.3") parts.push(renderCmrGitLifecycleVisual());
      if (ch.lifecycle) parts.push(renderMarkdownBlock(interpolate(ch.lifecycle)));
      if (ch.howItWorks) parts.push(renderMarkdownBlock(interpolate(ch.howItWorks)));
      refSections.push({
        id: "how",
        title: "How it works",
        body: parts.join(""),
      });
    }
    if (ch.expect) {
      refSections.push({
        id: "expect",
        title: "What to expect and approvals",
        body: renderMarkdownBlock(interpolate(ch.expect)),
      });
    }
    if (verifyItems.length) {
      const checklistHtml = `
        <ul class="checklist">
          ${verifyItems
            .map((item, i) => {
              const isChecked = checkedSet.has(i);
              return `
                <li class="${isChecked ? "checked" : ""}">
                  <input type="checkbox" id="chk_${i}" data-verify-idx="${i}" ${isChecked ? "checked" : ""} />
                  <label for="chk_${i}">${formatInline(interpolate(item))}</label>
                </li>`;
            })
            .join("")}
        </ul>`;
      refSections.push({
        id: "verify",
        title: "Verify it worked",
        meta: `${checkedSet.size} / ${verifyItems.length} checked`,
        metaId: "verifySummaryCount",
        body: checklistHtml,
        isRaw: true,
      });
    }
    if (ch.troubleshoot) {
      refSections.push({
        id: "troubleshoot",
        title: "Troubleshooting",
        body: renderMarkdownBlock(interpolate(ch.troubleshoot)),
      });
    }
    if (allScreenshots.length) {
      refSections.push({
        id: "screenshots",
        title: "Screenshots",
        meta: `${allScreenshots.length} ${allScreenshots.length === 1 ? "screenshot" : "screenshots"}`,
        body: renderGalleryGrid(allScreenshots),
        isRaw: true,
      });
    }

    const primaryWorkspaceHtml = `${portalGuide ? renderWalkthroughCard(portalGuide) : ""}${renderWorkbench(ch)}`;

    chapterView.innerHTML = `
      <div class="page-meta-row">
        <div class="breadcrumb">
          <button id="secOverviewBadge" class="crumb-btn" type="button">${escapeHtml(cleanSectionTitle(ch.sectionTitle, ch.sectionSlug))}</button>
          <span class="crumb-sep">/</span>
          <span>Lab ${escapeHtml(ch.id)}</span>
        </div>
        <div class="meta-right">
          ${isOpt ? '<span class="ch-kind-pill">Optional</span>' : ""}
          ${ch.time ? `<span class="meta-time">${escapeHtml(ch.time)}</span>` : ""}
          ${isDone ? '<span class="status-pill pos">Completed</span>' : ""}
        </div>
      </div>

      <div class="title-row">
        <div class="title-block">
          <h1 class="page-title">${escapeHtml(cleanChapterHeading(ch.title))}</h1>
          <p class="simple-explain">${escapeHtml(getSimpleSummary(ch))}</p>
        </div>
        <div class="title-actions">
          <button id="topDoneBtn" class="${isDone ? "btn-done" : "btn-subtle"}" type="button">${isDone ? "Completed" : "Mark complete"}</button>
        </div>
      </div>

      ${renderSurfaceBar(CHAPTER_SURFACES[ch.id], "Run in:")}

      ${primaryWorkspaceHtml}

      ${
        refSections.length
          ? `
        <div class="ref-toolbar">
          <span class="ref-toolbar-label">Lab details</span>
          <button id="toggleLabDetailsBtn" class="ref-expand-btn" type="button">Expand all</button>
        </div>
        <div class="ref-list" aria-label="Lab details">
          ${refSections
            .map(
              (rs) => `
            <details class="ref-item" data-ref-id="${escapeHtml(rs.id)}">
              <summary class="ref-summary">
                <span class="ref-summary-left"><span>${escapeHtml(rs.title)}</span></span>
                <span class="ref-summary-right">${rs.meta ? `<span${rs.metaId ? ` id="${rs.metaId}" role="status" aria-live="polite" aria-atomic="true"` : ""} class="ref-meta">${escapeHtml(rs.meta)}</span>` : ""}${CHEVRON_SVG}</span>
              </summary>
              <div class="ref-body${rs.isRaw ? "" : " prose"}">${rs.body}</div>
            </details>`
            )
            .join("")}
        </div>`
          : ""
      }

      <footer class="chapter-footer">
        <div class="footer-left">
          <button id="toggleDoneBtn" class="${isDone ? "btn-done" : "btn-subtle"}" type="button">${isDone ? "Completed" : "Mark complete"}</button>
          ${prev ? `<button id="prevBtn" class="btn-text-muted" type="button">Previous</button>` : ""}
        </div>
        <a class="footer-gh" href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
        <div class="footer-right">
          ${next ? `<button id="nextBtn" class="btn-primary" type="button">Next: Lab ${escapeHtml(next.id)}</button>` : ""}
        </div>
      </footer>
    `;

    bindWalkthroughEvents();
    bindWorkbenchEvents(ch);
    bindVerifyEvents(ch, verifyItems.length);
    bindFooterAndBreadcrumb(ch, prev, next);
    bindExpandAllDetails();
    bindSurfaceButtons();
    bindGalleryEvents();
    bindJumpLinks();
  }

  function syncTabIndicator(instant) {
    const tabsWrap = chapterView.querySelector(".wb-tabs");
    const indicator = tabsWrap && tabsWrap.querySelector(".wb-tab-indicator");
    const activeTab = tabsWrap && tabsWrap.querySelector(".wb-tab.active");
    if (!tabsWrap || !indicator) return;
    if (!activeTab) {
      indicator.style.opacity = "0";
      return;
    }
    const left = activeTab.offsetLeft + 6;
    const width = Math.max(0, activeTab.offsetWidth - 12);
    if (instant) {
      const prevTrans = indicator.style.transition;
      indicator.style.transition = "none";
      indicator.style.opacity = "1";
      indicator.style.transform = `translateX(${left}px) scaleX(${width})`;
      void indicator.offsetWidth;
      indicator.style.transition = prevTrans;
    } else {
      indicator.style.opacity = "1";
      indicator.style.transform = `translateX(${left}px) scaleX(${width})`;
    }
  }

  function bindWorkbenchPanelActions(ch, groups, ui) {
    const slot = document.getElementById("wbPanelSlot") || chapterView;
    slot.querySelectorAll("[data-wb-choice-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gKey = btn.getAttribute("data-wb-choice-group");
        const oIdx = Number(btn.getAttribute("data-wb-choice-idx") || "0");
        ui.variantByGroup[gKey] = oIdx;
        workbenchState.set(ch.id, ui);
        if (document.getElementById("wbPanelSlot") && !state.viewAllSteps) {
          updateActivePromptPanel(ch, groups, ui, true);
        } else {
          renderChapter();
        }
      });
    });

    slot.querySelectorAll("[data-wb-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetIdx = Number(btn.getAttribute("data-wb-goto") || "0");
        ui.groupIdx = Math.max(0, Math.min(groups.length - 1, targetIdx));
        workbenchState.set(ch.id, ui);
        if (document.getElementById("wbPanelSlot") && !state.viewAllSteps) {
          updateActivePromptPanel(ch, groups, ui, true);
        } else {
          renderChapter();
        }
      });
    });

    slot.querySelectorAll(".wb-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gIdx = Number(btn.getAttribute("data-copy-group") || "0");
        const vIdx = Number(btn.getAttribute("data-copy-variant") || "0");
        const grp = groups[gIdx];
        const variant = grp && (grp.variants[vIdx] || grp.variants[0]);
        if (!variant) return;
        const text = interpolate(variant.rawText);
        const label =
          groups.length > 1
            ? `Copied Lab ${ch.id} ${grp.tabLabel}`
            : `Copied Lab ${ch.id} prompt`;
        copyText(text, label, btn);
      });
    });

    bindJumpLinks();
  }

  function updateActivePromptPanel(ch, groups, ui, animate) {
    const tabs = Array.from(chapterView.querySelectorAll("[data-wb-group]"));
    tabs.forEach((t, i) => {
      const isActive = i === ui.groupIdx;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });
    syncTabIndicator(false);
    const slot = document.getElementById("wbPanelSlot");
    if (slot) {
      slot.innerHTML = renderWorkbenchGroupBody(
        ch,
        groups,
        ui,
        groups[ui.groupIdx],
        ui.groupIdx,
        false,
        animate
      );
      bindWorkbenchPanelActions(ch, groups, ui);
    }
  }

  function bindWorkbenchEvents(ch) {
    const groups = buildPromptGroups(ch);
    const ui = workbenchState.get(ch.id) || { groupIdx: 0, variantByGroup: {} };

    syncTabIndicator(true);

    const tabs = Array.from(chapterView.querySelectorAll("[data-wb-group]"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = Number(tab.getAttribute("data-wb-group") || "0");
        if (state.viewAllSteps) {
          state.viewAllSteps = false;
          ui.groupIdx = idx;
          workbenchState.set(ch.id, ui);
          saveState();
          renderChapter();
          return;
        }
        if (idx === ui.groupIdx) return;
        ui.groupIdx = idx;
        workbenchState.set(ch.id, ui);
        updateActivePromptPanel(ch, groups, ui, true);
      });
      tab.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const nextIdx = (ui.groupIdx + dir + groups.length) % groups.length;
        ui.groupIdx = nextIdx;
        workbenchState.set(ch.id, ui);
        if (state.viewAllSteps) {
          state.viewAllSteps = false;
          saveState();
          renderChapter();
        } else {
          updateActivePromptPanel(ch, groups, ui, true);
        }
        const focused = chapterView.querySelector(`[data-wb-group="${nextIdx}"]`);
        if (focused) focused.focus();
      });
    });

    const viewToggle = document.getElementById("wbViewToggle");
    if (viewToggle) {
      viewToggle.addEventListener("click", () => {
        state.viewAllSteps = !state.viewAllSteps;
        saveState();
        renderChapter();
      });
    }

    bindWorkbenchPanelActions(ch, groups, ui);

    const shortcutBtn = document.getElementById("wbShortcutBtn");
    if (shortcutBtn) {
      shortcutBtn.addEventListener("click", () => {
        copyText(`Run Lab ${ch.id}`, `Copied "Run Lab ${ch.id}"`, shortcutBtn);
      });
    }

    const customizeBtn = document.getElementById("wbCustomizeBtn");
    if (customizeBtn) {
      customizeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setSettingsOpen(true, true);
      });
    }
  }

  function bindVerifyEvents(ch, totalCount) {
    chapterView.querySelectorAll("[data-verify-idx]").forEach((box) => {
      box.addEventListener("change", () => {
        const i = Number(box.getAttribute("data-verify-idx"));
        const cur = new Set(Array.isArray(state.checkedVerify[ch.id]) ? state.checkedVerify[ch.id] : []);
        if (box.checked) cur.add(i);
        else cur.delete(i);
        state.checkedVerify[ch.id] = Array.from(cur);
        saveState();
        const li = box.closest("li");
        if (li) li.classList.toggle("checked", box.checked);
        const counter = document.getElementById("verifySummaryCount");
        if (counter) counter.textContent = `${cur.size} / ${totalCount} checked`;
      });
    });
  }

  function bindFooterAndBreadcrumb(ch, prev, next) {
    const secBadge = document.getElementById("secOverviewBadge");
    if (secBadge) secBadge.addEventListener("click", () => navigateTo(`sec:${ch.sectionSlug}`));

    const handleDoneToggle = () => {
      toggleComplete(ch.id);
      renderChapter();
    };
    const topDoneBtn = document.getElementById("topDoneBtn");
    if (topDoneBtn) topDoneBtn.addEventListener("click", handleDoneToggle);
    const toggleDoneBtn = document.getElementById("toggleDoneBtn");
    if (toggleDoneBtn) toggleDoneBtn.addEventListener("click", handleDoneToggle);

    const prevBtn = document.getElementById("prevBtn");
    if (prevBtn && prev) prevBtn.addEventListener("click", () => navigateTo(prev.id));
    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn && next) nextBtn.addEventListener("click", () => navigateTo(next.id));
  }

  window.addEventListener("resize", () => syncTabIndicator(true));

  // Initial render
  updateProgress();
  renderNav();
  renderChapter();
})();
