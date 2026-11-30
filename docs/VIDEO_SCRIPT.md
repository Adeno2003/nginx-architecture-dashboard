# 5–7 Minute Video Script — NGINX Architecture Dashboard

**Requirement:** Capture **your webcam/face and screen for the entire recording**. Speak in your own words rather than reading word-for-word. Record with Loom, Panopto, or another approved tool, then upload/share its actual URL.

## 0:00–2:00 — Architecture and AI audit

**Show:** README architecture diagram and NGINX official documentation.

“Today I am explaining my NGINX Architecture Dashboard. NGINX acts as a reverse proxy. The client sends an HTTP request to NGINX, and NGINX forwards it to one of the upstream servers. In this example, the two Python backends are sample applications, not part of NGINX itself.

“The default upstream routing method in NGINX is round-robin, which shares requests across equally weighted servers. Other routing policies also exist. My prototype is a browser simulation, not a live NGINX cluster.

“I used ChatGPT to scaffold the visual dashboard and help analyze the design. I checked the key claims against NGINX's official documentation. I corrected a common misunderstanding: simulated counts are not real traffic metrics, and active health checks are a Plus feature rather than a built-in capability of the open-source version.”

## 2:00–4:00 — Live functionality

**Show:** The actual GitHub Pages URL in a browser. Do not use a guessed or unverified URL.

“Here is the working dashboard. On the left is the request path and on the right is the simulator.

“I enter ten requests and click Send. The simulator alternates between two servers, so I expect five on each. Sending one more request gives six to server A and five to server B. The percentages adjust.

“Here is an edge case: a negative input is invalid, so the page displays a warning instead of updating the counters. I can press Reset to clear everything.”

## 4:00–6:00 — QA verification

**Show:** Browser DevTools, phone/tablet viewport, Console and Network tabs, and (if available) Firefox. Also show terminal `npm test` output.

“I used a QA checklist to verify functionality, visual design, console health, accessibility and performance.

“I check a phone width of 375 pixels and a tablet width of 768 pixels. I inspect the layout for overlaps. In the Console and Network tabs I check for JavaScript errors and missing files. I also use Tab to show keyboard focus and check the input label.

“In the terminal, the unit tests check the number validation and the round-robin calculations. I record the actual test results instead of assuming the tests pass.”

**Important:** Only say a test passed when you have actually witnessed that result. If a test fails, explain what failed and what you changed.

## 6:00–6:45 — Conclusion

“The main trade-off is simplicity versus realism. A static simulator is easy to deploy and understand, but does not test real server failure, network traffic or latency. A future improvement would use actual NGINX and Python services in Docker so I could test them end-to-end. I learned that AI-generated architecture descriptions still need official documentation and real testing.”

**Before uploading:** Check recorded length is between 5 and 7 minutes, webcam/face is visible throughout, screen remains readable, and audio is clear.
