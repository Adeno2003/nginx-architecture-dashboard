# Web Project Testing & Quality Assurance Guide

**Scope:** NGINX static educational simulator. The following are planned checks, not a record of live browser execution. Enter actual observations and browser names after running them.

## Functional testing

| ID | Steps | Expected | Actual | Status |
|---|---|---|---|---|
| F01 | Load page and enter 10; select Send | A=5, B=5, total 10; percentages 50/50 | — | Not run |
| F02 | Send one more request | A=6, B=5, total 11 | — | Not run |
| F03 | Select Reset | A=0, B=0, total 0; bars empty | — | Not run |
| F04 | Leave count empty; select Send | Warning; counters do not change | — | Not run |
| F05 | Test -1, 0, 1.5, 101, abc, 1e2 | Warning, no changes | — | Not run |
| F06 | Enter 100 | Valid; exactly 100 simulated requests added | — | Not run |
| F07 | Click Send rapidly | Counts remain correct; no uncaught errors | — | Not run |

## UI / responsive tests

| ID | Viewport | Expected | Actual | Status |
|---|---|---|---|---|
| R01 | 1920 × 1080 desktop | Clean two-column grid, no overlaps | — | Not run |
| R02 | 768 × 1024 tablet | Readable grid and diagram, no overflow | — | Not run |
| R03 | 375 × 812 phone | Single-column panels, readable buttons/nodes | — | Not run |
| R04 | 320 × 640 narrow phone | Backend boxes stack when needed | — | Not run |

## Cross-browser / console

| ID | Browser | Expected | Actual | Status |
|---|---|---|---|---|
| B01 | Chrome/Edge (Chromium engine) | No uncaught JS errors, failed asset 404s | — | Not run |
| B02 | Firefox (Gecko engine) | Same basic interactions, no uncaught errors or 404s | — | Not run |

**DevTools instructions:** Open the Console and Network tabs, reload, run F01–F05 and observe messages and failed resources. A third-party browser extension warning is not necessarily an application error; investigate its source.

## Accessibility / performance

| ID | Steps | Expected | Actual | Status |
|---|---|---|---|---|
| A01 | Tab through page | Input, links and buttons are reachable in sensible order | — | Not run |
| A02 | Focus controls with keyboard | Visible outline | — | Not run |
| A03 | Enter invalid input | Visible status text updates without alert popup | — | Not run |
| P01 | Reload page with DevTools Network open | No blocked requests; note total loading time | — | Not run |

## Automated logic tests

Run: `npm test`

The seven unit tests cover accepted limits, rejected inputs, even and odd request distribution, continuing rotation, internal invalid parameters and percentage calculations. **Record your own actual output here** and show it on camera. No pass/fail result is claimed in advance.

### Evidence to capture in video

1. Working published page URL and architecture diagram.
2. Counters before/after Send and Reset, including one invalid input.
3. Responsive mode set to 375px and 768px.
4. Browser Console and Network without app errors or 404s.
5. Chromium and Firefox browser windows (or test reports with browser indicated).
6. Terminal test results and a quick keyboard Tab demonstration.
