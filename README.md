# CampusShield

<img src="assets/images/campusshield-logo.png" alt="CampusShield" width="280">

**A university election integrity reporting and information prototype for students in Kenya.**

[Open the demonstration](https://uxer-janine.github.io/campus-shield/)

CampusShield explores how students could document election-related injustices, follow up without giving contact information and access independently reviewed information. The product priorities are **safety, voice and access**, in that order.

> **Demonstration only. Use fictional information.** This is not an operational reporting service. All universities, stories and reviewer activity are fictional. There is no live submission endpoint, actual reviewer, secure inbox or verified anonymity. Do not enter real allegations or sensitive details.

## What you can try

- **Report:** six focused questions, institution withholding, approximate dates, source-of-knowledge selection, local identifier checks and a review step.
- **Keep a code:** the confirmation screen provides a unique demonstration code with an explicit copy control. It does not automatically save or download it.
- **Follow up:** enter your code in the same tab, read a simulated reviewer question and send a fictional response. Invalid-code, empty-inbox and closed-review states are included.
- **Explore:** search the fictional editorial stories, combine university/category filters and read the review decisions and uncertainty behind each account.
- **Learn:** read the campus-network scenario and ten practical safety topics covering privacy, censorship, surveillance, shutdowns, Tor, bridges and identifying details.

Public sample codes on **Follow up**:

| Code | Demonstration |
|---|---|
| `DEMO-EXAMPLE-2027` | Clarification requested |
| `DEMO-EMPTY-2027` | Submitted; no messages yet |
| `DEMO-CLOSED-2027` | Review completed without publication |

## Run locally

Python 3 and a modern browser are sufficient. From the project folder:

```text
python tools/dev_server.py
```

Open http://127.0.0.1:8806. The development server binds to loopback, suppresses HTTP request logs, serves only allowlisted public pages/assets, sends no-store/privacy headers and rejects mutation requests without processing report bodies. It is not a production server.

The site also works on static hosting, including its existing GitHub Pages project path. No application framework, package installation or database is required. The HTML pages are ready to serve; `python tools/build_pages.py` regenerates their shared navigation and document shells when needed.

## How the demonstration handles information

Reports, codes and responses live only in the current tab's JavaScript memory. Internal navigation preserves them so the complete journey can be demonstrated. **Reloading, closing the tab or opening a new tab clears entered reports.** A copied code cannot recover a demonstration after a reload; the public sample inboxes remain available.

The application does not write cookies, localStorage, sessionStorage or IndexedDB. It has no service worker, analytics, tracking scripts or external font/image requests. Inter and the supplied logo are served locally. External educational links navigate only when activated.

- Report submission and messaging are simulated without network requests.
- Codes never enter URLs or request logs. Explicit copying uses the operating-system clipboard, whose history is outside the app's control.
- Evidence uses a fixed fictional preview. There is no file upload.
- Entered reports never become public stories. Public articles are separate fictional content.
- Recognizable identifier patterns can be blocked, but names, indirect clues and other sensitive details cannot all be detected.
- Normal browser, device, hosting and network metadata still exists. Local-only handling does not make a visitor anonymous.

With JavaScript disabled, no report form is rendered. A noninteractive explanation and official learning resources remain available. A real accessible/no-JavaScript reporting service requires separate implementation and assessment.

## Project structure

```text
assets/
  css/redesign.css          Shared design system and responsive layouts
  fonts/                   Self-hosted Inter and its OFL license
  images/campusshield-logo.png
  js/model.mjs             Fictional stories, validation, filters and codes
  js/ui.mjs                Screen rendering and memory-only journeys
docs/
  THREAT_MODEL.md           Risks and prerequisites for real operation
  TESTING.md                Validation results and remaining checks
  screenshots/             Current desktop/mobile previews
tests/
  model.test.mjs           Form, identifier, search and code regression tests
  server_test.py           Local server boundaries and no-JavaScript checks
tools/
  build_pages.py           Regenerate shared HTML shells
  dev_server.py            Restricted local preview server
```

Seven HTML entry points provide the landing page, report/review flow, confirmation, follow-up/inbox, Explore, individual story and safety guide. The previous optional onion-hosting stack, notebook checkpoints, superseded images and historical audit artifacts are no longer part of this project.

## Validation

```text
node tests/model.test.mjs
python tests/server_test.py
node --check assets/js/ui.mjs
```

The redesigned journeys have been exercised in a browser at desktop, tablet and phone sizes. See [testing notes](docs/TESTING.md) for what was actually checked and what remains unverified.

![CampusShield desktop preview](docs/screenshots/home-desktop.png)

## Before real reporting could begin

A real service needs genuinely independent governance, safeguarding, qualified Kenyan legal/data-protection review, established and independently assessed reporting infrastructure, secure access-code authentication, encryption/key management, reviewer permissions, evidence handling, retention/deletion rules, publication risk assessment and incident response. Tor-compatible access/onion hosting is a future infrastructure consideration, not an implemented protection here.

No partnerships, actual investigations, referrals, student usability studies, independent security audits or production readiness are claimed. See the [preliminary threat model](docs/THREAT_MODEL.md).

Conceptual references include [Ushahidi/Uchaguzi](https://www.ushahidi.com/in-action/ushahidi-s-uchaguzi-platform-empowers-citizen-participation-in-2022-kenya-general-elections/), [SecureDrop](https://docs.securedrop.org/en/stable/source/source.html), [GlobaLeaks](https://docs.globaleaks.org/de/devel/whistleblower/reporting.html) and [official Tor guidance](https://support.torproject.org/tor-browser/). These are benchmarks, not affiliations or endorsements.

Developed by Janine Robi Makorre with AI assistance, followed by code checks and manual browser review.

## License

[MIT](LICENSE). Inter is distributed under the [SIL Open Font License](assets/fonts/OFL.txt).
