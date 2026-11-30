# Section 9 · Pro-Dev & Preview Deep Dives

Pick any standalone or connected specialist lab below to test Microsoft's
pro-developer and preview Power Platform plugins — all contextualized around
**Contoso Equipment & Service Hub** (and runnable in any order!).

## Skills You'll Test in This Section

| Plugin & Skill | What It Does Behind the Scenes |
| --- | --- |
| `pcf` (`/pcf`) | Runs `pcf-doctor.js`, scaffolds pinned React virtual PCF controls, enforces manifest/host/lint/unit-test/build quality gates, pushes via `pac pcf push` into your solution, and verifies form binding + where-used inventory. |
| `mcp-apps` (`/generate-codeful-mcp-tool`, `/generate-mcp-app-ui`) | Verifies real Dataverse schema via PAC CLI, writes a self-contained ESM server tool (`runTool({ toolInput, dataApi })`) + JSON sidecar, and generates a CDN-free single-file HTML MCP App widget. |
| `mobile-app` (`/create-mobile-app`, `/add-dataverse`, `/add-native`, `/setup-offline-profile`, `/preview-offline-scope`) | Builds Expo/React Native screens-first apps, generates release-matched native wrappers under `src/native/` (without mutating `app.config.js`), and designs/previews Dataverse Mobile Offline Profiles. |
| `process-intelligence` (`/investigate-process`, `/analyze-*`, `/compare-cohorts`) | Runs rigorous read-only Process Mining evidence loops over performance, variants, drivers, and cohorts while separating observational support from causal proof. |

## Modules (Pick Any)

| Chapter | Plugin | Topic | Time | Mode |
| --- | --- | --- | --- | --- |
| [9.1](01-pcf-condition-gauge-control.md) | `pcf` | Build, Gate, Push & Bind an Asset Condition Gauge PCF Control | ~20 min | Connected to Section 2 Model-Driven App |
| [9.2](02-mcp-apps-tool-and-widget.md) | `mcp-apps` | Build a Dataverse Codeful MCP Tool + Single-File HTML Widget | ~15 min | Connected to Section 1 Dataverse |
| [9.3](03-mobile-app-native-and-offline.md) | `mobile-app` *(Private Preview)* | Expo/React Native Field App with Camera/QR & Mobile Offline Profile | ~25 min | Connected or Standalone |
| [9.4](04-process-intelligence-investigation.md) | `process-intelligence` | Process Mining Evidence Loop & Bottleneck Investigation | ~15 min | Standalone (requires Process Mining data) |

---

Open any chapter guide above to inspect what each step does and copy its prompt into your agent, or jump to **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)**.
