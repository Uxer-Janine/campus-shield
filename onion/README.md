# Running CampusShield as a Tor v3 Onion Service

CampusShield's public demonstration is hosted on **GitHub Pages** so fellowship reviewers can interact with the interface immediately. Because GitHub Pages is static clearnet hosting, it cannot run a Tor daemon to serve a persistent `.onion` address.

This directory provides a complete, reproducible, zero-dependency **Tor v3 Onion Service** setup following the official [Tor Project Onion Services Setup Guide](https://community.torproject.org/onion-services/setup/).

---

## Why Host CampusShield as an Onion Service?

| Property | GitHub Pages (Clearnet HTTPS) | Self-Hosted Tor v3 Onion Service |
|---|---|---|
| Public DNS lookup | Visible to campus Wi-Fi / ISP unless using Tor Browser | Eliminated — `.onion` addresses resolve inside the Tor network |
| Tor exit relay | Used if accessed via Tor Browser | Eliminated — traffic stays inside Tor end to end |
| Client IP address | Logged by clearnet CDN / hosting infrastructure | Hidden — web server only sees `127.0.0.1` (loopback) |
| Access logs | Controlled by third-party host | Explicitly disabled in `onion/server.py` and `onion/nginx.conf` |
| Tor Browser **Safest** mode (No JS) | Cannot submit static form without leaking data via network | Supported cleanly via zero-log `POST /simulate-report` in `onion/server.py` |

---

## Option 1: Reproducible Setup with Docker Compose (Recommended)

From the root of the `campus-shield` repository:

```bash
# 1. Start the isolated web server and Tor v3 onion service
docker compose -f onion/docker-compose.yml up --build -d

# 2. Wait ~15 seconds for Tor to bootstrap and generate your v3 keys, then print your .onion URL
docker compose -f onion/docker-compose.yml exec tor cat /var/lib/tor/campus-shield/hostname
```

Copy the 56-character `.onion` hostname (e.g., `http://<56-chars>.onion`) and open it in **Tor Browser**.

To stop and remove the containers:

```bash
docker compose -f onion/docker-compose.yml down
```

*(Note: `tor_keys` is stored in a Docker volume and never committed to Git. Add `-v` to `down` if you want to permanently destroy the generated onion keys.)*

---

## Option 2: Linux Server Setup (Debian / Ubuntu)

1. **Install Tor** using the official Tor Project instructions at [community.torproject.org/onion-services/setup/install](https://community.torproject.org/onion-services/setup/install/).
2. **Start the CampusShield zero-log loopback server** (bound strictly to `127.0.0.1:8080`):

   ```bash
   python3 onion/server.py
   ```

   *(Alternatively, configure Nginx using `onion/nginx.conf`.)*

3. **Configure `/etc/tor/torrc`** by adding the directives from `onion/torrc.example`:

   ```text
   HiddenServiceDir /var/lib/tor/campus-shield/
   HiddenServicePort 80 127.0.0.1:8080
   ```

4. **Restart Tor and inspect your v3 `.onion` address:**

   ```bash
   sudo systemctl restart tor
   sudo cat /var/lib/tor/campus-shield/hostname
   ```

---

## Option 3: Local Testing on Windows (Tor Expert Bundle)

1. Download the official **Tor Expert Bundle** from [torproject.org/download/tor](https://www.torproject.org/download/tor/) and verify its signature.
2. Create a local `onion/torrc` (already ignored by `.gitignore`) pointing to a private local key folder:

   ```text
   SocksPort 0
   HiddenServiceDir ./onion/tor-data/
   HiddenServicePort 80 127.0.0.1:8080
   ```

3. Start `python onion/server.py` in one terminal and `tor.exe -f onion/torrc` in a second terminal.
4. Read `./onion/tor-data/hostname` and open `http://<your-56-char-address>.onion` in **Tor Browser**.

---

## Verification Checklist (Tor Browser)

Once running, verify your onion deployment in **Tor Browser**:

1. Open `http://<your-56-char-address>.onion` in Tor Browser and confirm the **purple onion icon** appears in the address bar (indicating an authenticated v3 onion circuit).
2. Click the circuit diagram icon in the address bar and confirm the circuit stays within Tor relays with no exit node.
3. Switch Tor Browser to **Security Level → Safest** (JavaScript disabled), visit `/report.html`, fill in a fictional scenario, and submit — confirm `onion/server.py` returns the confirmation page without JavaScript and writes zero log lines.
4. Confirm port `8080` is **not** reachable from external network interfaces (`ss -tlnp` should show `127.0.0.1:8080` only).

---

## Key Security Reminder

- **Never commit** `hs_ed25519_secret_key`, `hs_ed25519_public_key`, or `tor-data/` to Git. Anyone holding your secret key can impersonate your `.onion` address.
- This repository's `.gitignore` explicitly excludes all Tor key files and directories.
