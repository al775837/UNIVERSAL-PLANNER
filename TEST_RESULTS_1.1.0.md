# Universal Calendar 1.1.0 TEST — updated test record
Supersedes the initial browser-unavailable note in ACCOUNT_SYNC_TEST.md.

- PASS: build with pinned Firebase SDK and esbuild.
- PASS: application script parses; five record reconciliation assertions.
- PASS: actual Chromium preview at 400x780 — Settings > Account & synchronization, email and Google controls visible, Continue offline, service worker cached reload while browser offline, account panel reopens, no uncaught page errors. External network requests blocked.
- PASS: desktop 1280x800 account panel opens.
- PASS: actual Chromium with mock Firebase — sign into account A and B, confirm distinct local calendar snapshots and preserved guest data after sign-out. This proves client-side separation only, not backend authorization.
- NOT VERIFIED: real authentication, Firestore security rules, email links, live cross-device sync, offline signed-in startup, physical phones/tablets, full regression suite, backups and recovery. Do not publish until validated.

Run node test-sync.mjs. To repeat browser tests, install Playwright in the test environment and its Chromium or set CHROMIUM_EXECUTABLE to a working Chromium binary, then run node test-account-ui.cjs and node test-account-isolation.cjs.
