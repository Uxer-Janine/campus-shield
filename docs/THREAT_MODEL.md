# Threat Model — CampusShield

> **Scope note:** CampusShield is an experimental proof-of-concept micro-project demonstrating privacy-first design and Tor integration principles for university incident reporting. This threat model documents both what the current prototype mitigates and the residual risks that must be addressed before any real-world production deployment.

---

## 1. Protected Assets

In a university incident-reporting context (modelled using the fictional **Mwangaza University** scenario), the primary assets to protect are:

1. **Reporter identity:** Name, student registration number, course/cohort, IP address, device fingerprint, and physical location at submission time.
2. **Submission metadata:** Exact timestamp, network origin (e.g., campus Wi-Fi login session), browser characteristics, and file/EXIF metadata.
3. **Report integrity & confidentiality:** Ensuring report contents are not intercepted, tampered with, or exposed to unauthorised campus insiders.

---

## 2. Adversary Model

| Adversary | Realistic Capabilities | Primary Goals |
|---|---|---|
| **A1. Campus Network / Wi-Fi Administrator or Local ISP** | Logs DHCP leases, authenticated campus Wi-Fi logins (e.g., captive portal or RADIUS credentials), DNS lookups, TLS SNI hostnames, and traffic timing. Can block domains or Tor directory authorities. | Identify which student visited a reporting website or block access during election periods. |
| **A2. Retaliatory Campus Insider (Official / Faction)** | Has access to student records, class lists, CCTV footage near labs/polling halls, and institutional reporting inboxes. May attempt to correlate writing style, course details, or exact timestamps. | Identify witnesses of alleged electoral malpractice or intimidation to silence or retaliate academically. |
| **A3. Compromised Shared or Personal Device** | Shared university library PCs, hostel computers, or cybercafé machines may have browser history logging, malware, keyloggers, or institutional endpoint monitoring installed. | Recover submitted text or browsing history locally from disk or RAM. |
| **A4. Clearnet Hosting Provider / CDN** | Static hosting platforms (including GitHub Pages) automatically log client IP addresses, timestamps, HTTP headers, and requested URLs at the CDN/edge layer. | Standard operational logging; logs could be requested or exposed in a legal/administrative process. |
| **A5. Passive Network Observer / Malicious Tor Exit Relay** | Can observe unencrypted traffic leaving Tor exit relays (for clearnet HTTP) or attempt traffic correlation across network borders. | Intercept cleartext submissions or correlate sender and destination timing. |

---

## 3. Threats, Mitigations, and Residual Risks

| Threat | Adversary | Implemented Mitigation in CampusShield | Residual Risk & Real-World Requirement |
|---|---|---|---|
| **Direct identity collection** (names, student IDs, emails, accounts) | A2, A4 | No accounts, no login, no name/email/ID fields, and no file uploads (preventing EXIF/document author metadata). | Users may still type self-identifying details in free text. Mitigated partially via contextual tips and local regex nudges; cannot eliminate human error or stylometry. |
| **Third-party tracking & browser fingerprinting** | A1, A4, A5 | Zero third-party scripts, zero analytics, zero external fonts, zero cookies, zero `localStorage`/`sessionStorage`, strict `Content-Security-Policy` (`default-src 'none'`), and `Referrer-Policy: no-referrer`. | Standard browsers remain fingerprintable compared to Tor Browser. Users are guided to use Tor Browser. |
| **Form submission interception or server persistence** | A1, A4, A5 | In the public GitHub Pages demo, submissions are intercepted in memory (`event.preventDefault()`) — **0 bytes leave the browser** and text is cleared upon completion/reset. In `onion/server.py`, `POST /simulate-report` discards text in memory and suppresses access logs. | Because this is a demonstration, reports are never delivered to real reviewers. A production system must use audited end-to-end encrypted whistleblower software (e.g., GlobaLeaks or SecureDrop). |
| **Campus Wi-Fi / ISP observing visited reporting domain** | A1 | Digital Safety guide instructs users to connect via **Tor Browser** (or **Orbot** with bridges on mobile) and provides a reproducible **Tor v3 Onion Service** stack (`onion/`) eliminating public DNS lookups and exit relays. | Campus Wi-Fi can still observe that a device connected to Tor unless pluggable transport **bridges** (e.g., obfs4 or Snowflake) are enabled. |
| **Hosting-level IP & access logging on clearnet** | A4 | Clearly documented as a known limitation of GitHub Pages. Companion `onion/server.py` and `onion/nginx.conf` bind strictly to `127.0.0.1`, disable access logging, and enforce `Cache-Control: no-store`. | Static GitHub Pages logs visitor IPs when loading the demo pages (even though report text is never sent). Accessing the demo via Tor Browser mitigates IP logging on GitHub Pages. |
| **JavaScript attack surface on high-risk browsers** | A3, A5 | Minimal, auditable vanilla JS (~200 lines) with no third-party code. Companion `onion/server.py` supports a **JavaScript-free `POST` flow** compatible with Tor Browser's **Safest** security level. | On static GitHub Pages, Tor Browser **Safest** mode disables JS; CampusShield explicitly warns users via `<noscript>` instead of silently submitting form data over GET/clearnet. |
| **Local forensic traces on shared computers** | A3 | Zero cookies, zero `localStorage`, `Cache-Control: no-store` in `onion/` server, and explicit Digital Safety guidance recommending **Tails** live USB on shared campus/cybercafé machines. | Cannot protect against hardware keyloggers, compromised firmware, shoulder surfing, or CCTV cameras watching the user type. |
| **Global traffic correlation (end-to-end timing attacks)** | A5 | Documented honestly as a fundamental limitation of low-latency onion routing (Tor). | Tor does not defend against a global passive adversary able to observe both the user's entry guard and the destination simultaneously. |

---

## 4. Explicit Out-of-Scope Boundaries

CampusShield **does not** claim to provide:

- Production-grade whistleblower security or guaranteed anonymity.
- Emergency response or physical safety intervention during active campus violence.
- Cryptographic message storage, PGP key management, or anonymous two-way case messaging.
- Protection against compromised endpoints (malware/spyware) or self-identifying narrative content.

---

## 5. References

- Tor Project — [Onion Services Overview & Security Properties](https://community.torproject.org/onion-services/overview/)
- Tor Browser Manual — [Security Settings](https://tb-manual.torproject.org/security-settings/)
- Tails — [Warnings and Limitations](https://tails.net/doc/about/warnings/index.en.html)
- Freedom of the Press Foundation — [SecureDrop](https://securedrop.org/)
- GlobaLeaks — [Open-Source Whistleblowing Software](https://www.globaleaks.org/)
