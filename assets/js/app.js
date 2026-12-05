/* ==========================================================================
   CampusShield — Client-Side Simulation & Privacy Guidance
   - Zero network transmission on submission
   - Zero cookies, zero localStorage, zero sessionStorage
   - All privacy checks run strictly in browser memory
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initReportForm();
    initObserverExplorer();
  });

  /* ------------------------------------------------------------------------
     1. Accessible Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var navList = document.getElementById("primary-nav-list");
    if (!toggle || !navList) return;

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      navList.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navList.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        navList.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Simulated Incident Reporting Flow (report.html)
     ------------------------------------------------------------------------ */
  var CATEGORY_GUIDANCE = {
    "electoral-malpractice": {
      label: "Electoral Malpractice",
      tip: "Describe observable process irregularities (such as unsealed ballot boxes or obstructed observer access) without naming specific student observers who might be traced back to a single polling table."
    },
    "intimidation": {
      label: "Intimidation",
      tip: "Avoid quoting exact private messages sent only to you. Summarize the pattern of threats in neutral language so the wording cannot identify the recipient."
    },
    "censorship": {
      label: "Censorship",
      tip: "If reporting removed posters, blocked campus portals, or silenced student meetings, describe the public impact rather than mentioning which personal account or device you used to access it."
    },
    "academic-retaliation": {
      label: "Academic Retaliation",
      tip: "Academic retaliation risks are often tied to small classes or specific course codes. Avoid mentioning exact course units, supervisor names, or unique thesis topics that could narrow down your identity."
    },
    "violence": {
      label: "Violence",
      tip: "Prioritise immediate physical safety first. CampusShield is a demonstration and cannot dispatch emergency assistance. When documenting a fictional scenario, avoid sharing exact room numbers or personal medical details."
    }
  };

  var FICTIONAL_EXAMPLES = [
    {
      category: "electoral-malpractice",
      area: "Student Centre",
      description:
        "During the fictional Mwangaza University student council polling period, ballot tallying at the main hall was paused without explanation while accredited student observers were asked to wait outside the room for nearly forty minutes."
    },
    {
      category: "academic-retaliation",
      area: "Academic Block",
      description:
        "Following a fictional student forum questioning campaign spending at Mwangaza University, several students who spoke publicly were informally warned that their upcoming continuous assessment marks could be negatively affected if they continued raising complaints."
    },
    {
      category: "intimidation",
      area: "Hostel Area",
      description:
        "On the evening before the fictional Mwangaza University delegates vote, groups of unidentified individuals circulated near the residence walkways warning students not to attend morning polling stations."
    }
  ];

  function initReportForm() {
    var form = document.getElementById("incident-form");
    if (!form) return;

    var formContainer = document.getElementById("report-form-container");
    var confirmationPanel = document.getElementById("confirmation-panel");
    var descriptionInput = document.getElementById("incident-description");
    var areaSelect = document.getElementById("campus-area");
    var confirmCheckbox = document.getElementById("fictional-confirm");
    var charCount = document.getElementById("char-count");
    var privacyWarningBox = document.getElementById("privacy-warning-box");
    var privacyWarningText = document.getElementById("privacy-warning-text");
    var errorBox = document.getElementById("form-error-box");
    var errorText = document.getElementById("form-error-text");
    var contextualTipTitle = document.getElementById("contextual-tip-title");
    var contextualTipBody = document.getElementById("contextual-tip-body");
    var loadExampleBtn = document.getElementById("load-example-btn");
    var clearFormBtn = document.getElementById("clear-form-btn");
    var resetSimulationBtn = document.getElementById("reset-simulation-btn");

    var receiptIdEl = document.getElementById("receipt-id");
    var receiptCategoryEl = document.getElementById("receipt-category");
    var receiptAreaEl = document.getElementById("receipt-area");
    var receiptCharsEl = document.getElementById("receipt-chars");

    var exampleIndex = 0;

    // Update sidebar privacy tip when incident category changes
    var categoryRadios = form.querySelectorAll('input[name="category"]');
    categoryRadios.forEach(function (radio) {
      radio.addEventListener("change", function () {
        updateContextualTip(radio.value);
      });
    });

    function updateContextualTip(value) {
      var info = CATEGORY_GUIDANCE[value];
      if (!info || !contextualTipTitle || !contextualTipBody) return;
      contextualTipTitle.textContent = "Privacy tip: " + info.label;
      contextualTipBody.textContent = info.tip;
    }

    // Live character counter & local in-memory PII pattern check
    function inspectDescriptionLocally() {
      var text = descriptionInput.value || "";
      if (charCount) {
        charCount.textContent = text.length + " / 1,500 characters";
      }

      var warnings = detectPotentialIdentifiers(text);
      if (warnings.length > 0) {
        privacyWarningText.textContent =
          "Local privacy check (never leaves your browser): Your text appears to include " +
          warnings.join(", ") +
          ". In a real reporting scenario, removing personal identifiers helps reduce the risk of re-identification.";
        privacyWarningBox.classList.remove("hidden");
      } else {
        privacyWarningBox.classList.add("hidden");
        privacyWarningText.textContent = "";
      }
    }

    descriptionInput.addEventListener("input", inspectDescriptionLocally);

    // Load a fictional Mwangaza University scenario for easy evaluation
    if (loadExampleBtn) {
      loadExampleBtn.addEventListener("click", function () {
        var sample = FICTIONAL_EXAMPLES[exampleIndex % FICTIONAL_EXAMPLES.length];
        exampleIndex += 1;

        var targetRadio = form.querySelector(
          'input[name="category"][value="' + sample.category + '"]'
        );
        if (targetRadio) {
          targetRadio.checked = true;
          updateContextualTip(sample.category);
        }
        if (areaSelect) {
          areaSelect.value = sample.area;
        }
        descriptionInput.value = sample.description;
        if (confirmCheckbox) {
          confirmCheckbox.checked = true;
        }
        hideError();
        inspectDescriptionLocally();
        descriptionInput.focus();
      });
    }

    // Clear form in memory
    if (clearFormBtn) {
      clearFormBtn.addEventListener("click", function () {
        wipeFormState();
      });
    }

    // Intercept submission completely client-side (0 bytes transmitted)
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      hideError();

      var selectedRadio = form.querySelector('input[name="category"]:checked');
      var description = (descriptionInput.value || "").trim();

      if (!selectedRadio) {
        showError("Please select an incident category before simulating a report.");
        return;
      }

      if (description.length < 20) {
        showError(
          "Please enter a brief fictional description (at least 20 characters) or use the 'Load fictional example' button."
        );
        descriptionInput.focus();
        return;
      }

      if (confirmCheckbox && !confirmCheckbox.checked) {
        showError(
          "Please confirm that this entry uses fictional demonstration data and contains no real personal information."
        );
        confirmCheckbox.focus();
        return;
      }

      var categoryInfo = CATEGORY_GUIDANCE[selectedRadio.value] || {
        label: selectedRadio.value
      };
      var chosenArea = areaSelect ? areaSelect.value : "Not specified";
      var ephemeralId = generateEphemeralDemoId();

      // Populate confirmation receipt with non-persistent metadata only
      receiptIdEl.textContent = ephemeralId;
      receiptCategoryEl.textContent = categoryInfo.label;
      receiptAreaEl.textContent = chosenArea;
      receiptCharsEl.textContent = description.length + " characters (discarded in memory)";

      // Immediately clear the text input from memory once simulated
      descriptionInput.value = "";
      if (charCount) {
        charCount.textContent = "0 / 1,500 characters";
      }
      privacyWarningBox.classList.add("hidden");

      formContainer.classList.add("hidden");
      confirmationPanel.classList.remove("hidden");
      confirmationPanel.focus();
      confirmationPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    if (resetSimulationBtn) {
      resetSimulationBtn.addEventListener("click", function () {
        receiptIdEl.textContent = "—";
        receiptCategoryEl.textContent = "—";
        receiptAreaEl.textContent = "—";
        receiptCharsEl.textContent = "—";
        wipeFormState();
        confirmationPanel.classList.add("hidden");
        formContainer.classList.remove("hidden");
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    function wipeFormState() {
      form.reset();
      hideError();
      privacyWarningBox.classList.add("hidden");
      privacyWarningText.textContent = "";
      if (charCount) {
        charCount.textContent = "0 / 1,500 characters";
      }
      if (contextualTipTitle && contextualTipBody) {
        contextualTipTitle.textContent = "Before you write";
        contextualTipBody.textContent =
          "Select an incident category to view tailored privacy tips. Never include real names, student numbers, phone numbers, or exact dates in any anonymous report.";
      }
    }

    function showError(message) {
      errorText.textContent = message;
      errorBox.classList.remove("hidden");
      errorBox.focus();
    }

    function hideError() {
      errorBox.classList.add("hidden");
      errorText.textContent = "";
    }
  }

  /* ------------------------------------------------------------------------
     Client-Side Regex Privacy Nudges (Strict In-Memory Check)
     Detects accidental email addresses, phone numbers, or student reg IDs.
     ------------------------------------------------------------------------ */
  function detectPotentialIdentifiers(text) {
    var findings = [];
    if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text)) {
      findings.push("an email address");
    }
    if (/(?:\+?254|0)(?:7|1)\d{2}[\s-]?\d{3}[\s-]?\d{3}\b/.test(text)) {
      findings.push("a phone number");
    }
    if (/\b[A-Z]{2,4}\d{2,3}[-/]\d{3,5}\/\d{4}\b/i.test(text)) {
      findings.push("a student registration number pattern");
    }
    return findings;
  }

  /* ------------------------------------------------------------------------
     Ephemeral In-Memory Simulation Reference ID
     Uses Web Crypto API (standard browser CSPRNG) — never transmitted or saved.
     ------------------------------------------------------------------------ */
  function generateEphemeralDemoId() {
    var bytes = new Uint8Array(4);
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      window.crypto.getRandomValues(bytes);
    } else {
      for (var i = 0; i < bytes.length; i++) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    var hex = Array.from(bytes)
      .map(function (b) {
        return b.toString(16).padStart(2, "0").toUpperCase();
      })
      .join("");
    return "DEMO-" + hex.slice(0, 4) + "-" + hex.slice(4, 8);
  }

  /* ------------------------------------------------------------------------
     3. Interactive Network Visibility Explorer (safety.html)
     ------------------------------------------------------------------------ */
  var NETWORK_MODES = {
    conventional: {
      heading: "Conventional Browser (HTTPS over Campus Wi-Fi or Mobile Data)",
      summary:
        "HTTPS encrypts the contents of the page you read or submit, but network metadata remains visible to campus Wi-Fi administrators, your ISP, and the destination server.",
      campusWifi: {
        status: "Exposed",
        cls: "pill-exposed",
        detail: "Sees your device, exact time of connection, DNS lookup, and the domain name you visited."
      },
      exitRelay: {
        status: "Not applicable",
        cls: "pill-partial",
        detail: "Traffic goes directly from your ISP to the hosting server without Tor relays."
      },
      server: {
        status: "Exposed",
        cls: "pill-exposed",
        detail: "Hosting logs receive your real IP address (or campus NAT IP), timestamp, and browser user-agent."
      }
    },
    torClearnet: {
      heading: "Tor Browser Accessing a Standard HTTPS Website",
      summary:
        "Your traffic is encrypted in layers across three Tor relays. Your campus Wi-Fi sees that you connected to Tor, not which website you visited. The destination server sees the Tor exit relay's IP instead of yours.",
      campusWifi: {
        status: "Shielded",
        cls: "pill-shielded",
        detail: "Sees an encrypted Tor connection (unless bridges are used), but cannot see the destination website."
      },
      exitRelay: {
        status: "Partial",
        cls: "pill-partial",
        detail: "Sees the destination domain, but HTTPS protects page contents and the exit does not know your IP."
      },
      server: {
        status: "Shielded",
        cls: "pill-shielded",
        detail: "Sees only the Tor exit relay IP address, not your real IP or campus location."
      }
    },
    torOnion: {
      heading: "Tor Browser Accessing a Tor v3 Onion Service (.onion)",
      summary:
        "Traffic never leaves the Tor network at all. There is no exit relay, no public DNS lookup, and the connection is end-to-end encrypted and authenticated by the .onion address itself.",
      campusWifi: {
        status: "Shielded",
        cls: "pill-shielded",
        detail: "Sees only an encrypted connection to your Tor entry guard (or bridge); no DNS query is sent."
      },
      exitRelay: {
        status: "Eliminated",
        cls: "pill-shielded",
        detail: "No exit relay is used — traffic stays entirely inside the Tor network end to end."
      },
      server: {
        status: "Shielded",
        cls: "pill-shielded",
        detail: "Receives traffic only via localhost (127.0.0.1) with no client IP address and logs disabled."
      }
    }
  };

  function initObserverExplorer() {
    var tabs = document.querySelectorAll(".mode-tab");
    if (!tabs.length) return;

    var headingEl = document.getElementById("mode-heading");
    var summaryEl = document.getElementById("mode-summary");
    var wifiBadge = document.getElementById("obs-wifi-badge");
    var wifiDetail = document.getElementById("obs-wifi-detail");
    var exitBadge = document.getElementById("obs-exit-badge");
    var exitDetail = document.getElementById("obs-exit-detail");
    var srvBadge = document.getElementById("obs-server-badge");
    var srvDetail = document.getElementById("obs-server-detail");

    function renderMode(modeKey) {
      var data = NETWORK_MODES[modeKey];
      if (!data) return;

      tabs.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.dataset.mode === modeKey));
      });

      headingEl.textContent = data.heading;
      summaryEl.textContent = data.summary;

      wifiBadge.textContent = data.campusWifi.status;
      wifiBadge.className = data.campusWifi.cls;
      wifiDetail.textContent = data.campusWifi.detail;

      exitBadge.textContent = data.exitRelay.status;
      exitBadge.className = data.exitRelay.cls;
      exitDetail.textContent = data.exitRelay.detail;

      srvBadge.textContent = data.server.status;
      srvBadge.className = data.server.cls;
      srvDetail.textContent = data.server.detail;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        renderMode(tab.dataset.mode);
      });
    });
  }
})();
