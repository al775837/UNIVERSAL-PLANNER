# Universal Calendar 1.1.1 TEST — account integration and event chart checkpoint

Development branch only. Do not merge or publish to existing installations yet.
The main branch and its original PWA ID, URL, guest data key and update protocol remain unchanged.

## Build and local launch

Node.js and npm: run npm ci and npm run build in this directory. The generated Firebase bundle is already committed.
Serve all files with python3 -m http.server 8000 (Windows: py -m http.server 8000), then visit http://localhost:8000/index.html.
Use the browser menu on Android, Chrome/Edge desktop (Windows/macOS/Linux) or Safari Share > Add to Home Screen on iOS after hosted HTTPS release.
Offline guest use relies on first successful PWA cache installation; standalone index.html runs guest-only with no cloud login. Export JSON backups before switching browser, device, host or update.
Production authentication is restricted to the GitHub Pages and Firebase domains; localhost production login is intentionally not authorized. Use Firebase emulators for development and a separate test deployment for real authentication, rather than expanding production domains.

## Implemented in TEST source

Settings > Account & sync: passwordless email, Google popup, email/password registration, reset, guest mode, sign out, sync now, account export, auto sync and Wi-Fi-only preference. Local account snapshots use a distinct UID namespace; IndexedDB is an additional journal. Account data is not encrypted at rest by this implementation. Guest import is explicit and restricted to an empty initialized account. The client reconciles individual records via revision checks and deletion markers; concurrent conflicts stop synchronization and allow conflict copies to be exported. No conflict choice UI or server-side backup scheduling yet.

## Safety and limitations

The owner published the account-isolation Firestore rules in the Firebase console; live cross-account authorization is not yet verified. Existing browser-key HTTP website restrictions were confirmed by the owner. Unexpected API usage and GitHub security alert still require review before release, and weak API restrictions should be narrowed after testing. Do not include a service-account private key. The rules passed 21 emulator checks in the prior checkpoint; live service behavior is unverified. Offline account boot, isolation, conflict resolution, rollback, concurrent tabs, email link completion on different phones and cross-device synchronization must be validated end to end. Wi-Fi-only depends on browser support for network type and conservatively pauses if unknown.
Automatic cloud backup history, Google Drive integration, automatic email backup, connected device management, and recovery UI remain pending. No paid plan requested. The local data cache is not a substitute for independent backup.

## Update and recovery

Keep the stable 1.0.14 source and existing exports. Do not rename the repository path or app ID; branding can change safely without changing install identity. The bundled SDK must be included in the service-worker cache; a prior manual HTML update alone cannot provision the new bundled SDK, so the full online PWA update or a corresponding complete package is required.

## Test status

Prior v1.1.0 checkpoint: five record reconciliation checks, 21 rules emulator checks, mocked account isolation, guest offline reload and account UI checks passed. The new chart passed JavaScript syntax and chart-model assertions; browser checks at 360, 768 and 1280 pixel widths covered stacked colors, legend totals, bar selection, editing, filters, date navigation and empty states. Physical devices, full regression, signed-in offline use, live login and synchronization, and recovery remain unverified. Remain TEST.

## v1.1.1 changes

Category event modal now displays stacked bars by date (by month for Year and All dates), a legend with event titles/colors/totals, and individual event details when a bar is tapped. All existing range controls and data are retained. The app shell and offline cache version are updated together.
