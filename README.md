# CampusShield

![CampusShield logo](assets/images/campusshield-logo.png)

**Your voice matters. Your safety comes first.**

A student-centred university election integrity reporting and information prototype exploring digital rights, privacy and internet freedom in Kenya.

[Explore the prototype](https://uxer-janine.github.io/campus-shield/) · [View source code](https://github.com/Uxer-Janine/campus-shield)

## 1. The problem

University elections should allow students to vote freely, contest leadership positions and participate in decisions that affect them. However, fear of intimidation and retaliation can discourage students from participating or speaking out against injustices.

Students may face or fear:

- **Academic retaliation:** Withheld grades, unfair retakes, suspension, expulsion or delayed graduation.
- **Election interference:** Unfair candidate disqualification, forced withdrawal, voter intimidation and political coercion.
- **Threats and victimization:** Harassment, discrimination or physical violence for participating or speaking out.
- **Institutional distrust:** Fear of reporting injustices to authorities who may themselves be implicated.
- **Surveillance and censorship:** Monitoring online activities, identifying individuals who speak out and restricting access to information.

When participation comes with personal risks, silence can become a means of self-protection.

**How might we help students participate freely, speak up safely and access credible information without unnecessarily compromising their safety?**

These potential risks form the basis of CampusShield's design exploration.

## 2. About CampusShield

CampusShield explores how university students in Kenya could document election-related injustices, follow up without sharing contact information and access independently reviewed information.

It also explores how Tor and other censorship-circumvention technologies could help students protect their privacy, navigate internet restrictions and exercise their digital rights.

The project is guided by three priorities: **safety, voice and access**, in that order.

> **Demonstration only:** CampusShield is not an operational reporting service. All institutions, stories and reviewer interactions are fictional. Anonymity is not guaranteed. Do not submit real allegations, personal information or sensitive material.

## 3. Design approach

CampusShield considers the entire student experience, from deciding whether to report an incident to accessing information and understanding digital risks.

| Principle | Design response |
|---|---|
| **Safety first** | Minimize identifying information and communicate risks clearly. |
| **Student agency** | Give students control over what they share. |
| **Accessibility** | Use simple language, focused questions and responsive interfaces. |
| **Freedom of access** | Introduce tools for navigating censorship and protecting privacy. |
| **Transparency** | Explain how information is reviewed and what remains uncertain. |
| **Accountability** | Demonstrate responsible follow-up and publication decisions. |

The goal is not to collect as many reports as possible, but to help students make informed decisions.

## 4. The proposed solution

CampusShield brings together four connected experiences.

### Report

A guided, six-question reporting journey helps students describe an incident without requesting their name, email address or student number.

Students can withhold their institution, provide approximate dates, distinguish firsthand from secondhand information and review their responses before submission.

### Follow up

Students receive a demonstration code that allows them to return to a simulated inbox within the same browser tab without creating an account.

The experience explores how communication between students and independent reviewers could work without requiring personal contact information.

### Explore

A searchable information hub presents fictional election-related stories.

Each story explains what was reported, what could be corroborated, what remains uncertain and why certain details were withheld.

### Learn

A practical digital safety guide introduces students to online privacy, surveillance, censorship, internet shutdowns, Tor, bridges and responsible information sharing.

The guide uses relatable scenarios to help students understand these technologies, their benefits and their limitations.

## 5. Tor and internet freedom

Access to information and the ability to communicate privately are important aspects of meaningful student participation.

CampusShield explores Tor as a practical tool for digital privacy and censorship circumvention, particularly in environments where access to information may be monitored or restricted.

### How students could use Tor

[Tor Browser](https://www.torproject.org/download/) routes browser traffic through the Tor network, helping protect browsing privacy and circumvent certain forms of internet censorship.

Within the CampusShield context, students could use Tor Browser to:

- Access restricted election-related information.
- Read independent publications with greater privacy.
- Reduce exposure to online tracking.
- Conceal their original IP address from destination websites.
- Access CampusShield through the Tor network where connectivity permits.

### Navigating network restrictions

When direct access to Tor is blocked, bridges and pluggable transports can provide alternative ways to connect.

Other technologies can also help users navigate or understand internet restrictions.

| Technology | Purpose |
|---|---|
| **Tor Browser** | Supports private browsing and access to restricted websites. |
| **Tor bridges** | Provide alternative entry points into the Tor network. |
| **obfs4** | Makes Tor traffic harder to identify through certain inspection techniques. |
| **Snowflake** | Uses volunteer-operated proxies to help people connect to Tor. |
| **WebTunnel** | Helps Tor connections resemble ordinary HTTPS traffic. |
| **Psiphon** | Provides an alternative means of circumventing internet censorship. |
| **OONI Probe** | Helps investigate and measure internet censorship. |

OONI Probe is a measurement tool, not a circumvention or anonymity tool. Users should understand its testing and data-sharing risks before use.

### A practical student scenario

Imagine a student trying to access independent election-related information through a restricted university network.

CampusShield's educational experience introduces the student to Tor Browser, explains how bridges can help when direct connections are blocked and encourages informed decisions about sharing information online.

It also explains the limitations of these technologies. Tor cannot prevent every form of surveillance, protect information voluntarily disclosed by a user or restore connectivity during a complete internet shutdown.

### Tor and CampusShield's infrastructure

The current prototype introduces Tor through its educational content and is available as a conventional website.

A future implementation could explore:

- Tor-compatible reporting infrastructure.
- Onion services for accessing the platform.
- Secure communication between students and independent reviewers.
- Community-led digital safety and censorship-circumvention education.

These are areas for further exploration, not implemented security features.

## 6. Try the prototype

[Launch CampusShield](https://uxer-janine.github.io/campus-shield/)

Explore the reporting journey, review your responses, receive a demonstration code, follow up and browse fictional stories.

The following public codes demonstrate different review outcomes:

| Code | Scenario |
|---|---|
| `DEMO-EXAMPLE-2027` | A reviewer requests clarification. |
| `DEMO-EMPTY-2027` | A report has no messages yet. |
| `DEMO-CLOSED-2027` | A review ends without publication. |

Reports and responses exist only in the current browser tab. Reloading or closing the tab clears them. Public demonstration codes remain available.

## 7. Technical implementation

CampusShield is a lightweight static web application built with HTML, CSS and vanilla JavaScript, with Python used for local development tooling.

It requires no application framework, database or production backend.

### Implementation decisions

- **Memory-only interactions:** Reports, codes and responses remain in the current browser tab.
- **Minimal data collection:** No names, email addresses or student numbers are requested.
- **Identifier checks:** Recognizable patterns of personal information are checked, although not all identifying details can be detected.
- **Accessible interactions:** Responsive layouts, form labels, keyboard navigation and error feedback.
- **Separate editorial content:** Fictional public stories remain independent of demonstration submissions.
- **Local assets:** Fonts and images are hosted locally, without third-party tracking scripts or analytics.
- **Restricted development server:** Serves approved public files and rejects mutation requests.

### Run locally

Clone the repository and start the development server:

```bash
git clone https://github.com/Uxer-Janine/campus-shield.git
cd campus-shield
python tools/dev_server.py
```

Open `http://127.0.0.1:8806` in a modern browser.

Python 3 is required for the local server. Node.js is used for JavaScript regression tests.

### Project structure

```text
assets/
  css/redesign.css
  fonts/
  images/
  js/model.mjs
  js/ui.mjs

docs/
  THREAT_MODEL.md
  TESTING.md
  screenshots/

tests/
  model.test.mjs
  server_test.py

tools/
  build_pages.py
  dev_server.py
```

Seven HTML entry points support the homepage, reporting, confirmation, follow-up, information hub, individual stories and digital safety guide.

## 8. Privacy, safety and ethical considerations

A reporting platform should not introduce additional risks to the people it intends to support.

For this reason, CampusShield deliberately avoids:

- Real report submissions and investigations.
- Persistent storage of submitted information.
- Actual evidence uploads.
- Live reviewer communication.
- Cookies, analytics and application-managed browser storage.

Simulated submissions and follow-up messages do not generate network requests. With JavaScript disabled, the reporting form is replaced by an explanation and official learning resources.

However, temporary storage does not guarantee anonymity or secure deletion. Browser activity, hosting infrastructure, network monitoring, devices and clipboard history can still expose information.

Using Tor Browser does not make CampusShield a secure reporting service.

A real implementation would require independent governance, safeguarding procedures, Kenyan legal and data-protection review, secure authentication, encryption, reviewer access controls, evidence handling, retention policies and incident response.

See the [preliminary threat model](docs/THREAT_MODEL.md) for further details.

## 9. Testing and validation

The prototype has undergone automated regression checks and manual browser review.

Testing covers:

- Form validation and identifier checks.
- Demonstration codes and simulated follow-up.
- Search, filtering and navigation.
- Desktop, tablet and mobile layouts.
- Keyboard interactions and selected accessibility checks.
- Local server restrictions.
- JavaScript-disabled fallback behaviour.
- Network behaviour during simulated submissions.

Run the available checks:

```bash
node tests/model.test.mjs
python tests/server_test.py
node --check assets/js/ui.mjs
```

These checks do not constitute an independent security audit or comprehensive accessibility assessment.

Primary research with students, usability studies, comprehensive screen-reader testing and real-world Tor infrastructure testing remain outstanding.

See the [testing documentation](docs/TESTING.md) for detailed results and limitations.

## 10. Future considerations

CampusShield remains an exploratory prototype. Further development would depend on research, community engagement and independent assessment.

Potential areas of development include:

- **Student research:** Understand reporting behaviours, trust, digital risks and accessibility needs.
- **Digital rights education:** Develop practical, locally relevant resources on Tor, privacy and censorship circumvention.
- **Community engagement:** Explore collaboration with student communities, digital rights advocates and internet freedom communities.
- **Tor infrastructure:** Assess onion services and established privacy-preserving reporting technologies.
- **Independent governance:** Define reviewer responsibilities, safeguarding and responsible publication practices.
- **Accessibility and localization:** Explore Kiswahili support and conduct broader accessibility testing.
- **Usability evaluation:** Assess whether students understand reporting, follow-up and digital safety guidance.

The priority is to establish whether such a service can be useful, trustworthy and responsibly operated before enabling real reporting.

## 11. References and inspiration

CampusShield draws inspiration from existing work in civic participation, digital rights, whistleblower protection and internet freedom.

| Resource | Area of inspiration |
|---|---|
| [Tor Project](https://www.torproject.org/) | Online privacy, anonymity and internet freedom. |
| [Tor Support](https://support.torproject.org/) | Tor Browser, bridges and censorship circumvention. |
| [OONI](https://ooni.org/) | Internet censorship measurement. |
| [Psiphon](https://psiphon.ca/) | Censorship circumvention. |
| [Ushahidi / Uchaguzi](https://www.ushahidi.com/) | Civic participation and election monitoring. |
| [SecureDrop](https://securedrop.org/) | Confidential source communication. |
| [GlobaLeaks](https://www.globaleaks.org/) | Whistleblowing and reporting infrastructure. |
| [Access Now](https://www.accessnow.org/) | Digital rights and digital safety. |

These resources serve as references for the exploration. CampusShield is not affiliated with or endorsed by these organizations and does not claim to implement their security protections.

## 12. Project credits

**Designed and developed by Janine Robi Makorre.**

CampusShield is an independent service and product design exploration at the intersection of student participation, digital rights, privacy and internet freedom.

AI tools assisted with aspects of implementation and documentation, followed by code checks and manual browser review.

## 13. License

CampusShield is distributed under the [MIT License](LICENSE).

The locally hosted Inter typeface is distributed under the [SIL Open Font License](assets/fonts/OFL.txt).
