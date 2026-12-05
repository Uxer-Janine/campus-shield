# Architecture & Design Decisions — CampusShield

This document records significant technical and UX design decisions made during the development of **CampusShield**, along with their rationale and trade-offs.

---

## ADR-01: Zero-Dependency Static HTML5, CSS3, and Vanilla JS

- **Decision:** Build the frontend using pure semantic HTML5, vanilla CSS3 (system font stack), and minimal vanilla JavaScript (`assets/js/app.js`) with no frontend frameworks, bundlers, external fonts, or CDN libraries.
- **Rationale:**
  - Eliminates third-party network requests (such as Google Fonts or analytics scripts) that leak visitor IP addresses and browsing metadata.
  - Minimises the JavaScript attack surface and makes the entire client codebase easy to audit in minutes by security reviewers or learners.
  - Keeps total page weight tiny, supporting fast loading over Tor circuits and constrained Kenyan mobile/campus connections.
- **Trade-offs:** No component-framework abstractions; shared header/footer markup is maintained cleanly across three small HTML files. For a 3-page micro-project, simplicity and auditability outweigh build-tooling convenience.

---

## ADR-02: Strict In-Memory Client-Side Simulation for the Public Demo

- **Decision:** Intercept form submission on the public GitHub Pages demo (`event.preventDefault()`), generate an ephemeral reference code locally via `window.crypto.getRandomValues`, discard the text immediately from DOM inputs, and transmit **0 bytes** to any server.
- **Rationale:**
  - Honours the requirement not to transmit or permanently store real reports or sensitive student information.
  - Ensures that even if a visitor accidentally types real personal data on the public clearnet demo, it never crosses the wire or lands in a database.
  - Allows assessors to verify zero transmission directly in browser Developer Tools.
- **Trade-offs:** The public static demo does not demonstrate real end-to-end message delivery to a case handler. This boundary is explicitly explained on the Landing Page and Confirmation Screen.

---

## ADR-03: Graceful Handling of Tor Browser "Safest" Mode (JavaScript Disabled)

- **Decision:** Provide two complementary behaviours when JavaScript is disabled:
  1. On **static hosting (GitHub Pages)**, display an explicit `<noscript>` privacy notice explaining why a static HTML form cannot safely simulate submission without leaking data via HTTP requests or URL query logs.
  2. In the companion **Tor Onion Service server (`onion/server.py`)**, handle `POST /simulate-report` cleanly without JavaScript, discarding the payload in memory, disabling access logging, and returning a zero-cache HTML confirmation page.
- **Rationale:** High-risk Tor users frequently browse at the **Safest** security level (which disables JavaScript globally). A Tor-aware application should never silently degrade into an unsafe `GET` form that logs report contents into server/browser URLs.
- **Trade-offs:** Requires maintaining a tiny, zero-dependency Python stdlib server (`onion/server.py`) alongside the static frontend.

---

## ADR-04: Dual-Layer Deployment Model (GitHub Pages + Reproducible v3 Onion Stack)

- **Decision:** Deploy the interactive public proof of concept to **GitHub Pages** while packaging a complete, reproducible **Tor v3 Onion Service** stack (`onion/torrc.example`, `onion/server.py`, `onion/nginx.conf`, `onion/Dockerfile`, `onion/docker-compose.yml`).
- **Rationale:**
  - GitHub Pages provides immediate, free, HTTPS-enforced access for fellowship assessors without ongoing VPS infrastructure costs.
  - Static hosting cannot run a Tor daemon, so providing an isolated Docker Compose stack (where the web container has no public port and communicates only over an internal bridge to the Tor container) enables any reviewer to launch and verify a real v3 `.onion` service reproducibly.
- **Trade-offs:** No persistent public `.onion` URL is continuously hosted on free static infrastructure. This limitation is documented transparently in `README.md` and `onion/README.md`.

---

## ADR-05: Local In-Memory Privacy Nudges Instead of File Uploads or Mandatory Detail Fields

- **Decision:** Omit file upload inputs entirely, make campus area optional ("Prefer not to specify" as the default), update contextual privacy tips dynamically by incident category, and perform lightweight client-side regex checks for accidental emails, Kenyan phone numbers (`+254`/`07`/`01`), or university registration number formats.
- **Rationale:**
  - Uploaded photos and PDFs frequently carry EXIF GPS coordinates, camera serial numbers, or author names that can deanonymise students.
  - Contextual nudges at the moment of writing reduce cognitive load and teach operational security habits (OpSec) organically.
- **Trade-offs:** Regex nudges cannot catch every identifying detail (such as names, unique anecdotes, or stylometry), so they are framed strictly as helpful reminders rather than foolproof anonymisation.

---

## ADR-06: Fictional University Framing (*Mwangaza University*)

- **Decision:** Frame all interactive examples and walkthrough scenarios around a fictional Kenyan institution (**Mwangaza University**) while referencing the author's real motivation at JKUAT strictly as personal background context without alleging unverified historical facts.
- **Rationale:** Prevents defamation, avoids encouraging real whistleblowing on a non-production prototype, and allows assessors to test realistic workflows safely.
