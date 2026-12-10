# CampusShield validation

This record covers the current election-focused demonstration. It is not an independent security audit or usability study with students.

## Accepted redesigned journeys

Browser checks covered the following:

- Landing → safety guide → report form → review → confirmation.
- Empty-form error summary, identifier blocking, institution withholding, sample evidence preview and Back to edit recovery.
- Unique demonstration code, explicit copy confirmation and code-based return in the same tab.
- Simulated reviewer question, empty response error, successful response, Under review status and Exit inbox.
- Invalid/expired code after reload, public empty-inbox sample and closure without publication.
- Explore keyword search, combined university/category filters, chronological ordering, no-results recovery and individual story navigation.
- Article sections separating accounts, fictional corroboration, uncertainty, follow-up and withheld details.
- Expandable safety topics and official learning resources; keyboard Space to toggle topics.
- Mobile menu operation, Tab navigation and Escape returning focus to Menu.

Desktop (1440px), tablet (768px), phone (390px) and small-phone (320px) layouts were reviewed. No horizontal overflow was observed in the checked layouts. Label associations, heading order, visible focus, route/error focus and status feedback were inspected. Calculated palette contrasts: blue/white 7.26:1; charcoal/white 15.43:1; secondary text/white 6.28:1; blue/pale-blue 6.61:1. These checks do not certify every rendered state or WCAG compliance.

## Demonstration privacy boundary

Browser network observation returned zero request events around demonstration submission and separately around Send response, without truncation. Initial HTML/module/font/logo loading is separate from those measurements. External resource links are user-initiated navigation.

No application storage APIs, cookies, service worker, analytics, reporting fetch/XHR/WebSocket or real file input are used. A generated code was unusable after reload. The code never appeared in a URL. This is not secure erasure or a guarantee about browser/OS traces, clipboard history or hosting metadata.

With JavaScript temporarily disabled, no reporting form appeared; an explanation and trusted resources remained available. Script execution was restored afterwards. This was browser emulation, not an actual Tor Browser test.

## Current regression checks

- `node tests/model.test.mjs`: validation, length limits, identifier patterns, withholding institution, combined filters, no-results, ordering and uniqueness/format of 500 demonstration codes.
- `python tests/server_test.py`: seven public pages and security headers; rejected reporting methods; blocked source/checkpoint/traversal paths for GET and HEAD; module/font delivery; no native form in the static fallback.
- `node --check assets/js/ui.mjs` and `git diff --check`.

The branding/cleanup update changes the supplied logo and project organization only. Both accepted JavaScript modules were compared by SHA-256 before and after cleanup and remained byte-for-byte unchanged. The applicable local preview server moved from the retired onion folder to tools/dev_server.py, and its test import was updated.

Current screenshots: [desktop](screenshots/home-desktop.png), [phone](screenshots/home-mobile.png).

## Not performed

Student usability research, a comprehensive screen-reader study, independent security/adversarial testing, legal assessment, actual Tor/onion operation, production load testing and Kiswahili localization. This prototype must not be used for sensitive real reports. See THREAT_MODEL.md before planning any operational service.
