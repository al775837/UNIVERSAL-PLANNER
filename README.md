# Universal Calendar v1.1.4 TEST — production-compatible release candidate

This branch preserves the original Universal Planner GitHub Pages URL, PWA manifest ID, local storage key, update channel, and saved guest records. It is not a live upgrade until merged and deployed. Keep the v1.0.14 approved stable release as recovery. The separate Universal Calendar TEST app remains unchanged.

## Changes
- Universal Calendar name; Google sign-in, email/password and email-link sign-in, local-only guest mode.
- Verified UID-specific Firebase records; explicit import of existing guest records into an empty account. No automatic mixing of guest and signed-in data.
- Local-first records, asynchronous synchronization, conflict exports, automatic/manual cloud snapshots, export/restore.
- Category events now display colored date bars with a legend and editable details.
- Persistent sign-in on trusted devices; sign out on shared devices. Local browser storage is not encryption.
- Production-compatible app IDs and storage names; isolated TEST caches remain separate.

## Installation and offline operation
- Hosted site after publication: https://al775837.github.io/UNIVERSAL-PLANNER/
- GitHub Pages: deploy from main, root directory. Deploy all web assets together; no service account keys in the public repository.
- Android: open the hosted URL in Chrome or Samsung Internet, then Install app / Add to Home screen.
- iPhone and iPad: Safari > Share > Add to Home Screen.
- Windows, macOS and Linux: open the hosted URL in Chrome/Edge, install if supported; otherwise use browser.
- Standalone index.html: open directly for guest/local features. Sign-in and cloud sync require the hosted HTTPS app; the Firebase bundle is a separate asset. For local web preview use python3 -m http.server 8000 (Windows: py -m http.server 8000). Do not use production sign-in on localhost.
- Open the hosted app online once and allow caching before going offline. Existing downloaded local calendar content works offline. New authentication, verification, sync, cloud backups and online updates need internet.
- To update existing hosted installations use Settings > Check for updates; export before updating. Do not use a shell-only manual update to introduce Firebase into an old installation; use the hosted update with all assets, or a full local package. Manual offline HTML updates are only appropriate for compatible builds with all required assets already installed. Standalone: open newer HTML and restore compatible JSON.
- Backups: export guest data before account creation/import, preserve originals, and use Settings > Restore backup for compatible JSON. To move guest events into cloud, sign in, synchronize an empty account, then Account & sync > Import guest backup. Sign in with the same verified identity on another phone. Never clear browser/site data until backups have been verified.
- The test app shares the Firebase database with production, so test using dedicated accounts and synthetic records only. Do not import sample records into a personal account.

## Build and validation
npm ci; npm run build. Run node test-sync.mjs. Browser tests require Playwright and Chromium; set CHROMIUM_EXECUTABLE when appropriate. The production upgrade harness requires a folder with original v1.0.14 deployed web assets (set BASELINE_DIR). See TEST_RESULTS.md for results and pending live checks.
