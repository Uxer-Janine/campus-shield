#!/usr/bin/env python3
"""
CampusShield — Minimal Zero-Log Local Web Server for Tor v3 Onion Service

Privacy-by-design properties:
1. Binds strictly to loopback (127.0.0.1:8080) by default so it is never
   directly exposed to the public internet; Tor routes .onion traffic to it.
2. Suppresses HTTP access logs so visitor paths, timestamps, and metadata
   are never written to stdout or disk.
3. Sends strict privacy and security headers (CSP, Referrer-Policy,
   Permissions-Policy, Cache-Control: no-store, X-Frame-Options).
4. Supports JavaScript-free (Tor Browser "Safest" mode) simulated submission
   via POST /simulate-report: reads the payload, validates only the category
   and fictional confirmation flag, immediately discards the text in memory,
   and renders a clean HTML confirmation page without storing anything.
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from html import escape
from pathlib import Path
from urllib.parse import parse_qs
import os
import secrets
import sys

SITE_ROOT = Path(__file__).resolve().parent.parent

ALLOWED_CATEGORIES = {
    "electoral-malpractice": "Electoral Malpractice",
    "intimidation": "Intimidation",
    "censorship": "Censorship",
    "academic-retaliation": "Academic Retaliation",
    "violence": "Violence",
}

ALLOWED_AREAS = {
    "Prefer not to specify",
    "Student Centre",
    "Academic Block",
    "Hostel Area",
    "Online / Campus Forum",
}

MAX_POST_BYTES = 8192  # Small hard cap to protect against oversized payloads


class CampusShieldHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SITE_ROOT), **kwargs)

    # Privacy: suppress all default access logging (no IPs, paths, or timestamps)
    def log_message(self, format, *args):
        return

    # Prevent exposing server version headers
    def version_string(self):
        return "CampusShield-Local"

    def end_headers(self):
        self.send_header(
            "Content-Security-Policy",
            "default-src 'none'; style-src 'self'; script-src 'self'; "
            "img-src 'self' data:; base-uri 'self'; form-action 'self'; "
            "frame-ancestors 'none';",
        )
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header(
            "Permissions-Policy",
            "geolocation=(), microphone=(), camera=(), interest-cohort=()",
        )
        super().end_headers()

    def do_GET(self):
        # Restrict served paths strictly to public site files and block traversal
        clean_path = self.path.split("?", 1)[0]
        if ".." in clean_path:
            self.send_error(404, "Not Found")
            return
        if not (clean_path in ("/", "/index.html", "/report.html", "/safety.html", "/favicon.svg") or clean_path.startswith("/assets/")):
            self.send_error(404, "Not Found")
            return
        super().do_GET()

    def do_POST(self):
        clean_path = self.path.split("?", 1)[0]
        if clean_path != "/simulate-report":
            self.send_error(404, "Not Found")
            return

        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_error(400, "Invalid Content-Length")
            return

        if content_length < 0 or content_length > MAX_POST_BYTES:
            self.send_error(413, "Payload Too Large")
            return

        raw_body = self.rfile.read(content_length).decode("utf-8", errors="replace")
        form_data = parse_qs(raw_body, keep_blank_values=True)

        # Extract minimal fields and immediately discard the raw body and text
        raw_category = (form_data.get("category", [""])[0]).strip()
        raw_area = (form_data.get("campus_area", ["Prefer not to specify"])[0]).strip()
        description_len = len((form_data.get("description", [""])[0]).strip())
        confirmed = (form_data.get("fictional_confirm", [""])[0]).strip() == "yes"

        # Explicitly clear references to submitted text in memory
        del raw_body
        del form_data

        if raw_category not in ALLOWED_CATEGORIES or description_len < 20 or not confirmed:
            html = render_error_page()
            self._send_html(400, html)
            return

        category_label = ALLOWED_CATEGORIES[raw_category]
        area_label = raw_area if raw_area in ALLOWED_AREAS else "Prefer not to specify"
        ephemeral_id = f"ONION-DEMO-{secrets.token_hex(2).upper()}-{secrets.token_hex(2).upper()}"

        html = render_confirmation_page(ephemeral_id, category_label, area_label, description_len)
        self._send_html(200, html)

    def _send_html(self, status_code: int, html: str):
        payload = html.encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)


def render_error_page() -> str:
    return """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="referrer" content="no-referrer">
  <title>Incomplete Simulation — CampusShield</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/css/styles.css">
</head>
<body>
  <main class="section">
    <div class="container">
      <div class="card">
        <span class="card-tag">JavaScript-Free Onion Mode</span>
        <h1>Please complete all required fields</h1>
        <p>To simulate a report without JavaScript, select an incident category, write a brief fictional description (at least 20 characters), and check the fictional demonstration confirmation box.</p>
        <p>Nothing was saved or logged.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="/report.html">Return to Simulated Report Form</a>
        </div>
      </div>
    </div>
  </main>
</body>
</html>"""


def render_confirmation_page(ref_id: str, category: str, area: str, char_len: int) -> str:
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="referrer" content="no-referrer">
  <title>Simulation Complete — CampusShield</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/css/styles.css">
</head>
<body>
  <main class="section">
    <div class="container">
      <div class="card">
        <span class="card-tag">JavaScript-Free Onion Simulation Complete</span>
        <h1>Simulated report processed and discarded</h1>
        <p>Your fictional report was received over the local Tor onion backend without requiring JavaScript (compatible with Tor Browser's <strong>Safest</strong> security level). The submitted text was immediately discarded in memory with HTTP access logging disabled.</p>
        <div class="receipt-box">
          <div class="telemetry-grid">
            <div class="telemetry-item">
              <span class="telemetry-label">Ephemeral Reference</span>
              <span class="telemetry-value">{escape(ref_id)}</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-label">Selected Category</span>
              <span class="telemetry-value">{escape(category)}</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-label">General Area</span>
              <span class="telemetry-value">{escape(area)}</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-label">Report Text Handling</span>
              <span class="telemetry-value">{char_len} chars (discarded)</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-label">Access Logs Written</span>
              <span class="telemetry-value">0 lines (disabled)</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-label">Files Stored on Disk</span>
              <span class="telemetry-value">0 bytes</span>
            </div>
          </div>
        </div>
        <div class="btn-row">
          <a class="btn btn-primary" href="/report.html">Simulate Another Report</a>
          <a class="btn btn-secondary" href="/safety.html">Digital Safety Guide</a>
        </div>
      </div>
    </div>
  </main>
</body>
</html>"""


def main():
    host = os.environ.get("CAMPUSSHIELD_HOST", "127.0.0.1")
    port = int(os.environ.get("CAMPUSSHIELD_PORT", "8080"))
    server = ThreadingHTTPServer((host, port), CampusShieldHandler)
    sys.stdout.write(
        f"CampusShield zero-log server listening on http://{host}:{port} "
        "(access logging disabled)\n"
    )
    sys.stdout.flush()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        sys.stdout.write("\nShutting down CampusShield server.\n")
        server.server_close()


if __name__ == "__main__":
    main()
