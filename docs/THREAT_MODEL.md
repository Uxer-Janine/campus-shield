# Preliminary threat model

This model guides a fictional prototype. It is not independently validated, and does not establish that the product is safe for real reporting.

## People and information at risk

University students, candidates, witnesses and people mentioned in reports may face retaliation, academic consequences or intimidation. An institution exercising control over elections, academic records, student accounts, devices or networks is the primary potential adversary. Others include network administrators, political competitors, other students, unauthorized insiders, malicious outsiders and people submitting false information.

Assets include source identities, report content, follow-up conversations, receipt codes, unpublished evidence, reviewer credentials, browsing metadata and review decisions. The prototype holds only fictional examples and tab-memory entries; it has no actual reviewer credentials or evidence repository.

## Risks and current preventive design

| Risk | Current demonstration | Residual limitation |
|---|---|---|
| Direct identification | No identity/contact fields; recognizable email/phone/student-ID patterns flagged and blocked before review/response | Cannot reliably detect names, obfuscated identifiers or all sensitive text |
| Indirect identification | Institution withholding, approximate dates, contextual warnings, review step | Unique circumstances, writing patterns and small groups can expose a person |
| File metadata | No file chooser, upload endpoint or real attachment processing; fixed fictional evidence preview only | Real evidence processing needs isolated handling, metadata review and publication safeguards |
| Report transmission | CSP connect-src/form-action none; JS-only forms handled locally; demo server rejects POSTs without reading report bodies | Hosting requests, browser state, operating-system memory and network metadata are outside that promise |
| Report persistence | No application storage APIs, cookies, service worker or automatic downloads; entries discarded on reload/page exit | Memory clearing is not secure erasure; browser/OS traces, crash dumps, autofill, clipboard and screenshots may remain |
| Insider access | No actual reviewers or server-side reports; private inputs never appear in story data | Real permissions, audit controls, key custody and separation of duties are unimplemented |
| False reports | Distinguishes direct experience, witnessing and hearsay; fictional stories separate allegations and corroboration | No real investigation, fact-checking, moderation or adjudication exists |
| Unsafe publication | Public stories are fixed fictional content separate from entered reports; demonstrate redaction, uncertainty and closure without publication | Real redaction, evidence assessment and retaliation risk review require trained independent people |
| Network monitoring | Explains HTTPS metadata, Tor capabilities, bridges and device limits | This site does not provide Tor routing, an onion service or anonymity |

## Proposed independent review lifecycle

Receive only through assessed infrastructure; triage; assess evidence and conflicts of interest; seek safe clarification through a reporter-controlled inbox; corroborate where possible; review direct/indirect identifiers; assess retaliation and publication risks; decide on redacted publication, private retention, carefully safeguarded referral or closure; explain outcomes to the reporter where safe. Universities potentially implicated must not be the default report recipient. Potential stakeholders are not established partners.

## Before real use

- Establish a genuinely independent operator, reviewer eligibility, safeguarding protocols, conflicts policy, access controls and accountability.
- Obtain qualified Kenyan legal/data-protection advice on lawful operation, source confidentiality, publication, evidence, threats, retention and deletion. This document supplies no legal determination.
- Select and independently assess established reporting software and infrastructure instead of extending demonstration receipt lookup into authentication.
- Design secure receipt entropy/storage/authentication, rate limits, secure transport, encryption and key management, reviewer least privilege and incident response.
- Assess Tor-compatible access/onion hosting, server/reverse-proxy/CDN logs, network and host isolation, updates, backups and supply-chain risk.
- Create retention/deletion policies and evidence handling, malware isolation, metadata processing, source consent and redaction rules.
- Conduct accessibility, abuse, adversarial and independent security assessments; research with Kenyan students using safeguarding procedures.
- Assess no-JavaScript reporting separately. Never silently enable a report endpoint during frontend deployment.

Tor and bridges reduce some exposure but do not guarantee anonymity, protect compromised hardware or restore a completely unavailable internet connection. Deciding not to report may be safer.
