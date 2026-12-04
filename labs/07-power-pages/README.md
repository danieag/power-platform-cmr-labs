# Section 7 · Power Pages External Portal

Build an external-facing **Contoso Vendor & Service Portal** inside `<YOUR_SOLUTION_NAME>` using the **`power-pages` plugin** — combining modern React web pages with strict role-based Dataverse security, Cloud Flows, AI summaries, and automated site testing.

## Quick Facts

- **Plugin:** `power-pages` *(from `microsoft/power-platform-skills`)*
- **Time:** ~50 min
- **What You'll Build:** Secure vendor/partner web portal with Web Roles, least-privilege Dataverse API, Cloud Flow trigger, and AI Data Summarization
- **Standalone:** Yes — `/setup-datamodel` can create and seed the tables if you skipped Section 1

## Skills in This Plugin (`power-pages`)

| Skill | What It Does | Common Use Cases |
| --- | --- | --- |
| `/create-site`, `/setup-solution` | Scaffolds a modern React Power Pages portal with live preview and packages it in your solution. | Launching customer, vendor, or partner portals without fighting legacy templates. |
| `/create-webroles`, `/integrate-webapi`, `/audit-permissions` | Sets up role-based access, wires safe Dataverse Web API calls (exact fields only), and grades your security posture 1–5. | Making sure external users only see and edit the exact records they are allowed to touch. |
| `/add-cloud-flow`, `/add-ai-webapi` | Connects secure Power Automate flows and built-in Power Pages **AI Data Summarization** right into portal pages. | Letting vendors trigger approval workflows or view instant AI summaries of open tickets. |
| `/scan-code`, `/security-review`, `/deploy-site`, `/activate-site`, `/test-site` | Scans for security flaws, uploads and activates the live website, and runs automated browser tests. | Catching permission or XSS issues before publishing an external site to real users. |

## Chapters

| Chapter | Topic | Time | Skills Exercised |
| --- | --- | --- | --- |
| [7.1](01-scaffold-portal-and-solution.md) | Scaffold SPA Portal & Package in Solution | ~15 min | `/create-site`, `/setup-solution` |
| [7.2](02-webroles-webapi-and-permission-audit.md) | Web Roles, Dataverse Web API & Permission Grading | ~15 min | `/create-webroles`, `/integrate-webapi`, `/audit-permissions` |
| [7.3](03-cloud-flow-and-ai-summarization.md) | Wire Cloud Flow & AI Data Summarization | ~10 min | `/deploy-site`, `/add-cloud-flow`, `/add-ai-webapi` |
| [7.4](04-security-review-deploy-and-test.md) | Security Review, Deploy, Activate & Runtime Test | ~10 min | `/scan-code`, `/security-review`, `/deploy-site`, `/activate-site`, `/test-site` |

---

Open **[Lab 7.1 — Scaffold SPA Portal & Package in Solution](01-scaffold-portal-and-solution.md)** to begin.
