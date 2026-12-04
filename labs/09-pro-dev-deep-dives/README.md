# Section 9 · Pro-Dev & Preview Deep Dives

Pick any specialist deep-dive module below to explore Microsoft's pro-developer and preview Power Platform plugins — runnable in **any order**, all tied to **Contoso Equipment & Service Hub**.

## Quick Facts

- **Plugins:** `pcf`, `mcp-apps`, `mobile-app` *(Private Preview)*, `process-intelligence`
- **Time:** ~15–25 min per module *(pick only what interests you!)*
- **Mode:** Independent pick-any modules — no need to run all four

## Skills in These Specialist Plugins

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `pcf` (`/pcf`) | Scaffolds, unit-tests, lints, and deploys custom React **Power Apps Component Framework** visual controls into your solution. | Turning a plain number column (like Condition Score) into a custom visual gauge on forms & grids. |
| `mcp-apps` (`/generate-codeful-mcp-tool`, `/generate-mcp-app-ui`) | Builds a Dataverse-connected MCP tool plus a self-contained interactive HTML widget rendered inside AI chat. | Giving Copilot users live, clickable Dataverse cards directly inside their chat thread. |
| `mobile-app` (`/create-mobile-app`, `/add-native`, `/setup-offline-profile`) | Builds Expo/React Native field apps with camera/QR scanning and Dataverse Mobile Offline sync profiles. | Field technicians inspecting equipment in basements or remote sites without cell signal. |
| `process-intelligence` (`/investigate-process`, `/analyze-*`, `/compare-cohorts`) | Investigates Process Mining event logs to find bottlenecks, rework loops, and root-cause drivers. | Discovering why certain sites or equipment categories take twice as long to repair. |

## Modules (Pick Any)

| Chapter | Plugin | Topic | Time | Mode |
| --- | --- | --- | --- | --- |
| [9.1](01-pcf-condition-gauge-control.md) | `pcf` | Build, Gate, Push & Bind an Asset Condition Gauge PCF Control | ~20 min | Connected to Section 2 Model-Driven App |
| [9.2](02-mcp-apps-tool-and-widget.md) | `mcp-apps` | Build a Dataverse Codeful MCP Tool + Single-File HTML Widget | ~15 min | Connected to Section 1 Dataverse |
| [9.3](03-mobile-app-native-and-offline.md) | `mobile-app` *(Private Preview)* | Expo/React Native Field App with Camera/QR & Mobile Offline Profile | ~25 min | Connected or Standalone |
| [9.4](04-process-intelligence-investigation.md) | `process-intelligence` | Process Mining Evidence Loop & Bottleneck Investigation | ~15 min | Standalone (requires Process Mining data) |

---

Pick any module above, or continue to **[Section 10 · ALM Export & Cleanup](../10-alm-and-cleanup/README.md)**.
