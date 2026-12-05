# Testing & Validation Record — CampusShield

This document records the factual verification steps performed on **CampusShield**. No test results, deployment checks, or user studies have been fabricated; items that could not be executed in the local build environment are explicitly noted below.

---

## 1. Static Privacy, Security & Code Integrity Audit

Executed across `index.html`, `report.html`, `safety.html`, `assets/css/styles.css`, and `assets/js/app.js`:

| Check | Result | Measured Evidence |
|---|---|---|
| Local asset & internal link resolution | **PASS** | `0` broken local `src` or `href` references across all HTML pages |
| External resource loading (`<script>`, `<img>`, `<link>`, CSS `@import`/URLs) | **PASS** | `0` external resource requests (no external fonts, CDNs, or trackers) |
| Inline `<script>` tags and inline `style=` attributes (strict CSP readiness) | **PASS** | `0` inline scripts, `0` inline styles — compliant with `Content-Security-Policy: default-src 'none'; style-src 'self'; script-src 'self'` |
| Browser storage / tracking / network APIs in `assets/js/app.js` | **PASS** | `0` calls to `document.cookie`, `localStorage`, `sessionStorage`, `indexedDB`, `fetch()`, `XMLHttpRequest`, or `navigator.sendBeacon()` |
| CSS syntax balance (`styles.css`) | **PASS** | Balanced braces (`122` opening, `122` closing; difference `0`) |

---

## 2. Automated Chromium Functional & Privacy Tests (`assets/js/app.js`)

Executed in headless Google Chrome against `assets/js/app.js` with full DOM fixtures:

| # | Test Case | Result | Observed Output |
|---|---|---|---|
| 1 | Mobile navigation toggle opens menu & sets `aria-expanded="true"` | **PASS** | State toggled accurately |
| 2 | Mobile navigation toggle closes menu & sets `aria-expanded="false"` | **PASS** | State toggled accurately |
| 3 | Selecting an incident category updates contextual privacy sidebar tip | **PASS** | Updated to `Privacy tip: Academic Retaliation` |
| 4 | Local PII nudge detects email, Kenyan phone (`07...`), and student reg ID | **PASS** | Warning banner displayed locally with all 3 identifier types flagged |
| 5 | "Load fictional Mwangaza University example" populates valid test data | **PASS** | Category, area, description, and checkbox populated; PII warning cleared |
| 6 | Submitting simulated report displays Confirmation Screen with Web Crypto ID | **PASS** | Ephemeral ID generated (e.g., `DEMO-DBD7-839C`) |
| 7 | Submitting simulated report immediately wipes description textarea in memory | **PASS** | Textarea value cleared to `""` |
| 8 | Submitting simulated report triggers zero network requests | **PASS** | `performance.getEntriesByType("resource")` delta = `0` |
| 9 | Zero cookies and zero Web Storage written during full workflow | **PASS** | `document.cookie === ""`, `localStorage.length === 0`, `sessionStorage.length === 0` |
| 10 | "Clear Session & Simulate Another Report" resets UI and clears receipt | **PASS** | Form restored; receipt ID cleared to `—` |
| 11 | Submitting empty form is blocked with accessible error alert | **PASS** | `#form-error-box` displayed |
| 12 | Digital Safety connection mode explorer switches to Tor v3 `.onion` mode | **PASS** | `aria-pressed="true"`, exit relay badge updated to `Eliminated` |

---

## 3. Responsive Layout & Visual Inspection

Inspected via real headless Chromium captures and viewport measurements:

- **Desktop (`1440×1050`):** Verified `landing-desktop.png`, `report-desktop.png`, and `safety-desktop.png`. Visual hierarchy, contrast, card alignment, sticky privacy sidebar, and spacing confirmed.
- **Mobile (`390px` viewport check):** Measured `innerWidth=390`, `scrollWidth=375` on `index.html` — zero page-level horizontal overflow (the architecture SVG scrolls cleanly inside its own `overflow-x: auto` container). Captured unclipped mobile breakpoint screenshot (`landing-mobile.png` at `520×880`, within the `≤ 640px` mobile breakpoint).
- **Issue caught and resolved during inspection:** Added explicit `.form-toolbar` bottom separation on `report.html`, added `min-width: 0` on grid children and `overflow-wrap: break-word` on `body`, and refined `.poc-banner-inner` wrapping on desktop vs. mobile.

---

## 4. Live GitHub Pages Deployment Verification

Verified via HTTP `GET` requests against the live deployed site (`https://uxer-janine.github.io/campus-shield/`):

| URL | HTTP Status | Response Size |
|---|---|---|
| `https://uxer-janine.github.io/campus-shield/` | `200 OK` | `15,670` bytes |
| `https://uxer-janine.github.io/campus-shield/report.html` | `200 OK` | `16,202` bytes |
| `https://uxer-janine.github.io/campus-shield/safety.html` | `200 OK` | `17,783` bytes |
| `https://uxer-janine.github.io/campus-shield/assets/css/styles.css` | `200 OK` | `16,744` bytes |
| `https://uxer-janine.github.io/campus-shield/assets/js/app.js` | `200 OK` | `17,441` bytes |
| `https://uxer-janine.github.io/campus-shield/favicon.svg` | `200 OK` | `395` bytes |

---

## 5. Unexecuted Checks & Local Environment Constraints (Transparent Disclosure)

- **Live Tor v3 Onion Service & Docker Compose runtime:** Neither `tor`, `docker`, nor a local Python 3 runtime were installed on the Windows development machine used to build this prototype, and GitHub Pages is static clearnet hosting that cannot run a Tor daemon. Therefore, `onion/server.py`, `onion/torrc.example`, `onion/nginx.conf`, and `onion/docker-compose.yml` were verified through careful static code review against official Tor Project documentation rather than live runtime execution on this host.
- **No claims of live `.onion` uptime:** Accordingly, this repository does **not** claim a permanently deployed `.onion` address; instead, it provides complete reproducible setup instructions in [`onion/README.md`](../onion/README.md) so any developer or reviewer with Docker or Tor can start and verify the v3 onion service locally.
