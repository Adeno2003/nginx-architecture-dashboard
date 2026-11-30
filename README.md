# NGINX Architecture Dashboard — Architecture Audit & Tested Prototype

[Open the application after GitHub Pages is enabled](https://adeno2003.github.io/nginx-architecture-dashboard/) · [Video script](docs/VIDEO_SCRIPT.md) · [QA guide](docs/QA_CHECKLIST.md)

> **Live-site status:** The link above is the *expected* GitHub Pages address, not a verified deployed site. Enable Pages in Settings and open the URL before you submit it. The browser simulator is a demonstration, **not** a live NGINX deployment.

## 1. Application studied and architectural style

**Target:** NGINX Open Source, a real web-server/reverse-proxy application.

**Architectural style:** A reverse-proxy and load-balancer front end with upstream application servers, often deployed as part of a layered web architecture. A client sends HTTP to NGINX; NGINX forwards the request to an upstream application instance; that instance returns a response through NGINX. **This is not a microservices database architecture** and the diagram is one example configuration, not a universal map of NGINX internals.

```text
Browser / Client
       |
       | HTTP request
       v
  NGINX reverse proxy
       |
       | upstream group, default round-robin
       +---------------------+
       |                     |
       v                     v
  Python app A          Python app B
       |                     |
       +----------+----------+
                  |
            HTTP response via NGINX
```

| Component | Role | Real / example? |
| --- | --- | --- |
| Browser | Sends requests and displays responses | Real concept |
| NGINX | HTTP entry point / reverse proxy | Real NGINX feature |
| `upstream` group | Lists application servers and routing rules | Real NGINX config |
| Backend A, B | Two illustrative Python servers | Example topology |
| Cache, database, queue | Not required by this minimal architecture | Not implemented |

NGINX supports more than round-robin: its official docs describe least-connected and IP-hash as well. Two equal-weight upstreams with the default policy are modeled here. NGINX Open Source supports **passive failure checks**, while built-in **active health checks are an NGINX Plus feature**, not a feature supplied by this static simulator.

**Official sources:** 
- https://nginx.org/en/docs/http/load_balancing.html
- https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/
- https://docs.nginx.com/nginx/admin-guide/load-balancer/http-health-check/

## 2. Companion proof of concept

A responsive, accessible, static **traffic-distribution simulator** built with HTML, CSS and vanilla JavaScript. The app shows the diagram, simulates 1–100 requests at a time, alternates across two backend counters, shows totals and rounded percentages, validates input, and resets to zero.

The visualization does **not** proxy actual network traffic, launch Python, talk to NGINX, perform real monitoring, or simulate failover. It has no persistence layer, API keys, or production authentication.

**Code map**
- `index.html` — full UI and architecture diagram
- `style.css` — responsive styling, keyboard focus, charts
- `logic.js` — pure testable input validation / round-robin / percentage helpers
- `script.js` — DOM events, displays, statuses and reset
- `tests/logic.test.js` — seven Node built-in unit tests
- `docs/QA_CHECKLIST.md` — manual QA procedure and unverified browser checks
- `docs/VIDEO_SCRIPT.md` — approximately six-minute webcam + screen demo script

## 3. Run locally

**Prerequisites:** Any current browser; Python 3 for optional HTTP server; Node.js 18+ for tests. No `.env` or secrets.

```bash
git clone https://github.com/Adeno2003/nginx-architecture-dashboard.git
cd nginx-architecture-dashboard
python3 -m http.server 8000
```

Open **http://localhost:8000**. If your computer uses `python` rather than `python3`, use `python -m http.server 8000`.

To run the unit tests:

```bash
node --test tests/logic.test.js
# or: npm test
```

No `npm install` is required. Run the tests yourself and capture the terminal output for the video. The tests do not substitute for manual browser, layout, console, or accessibility checks.

## 4. Deployment — GitHub Pages

1. Open [repository Settings → Pages](https://github.com/Adeno2003/nginx-architecture-dashboard/settings/pages).
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then Save.
4. When GitHub shows a live address, open it to ensure `index.html`, `style.css`, `logic.js`, and `script.js` load.
5. Submit **the actual verified published address**, not an untested guessed link.

The older file `index..html` was a naming error; `index.html` is the required hosting entry point.

## 5. AI disclosure and prompt appendix

**Tool used:** OpenAI ChatGPT (November 2026).

**Exact latest request sent by the student:** `do this assingment for me` — accompanied by the complete assignment instructions asking for an architectural analysis, AI companion prototype, verification, customization, testing, deployment, README and 5–7-minute video. Those pasted instructor instructions are the context for this request.

**Earlier scaffold prompt described in this repository's original README (a reconstruction, not preserved as a verbatim tool transcript):**

> Build a static NGINX load-balancer architecture dashboard using HTML, CSS, and JavaScript. Include a client -> NGINX -> two Python backends diagram, a round-robin simulator, counters, input validation, reset, mobile layout, and QA checklist. Clearly identify simulation versus real network behavior.

**Initial generated output:** Browser-only HTML/CSS/JS companion dashboard with a client-to-NGINX-to-two-upstreams diagram, input field, counters and bars.

**What was verified against official sources:**
- Correct: NGINX can reverse-proxy HTTP and distribute requests to multiple upstreams; default distribution is round-robin.
- Misleading assumption to avoid: the two Python backends are *not* built-in NGINX services; they are an illustrative app stack.
- Misleading assumption to avoid: simulated counters do *not* measure actual HTTP traffic.
- Capability distinction: active health checking of the upstream group is documented for NGINX Plus; OSS supports passive health checks.

**What was corrected/customized in this revision:**
- Fixed broken entry filename from `index..html` to `index.html` for standard static deployment.
- Separated the deterministic request logic into `logic.js`, making it independently testable.
- Tightened numeric input parsing to reject scientific notation and fractional values.
- Added seven Node unit tests, manual QA cases, a browser test plan, and a structured video script.
- Kept the educational simulation label and explicit error/status feedback.

**Human verification still required:** Running automated tests, inspecting desktop/mobile/tablet layouts, testing Chromium + Firefox, checking the console and assets, recording screen+camera, and verifying the actual deployment. These are not represented as passed.

## 6. QA and verification

See [the complete QA checklist](docs/QA_CHECKLIST.md). Suggested evidence:
- Terminal: run `npm test`, capture all test results.
- Browser: try 10 requests → A=5, B=5; 1 more → A=6, B=5; Reset → zero.
- Inputs: blank, -1, 1.5, 101, letters, 1e2 should show the validation warning.
- DevTools: inspect at 375px, 768px, 1920px; verify no horizontal overflow.
- Browser engines: Chromium-based browser and Firefox; inspect Console and Network for uncaught errors or 404s.
- Keyboard: Tab through input and buttons; look for focus rings.
- Performance: open DevTools Network and observe load timing (do not invent measurements).

## 7. Trade-offs & retrospective

A static proof of concept is cheap, deterministic, and easy to deploy and test. Its downside is realism: the browser does not exercise NGINX networking, passive retries, upstream connection failures, latency, true load balancing under concurrency, or real application availability. A more faithful next version would use Docker Compose with an actual NGINX reverse proxy and two backend services and perform end-to-end HTTP checks. For this assignment the lightweight simulator makes the routing concept easy to explain and test.

## 8. Deliverables status

- **GitHub repository:** https://github.com/Adeno2003/nginx-architecture-dashboard (public)
- **Source/README:** present on `main`
- **Live deployment:** requires enabling/confirming GitHub Pages
- **Video URL:** not recorded; follow [the provided script](docs/VIDEO_SCRIPT.md) and upload your own 5–7 minute webcam+screen recording

Do not submit a video URL or claim cross-browser QA until those steps are actually complete.
