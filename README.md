# CampusShield

**An experimental, privacy-first proof-of-concept exploring how Tor technologies can support safer, anonymous incident reporting within university communities.**

- **Live Demonstration:** [https://uxer-janine.github.io/campus-shield/](https://uxer-janine.github.io/campus-shield/)
- **Source Repository:** [https://github.com/Uxer-Janine/campus-shield](https://github.com/Uxer-Janine/campus-shield)
- **Onion Service Status:** Reproducible Tor v3 onion service stack included in [`onion/`](onion/README.md) *(not hosted on GitHub Pages — see [Tor Integration & Hosting Limitation](#tor-integration--hosting-limitation))*
- **Licence:** [MIT](LICENSE)

> **Important Distinction — Proof of Concept Only:** CampusShield is an educational and architectural demonstration built for the inaugural **Tor Community Fellowship (February–July 2027)** application. All scenarios use a fictional Kenyan university (**Mwangaza University**). Submissions are simulated strictly in browser memory and are **never transmitted to or stored on a server**. Do not submit real incidents or sensitive personal information.

---

## Table of Contents

1. [Background & Problem Statement](#background--problem-statement)
2. [Relevance to Digital Rights in Kenya](#relevance-to-digital-rights-in-kenya)
3. [Project Objectives & Target Users](#project-objectives--target-users)
4. [Core Features](#core-features)
5. [Screenshots](#screenshots)
6. [Technical Architecture & Stack](#technical-architecture--stack)
7. [Tor Integration & Hosting Limitation](#tor-integration--hosting-limitation)
8. [Installation & Local Setup](#installation--local-setup)
9. [Threat Model & Privacy-by-Design](#threat-model--privacy-by-design)
10. [Testing & Validation Summary](#testing--validation-summary)
11. [Known Limitations](#known-limitations)
12. [Lessons Learned & Future Opportunities](#lessons-learned--future-opportunities)
13. [Transparent AI-Assisted Development Disclosure](#transparent-ai-assisted-development-disclosure)
14. [References & Official Tor Resources](#references--official-tor-resources)

---

## Background & Problem Statement

During undergraduate studies at Jomo Kenyatta University of Agriculture and Technology (JKUAT), university election seasons highlighted how tense campus civic processes can become when intimidation, alleged electoral irregularities, disruption, or fear of academic retaliation enter the picture.

Students who witness misconduct frequently remain silent because existing reporting mechanisms often require real names, student emails, or physical visits — or sit behind authenticated campus Wi-Fi networks that log who accessed what and when. When speaking up feels like risking academic progression or personal safety, accountability breaks down.

**CampusShield** explores a focused question: *How can privacy-by-design UX and Tor onion services reduce network metadata exposure and cognitive friction for students who need to document campus incidents safely?*

*(Note: To avoid presenting unverified historical allegations as established facts, all interactive examples in CampusShield use a fictional institution — **Mwangaza University** — and fictional election scenarios.)*

---

## Relevance to Digital Rights in Kenya

Universities are foundational civic spaces in Kenya where young people first practise democratic participation, student governance, and public advocacy. Protecting freedom of expression, privacy, and safe reporting on campus connects directly to broader digital rights priorities in Kenya:

- **Authenticated Campus Networks:** University Wi-Fi networks typically tie sessions directly to student registration numbers, creating immediate attribution risks for sensitive web browsing.
- **Mobile-First Realities:** Most Kenyan students access the internet primarily through Android smartphones, making mobile privacy tools such as **Tor Browser for Android** and **Orbot** (with censorship-circumvention bridges) practically essential.
- **Shared & Public Devices:** Students often use library PCs, hostel laptops, or cybercafé terminals where local browsing traces pose real risks — highlighting the relevance of amnesic tools like **Tails**.

---

## Project Objectives & Target Users

### Objectives

1. Demonstrate a simple, accessible, zero-account incident-reporting interface built on privacy-by-design principles.
2. Embed contextual operational-security (OpSec) guidance directly into the reporting journey so privacy education happens at the moment of need.
3. Illustrate clearly how conventional clearnet access differs from Tor Browser and Tor v3 onion service access.
4. Provide a clean, auditable, reproducible Tor v3 onion service configuration that learners and reviewers can deploy locally.
5. Communicate security boundaries and residual risks honestly without making unsupported claims of guaranteed anonymity.

### Target Users

- **University students & student observers** exploring how digital privacy tools protect civic expression.
- **Campus digital-rights educators & student journalists** demonstrating metadata risks and Tor concepts.
- **Fellowship assessors & open-source developers** reviewing practical, minimalist privacy-by-design engineering.

---

## Core Features

1. **Overview / Landing Page (`index.html`)**
   - Introduces CampusShield, the campus election safety challenge, and clear proof-of-concept boundaries.
   - Visually contrasts conventional HTTPS reporting against a 3-hop end-to-end encrypted Tor v3 onion circuit.
   - Distinguishes clearly between what this demonstration implements and what a production whistleblower deployment (e.g., GlobaLeaks or SecureDrop) would require.

2. **Simulated Incident Reporting Flow (`report.html`)**
   - Supports five categories: **Electoral Malpractice**, **Intimidation**, **Censorship**, **Academic Retaliation**, and **Violence**.
   - Requests **zero identifying fields** (no name, email, student ID, phone number, login, or file upload).
   - Provides dynamic **contextual privacy tips** per category and a **local in-memory privacy check** that gently alerts users if they type patterns resembling emails, Kenyan phone numbers, or university registration IDs.
   - Includes a one-click **"Load fictional Mwangaza University example"** helper for rapid evaluation.
   - Displays a **Confirmation Screen** with an ephemeral Web Crypto reference code (`DEMO-XXXX-XXXX`), confirms `0 bytes` transmitted and `0` cookies/storage written, wipes the text input from memory, and offers a one-click session reset.
   - Displays an explicit `<noscript>` privacy notice for Tor Browser **Safest** mode on static hosting, while supporting a **JavaScript-free `POST`** simulation flow in the companion `onion/server.py` backend.

3. **Digital Safety & Tor Guide (`safety.html`)**
   - Introduces **Tor Browser** (including Standard, Safer, and Safest security levels), **Orbot**, and **Tails** in the campus reporting context.
   - Includes an interactive **Network Metadata Comparison** explorer and summary table comparing Conventional Browser (HTTPS) vs. Tor Browser (Clearnet) vs. Tor Browser (`.onion` Service).
   - Honestly details **what Tor can and cannot protect against** and links directly to verified official Tor Project resources.

---

## Screenshots

### Landing Page (Desktop)
![CampusShield Landing Page — Desktop](docs/screenshots/landing-desktop.png)

### Simulated Incident Reporting Flow (Desktop)
![CampusShield Simulated Reporting Form — Desktop](docs/screenshots/report-desktop.png)

### Digital Safety & Tor Guide (Desktop)
![CampusShield Digital Safety Guide — Desktop](docs/screenshots/safety-desktop.png)

### Responsive Mobile View
![CampusShield Mobile View](docs/screenshots/landing-mobile.png)

---

## Technical Architecture & Stack

CampusShield intentionally uses the **simplest viable, zero-dependency stack** to keep the attack surface tiny, load reliably over Tor circuits, and remain easy to audit line by line:

- **Frontend:** Semantic HTML5, Vanilla CSS3 (system font stack), Minimal Vanilla JavaScript (`assets/js/app.js`).
- **Zero External Dependencies:** No frameworks, no build pipeline, no CDNs, no Google Fonts, no analytics, no cookies, no `localStorage`/`sessionStorage`.
- **Companion Onion Stack (`onion/`):** Official Tor v3 `torrc.example`, zero-log Python 3 stdlib loopback server (`onion/server.py`), hardened `onion/nginx.conf`, and an isolated two-container `onion/docker-compose.yml`.

```mermaid
flowchart LR
  subgraph Clearnet["Public Proof of Concept (GitHub Pages)"]
    B1["Assessor / Student Browser"] -->|"HTTPS (static assets only)"| GHP["GitHub Pages<br/>HTML5 + CSS3 + Vanilla JS"]
    GHP -. "Simulated submit: 0 bytes sent<br/>(handled in browser RAM)" .-> B1
  end

  subgraph Onion["Reproducible Tor v3 Onion Stack (onion/)"]
    B2["Tor Browser<br/>(Standard / Safer / Safest)"] -->|"End-to-end encrypted<br/>3-hop Tor circuit (.onion)"| TOR["Tor Daemon<br/>(HiddenService v3)"]
    TOR -->|"127.0.0.1:8080<br/>(internal loopback only)"| PY["onion/server.py<br/>Access logs OFF · No-JS POST"]
  end
```

See [`docs/ARCHITECTURE_DECISIONS.md`](docs/ARCHITECTURE_DECISIONS.md) for the rationale and trade-offs behind each technical and design choice.

---

## Tor Integration & Hosting Limitation

### How Tor Fits Into CampusShield

- **Accessing the public demo via Tor Browser:** Anyone can open [https://uxer-janine.github.io/campus-shield/](https://uxer-janine.github.io/campus-shield/) in Tor Browser today. Tor hides the user's real IP address from GitHub Pages' edge logs and prevents campus Wi-Fi from observing the visited domain.
- **Hosting CampusShield as a v3 `.onion` service (`onion/`):** Running CampusShield behind a Tor v3 onion service eliminates public DNS queries, removes Tor exit relays, hides the server's physical IP, disables HTTP access logging, and enables **JavaScript-free simulated submissions** at Tor Browser's **Safest** security level.

### Transparent Hosting Limitation

GitHub Pages provides free static HTTPS hosting, which **cannot execute a persistent Tor daemon** (`tor`) to serve a live `.onion` address. Additionally, Tor and Docker were not installed on the local development machine used to author this repository. Rather than claiming an unverified onion deployment, this repository:

1. Deploys the fully interactive proof of concept publicly on GitHub Pages.
2. Ships a complete, reproducible **Tor v3 Onion Service** stack in [`onion/`](onion/README.md) (`torrc.example`, zero-log `server.py`, hardened `nginx.conf`, `Dockerfile`, and `docker-compose.yml`).
3. Clearly documents the exact steps to launch and verify the `.onion` service in Tor Browser.

---

## Installation & Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Uxer-Janine/campus-shield.git
cd campus-shield
```

### 2. Run the Static Demo Locally (Any Browser)

Open `index.html` directly in a browser, or run the included zero-log local server (requires Python 3):

```bash
python3 onion/server.py
# Open http://127.0.0.1:8080 in your browser
```

### 3. Run as a Live Tor v3 Onion Service (Docker Compose)

```bash
docker compose -f onion/docker-compose.yml up --build -d
docker compose -f onion/docker-compose.yml exec tor cat /var/lib/tor/campus-shield/hostname
```

Open the printed `http://<56-character-v3-address>.onion` URL in **Tor Browser**. Full Linux, Docker, and Windows Tor Expert Bundle instructions are in [`onion/README.md`](onion/README.md).

---

## Threat Model & Privacy-by-Design

A concise threat model identifying adversaries (campus network/Wi-Fi operators, retaliatory insiders, compromised shared devices, clearnet hosting logs, and passive network observers), implemented mitigations, and explicit residual risks is documented in **[`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md)**.

Key privacy-by-design controls implemented across the prototype:

- Strict `Content-Security-Policy` (`default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self' data:; base-uri 'self'; form-action 'self'`) and `Referrer-Policy: no-referrer`.
- Zero third-party scripts, fonts, images, trackers, or cookies.
- Zero `localStorage` or `sessionStorage` writes.
- Zero file upload inputs (prevents EXIF/document metadata leaks).
- Explicit loopback-only binding (`127.0.0.1:8080`) and disabled access logging in `onion/server.py` and `onion/nginx.conf`.
- `.gitignore` configured to prevent accidental commits of Tor private keys (`hs_ed25519_secret_key`, `hostname`, `tor-data/`).

---

## Testing & Validation Summary

Full factual verification logs are recorded in **[`docs/TESTING.md`](docs/TESTING.md)**:

- **Static Privacy & CSP Audit:** `0` broken local links, `0` external resource loads, `0` inline scripts/styles, `0` cookie/storage/network API calls in `app.js`, balanced CSS braces.
- **Automated Headless Chromium Tests:** `12/12` interaction and privacy assertions passed (category contextual tips, local PII regex nudge, fictional scenario loader, Web Crypto ephemeral ID, memory wipe, `0` network requests on submit, `0` cookies/storage, reset flow, validation, and Digital Safety observer switcher).
- **Responsive Verification:** Verified desktop (`1440×1050`) and mobile (`390px` viewport: `scrollWidth=375`, zero horizontal page overflow).
- **Live Deployment Verification:** All 6 deployed URLs on `https://uxer-janine.github.io/campus-shield/` returned `200 OK`.

---

## Known Limitations

1. **Demonstration only (no real report delivery):** CampusShield intentionally discards simulated reports in memory. It is **not** a production anonymous reporting platform and must not be used for real campus incidents or emergencies.
2. **No permanently hosted public `.onion` address:** Static GitHub Pages cannot host a Tor daemon; running the `.onion` version requires a Linux VPS or local Docker/Tor host (documented in `onion/README.md`).
3. **Clearnet edge logging on GitHub Pages:** While simulated report text never leaves the browser, GitHub Pages still logs visitor IP addresses when serving the static HTML/CSS/JS files unless accessed through Tor Browser.
4. **Inherent limits of Tor & web browsers:** Tor cannot protect against compromised devices (keyloggers/malware), self-identifying writing details (stylometry), logging into personal accounts in the same session, or physical surveillance.
5. **Local Onion Runtime Verification:** Because Tor, Docker, and Python 3 were unavailable on the authoring Windows host, the `onion/` stack was verified through static code inspection rather than live runtime testing on that machine.

---

## Lessons Learned & Future Opportunities

### Lessons Learned
- **Privacy UX is as important as cryptography:** Clear, calm microcopy and timely local privacy nudges help non-technical students avoid accidental self-identification without overwhelming them.
- **Tor Browser "Safest" mode shapes architecture early:** Designing for JavaScript-disabled users forces honest thinking about static hosting limitations versus zero-log server-side `POST` flows.
- **Do not reinvent whistleblower backends:** Exploring the threat model reinforced why real-world deployments should build on audited, maintained tools like **GlobaLeaks** or **SecureDrop** rather than custom databases.

### Future Opportunities (Fellowship Exploration)
- Hosting a live, hardened Tor v3 onion demonstration on dedicated Linux infrastructure with `Onion-Location` integration.
- Conducting structured usability and digital-safety comprehension sessions with Kenyan university students (using fictional scenarios only) to refine Kiswahili/English privacy guidance.
- Exploring localised **Orbot + Snowflake bridge** onboarding guides tailored for Kenyan campus Wi-Fi and mobile networks.
- Collaborating with civil-society and legal-aid partners on ethical governance models for real anonymous reporting ecosystems.

---

## Transparent AI-Assisted Development Disclosure

AI coding and research assistance (Google Antigravity) was used collaboratively during the design, implementation, static privacy auditing, and documentation of CampusShield. All project motivation, contextual framing, architectural trade-offs, security boundaries, and publication approvals were directed and reviewed by the author, and all Tor technical guidance was cross-checked against official Tor Project documentation.

---

## References & Official Tor Resources

- **Tor Project:** [https://www.torproject.org/](https://www.torproject.org/)
- **Tor Browser User Manual:** [https://tb-manual.torproject.org/](https://tb-manual.torproject.org/)
- **Tor Browser Security Levels:** [https://tb-manual.torproject.org/security-settings/](https://tb-manual.torproject.org/security-settings/)
- **Tor Onion Services Setup Guide:** [https://community.torproject.org/onion-services/setup/](https://community.torproject.org/onion-services/setup/)
- **Tor Bridges & Censorship Circumvention:** [https://tb-manual.torproject.org/circumvention/](https://tb-manual.torproject.org/circumvention/)
- **Orbot (Guardian Project):** [https://orbot.app/](https://orbot.app/)
- **Tails (The Amnesic Incognito Live System):** [https://tails.net/](https://tails.net/)
- **GlobaLeaks:** [https://www.globaleaks.org/](https://www.globaleaks.org/)
- **SecureDrop:** [https://securedrop.org/](https://securedrop.org/)

---

## Licence

Released under the **MIT License** — see [`LICENSE`](LICENSE) for full details.
