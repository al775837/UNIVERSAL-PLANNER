# UNIVERSAL PLANNER v1.0.14 STABLE

## Approved stable release — v1.0.14
User approved v1.0.13 as stable. v1.0.14 is a version/label-only promotion so existing installations can receive the stable update. No design, storage, manifest identity, or functional changes. The original test build remains the recovery copy. Stable validation: 143 logic checks, 13 simulated service-worker checks, and actual Chrome preview with server stopped: offline cache active, reload, saved template selection, event creation and persistence after second reload. Physical device behavior is user-approved but was not independently tested.

## Mobile viewport repair — v1.0.13 TEST
- Keep the action and navigation bars inside the visible screen; only the calendar body scrolls.
- Recalculate viewport height at launch, after resize, orientation change, page resume and update restart. Use the smallest valid layout/visual viewport height at normal zoom.
- Preserve app identity, data, saved events, settings and all calendar styles.
- Regression checks: 143 application logic assertions and 13 simulated service-worker checks passed; Chrome update from 1.0.12 to 1.0.13 retained events; browser preview measured visible bottom bars at 400×780 and 360×640, tablet at 768×900, and desktop layout. Physical Samsung and iPhone restart behavior not independently verified. Before future releases, test an actual update and the footer/navigation geometry in portrait and short viewport sizes.

## Saved events — v1.0.12 TEST
- Tap a calendar date twice, choose Saved events, and browse Saved templates or Existing events. Search by name, category, notes, or existing date.
- New saved event creates a reusable template without adding a calendar entry. Choose any row to prefill a new event on the selected date; review it and use the top-right Save icon.
- Existing events are copied as single events by default; templates retain their repeat setting. The source remains unchanged. The New Event editor also opens Saved events.
- All templates and entries are local, included in backup/restore, and require no network. No example entries are added. The permanent PWA identity from v1.0.11 is preserved.
- Verification: 137 headless logic checks, 13 simulated service-worker checks, desktop Chrome preview for creating, searching, selecting and saving templates, date prefill, and existing event copying. Offline Chrome preview: with the server stopped, the planner reloaded, the template list opened, an event was added to a new date, and all three entries persisted after another reload. Physical mobile testing is pending.

## PWA identity repair
This TEST release assigns the permanent app identifier `/UNIVERSAL-PLANNER/` to separate it from other GitHub Pages applications on the same origin. Existing start URL, scope and data storage key are unchanged. Update with the existing app's update control or close all its windows and reopen the hosted page online. Install from a normal browser tab at the original hosted URL, then confirm the new shortcut and existing records. Export backups of each app before removing any obsolete shortcut. Do not clear site data or select any uninstall option that deletes site data. Installed app identity migration is device-dependent; an old shortcut may need to be removed separately after both apps are verified. Actual installed browser migration has not been tested.

## Changes in v1.0.10 — two-tap date selection
- Validation: 130 application logic assertions and 13 simulated service-worker tests passed. Desktop browser confirmed first tap selects, changing dates does not open a dialog, second tap opens the picker, task saving with correct date, event editor date, existing-event editing, Week header selection, and offline reopening with preview server stopped. Phone (400×740) and tablet (768×900) previews verified the picker. Physical touchscreen testing remains pending; TEST release.
- First tap on a calendar day selects it only (including when today is already highlighted on launch). Tap that same day again to open the compact Add activity picker. Tapping another date selects that date without opening a popup.
- Choose Event or any date-capable planner module (Tasks, Lists, Routines, Chores, Meals, Important dates, Bills, Notes, Vacation, Journal). Date is prefilled; events also use the selected time slot where applicable. Non-event items are saved to their own module as before.
- Existing event taps still edit the event directly; New Event and drag/drop remain unchanged. Month date labels and Week/Day headers also support Enter/Space.

## Changes in v1.0.9 — calendar styling and six-category swipe
- Validation: 121 application logic assertions and 13 simulated service-worker tests passed. Chrome desktop and 400×740 phone/768×900 tablet previews checked; actual mouse drag snapped to second category page with All pinned. Settings style switch, persistence, and cached reopening with server stopped verified. Physical touch/installation on Samsung and iPhone remain pending. TEST release.
- Settings → Calendar date cells: Semi-rounded (default, including legacy backups without a style preference) or Square. Date numbers align top-left in both styles. Existing events and settings are preserved.
- Category bar: All stays pinned while categories page in groups of six with native touch momentum and snap stops, hidden scrollbar, mouse dragging and keyboard arrow navigation. A short final page keeps its empty slots. Long names are truncated visually and remain accessible through their labels.
- Category swiping is independent of calendar period swiping.

## Changes in v1.0.8 — interactive summary categories
- Tests: 112 headless logic checks and 13 simulated service-worker checks passed. Desktop browser verified creation of a temporary event, opening a category, next period, All dates, opening the event editor and zero-count categories. Physical-device testing remains pending; v1.0.8 is TEST.
- In Calendar → Summary, select any row in Events by category (including zero-count rows). A compact detail dialog opens on the selected period, with chronological date groups and editable events. Change Day, Week, Month, Year or All dates independently of the calendar.
- Previous/next controls and a date picker navigate the selected period. All dates lists each saved event or repeating series once; select a finite period to see actual recurring occurrences, excluding skipped dates and after the series ends.
- Category details show the chosen category regardless of the calendar search/filter. Closing the dialog leaves the underlying summary unchanged. Existing data and settings are retained.

## Changes in v1.0.7 — compact dialogs and reusable templates
- Settings uses a compact two-column layout and icon-only Save in the title bar. Event, item, family and category editors use the same title-bar Save pattern. Scroll within a dialog when screen space is limited.
- Settings → Event / task templates: create, edit and delete your own reusable templates. New events and Tasks show Load template when templates exist. Select one, adjust the date/details, and save. No sample events or tasks are created automatically. Templates are included in local backups.
- Improved gear, notification and settings utility icons.
- Hosted on GitHub Pages at https://al775837.github.io/UNIVERSAL-PLANNER/; existing data is preserved at this origin.


## Changes in v1.0.6 — Apple PWA install support
- Apple home screen icon, standalone metadata, safe-area layout, Safari-specific installation instructions, and installed-app detection. Existing Android install and local storage keys retained.
- Apple touch icon is included in the offline cache. Real iPhone installation and public URL reachability remain unverified.


## Changes in v1.0.5 — clean calendar
- Fresh installations start with no sample events. Existing records marked as samples are removed on startup and when restoring older backups; all other entries, categories, settings and modules are preserved.
- Existing default categories and the Me profile remain useful defaults.
- Mobile installation and real device update checks remain pending.

Independent personal and family planner. No RO integration.

## Changes in v1.0.4 — install and update release
- Hosted installation URL: https://universal-planner.geralbp81.chatgpt.site (personal, owner-only Site). Open online and use Settings > Install app or the browser's Install/Add to Home Screen menu. First opening must complete offline caching; Settings displays Offline cache active.
- Settings > Check for updates reads version.json directly from the release server. A newer release is downloaded by the service worker, and you confirm before activating it. Updates keep the same origin and local data key.
- Settings > Manual update accepts a newer trusted .planner-update.json release package even without internet once the service worker is active. The package has a version, app identifier, protocol, HTML and SHA-256 integrity hash; it is not a digital signature. Only use files obtained from a trusted release. Same-version, older, damaged or incompatible files are rejected. Manual packages update the self-contained application shell, not the browser or SW protocol. A future protocol change requires an online full PWA deployment.
- Both update paths save the current planner and a local pre-update backup before activation. Export a separate backup before any update. Standalone HTML runs locally: export backup, open newer HTML, restore backup. Browsers isolate storage by origin/file path, so transfer old standalone records using Settings > Export backup then Restore backup in the hosted version.
- Online release checks require connectivity. The core planner (events, categories, tasks, summaries, editing and saving) is local; no family sync, cloud database, or background reminders.
- Verified in a real desktop Chrome preview: Offline cache active, current-version check, reopening after stopping the preview server, creating an event with the server stopped, and persistence after another reload. 85 app logic and 12 simulated service-worker checks passed. Physical Samsung/iOS installation and real newer-version update activation are still pending. Keep TEST status.
 
## Changes in v1.0.3
- Settings > Manage Categories > New category. Enter a unique name, choose a color and icon, and save. New categories appear immediately in the event editor, calendar filters and Summary.
- Manage existing categories: tap to rename/recolor/change icon, tap the eye to show/hide its filter, and use up/down arrows to reorder. A hidden filter does not hide or delete its events; they remain accessible through All and the event editor.
- Deleting a category requires a destination category for its saved event records (including recurring series). Individual event data, overrides, dates and notes are preserved. The last category cannot be deleted. Undo/redo supports category changes within the current session.
- Custom categories are included in backup/restore. Legacy backups migrate to the original six categories; the original storage key remains unchanged.
- Category names are limited to 40 characters and the app supports up to 100 categories. All is reserved.

## Changes in v1.0.2
- Added Summary to the calendar views. Choose Day, Week, Month or Year in the Summary, then navigate using arrows or swipes. Displays event count, total timed duration, all-day events, active days, category totals, due/completed/pending tasks, overdue and undated tasks, and chronological scheduled plans. Select a plan to edit. Calendar filters apply to event totals; task totals are independent. Overlapping durations are added individually.
- Mobile side panel now closes with a tap anywhere outside it, the visible X button, the hamburger (when accessible), or Escape. The backdrop consumes the dismissal tap so it cannot accidentally open or edit calendar items, select dates, or activate controls. Desktop retains its persistent collapsible sidebar.
- Original offline data key retained. Summary date-range preference is additive.

## Changes in v1.0.1
- Event editor: category default or custom color, native color picker, editable six-digit hex value, reusable saved swatches, and live event preview. Custom accent color and matching light fill are preserved on copy, move, recurring changes, backup and restore. Old events keep their category colors.
- Mobile calendar canvas: swipe left/right for next/previous date range. Swipe across the Day/Week/Month/Agenda/Year selector to switch view types. Settings > Horizontal calendar swipe also lets the main calendar itself switch view types. A quick swipe over an event navigates; hold for about 220 ms to lift and drag the event.
- Animated calendar slide transitions, larger floating card with shadow and destination readout, source fade, edge autoscroll, target highlight and drop jump, followed by Copy/Move/Cancel. Confirmed events receive a short landing effect. Reduced-motion users receive immediate state changes.
- Original storage key and category data remain unchanged. New color/swipe settings are additive. Export a backup before replacing standalone files or deploying an update.

## What's included
- Portrait-first mobile month and week views; wide desktop layout with collapsible sidebar.
- Day, week, month, agenda, year, category filtering, current date, date navigation and search.
- Compact, near-square color-coded appointments. Click/tap an event to edit; press and drag to reschedule. On mobile, hold the card briefly, then drag. Scroll by touching blank areas. Drag the bottom edge of an hourly event to resize its duration.
- Default **Copy or Move** confirmation; Cancel changes nothing. Settings allow always copy or always move (conflicts and recurrence still prompt). Overlap warning on drop. Undo/redo in current session.
- Daily, weekly, monthly recurrence and occurrence/future/series changes. One-day events only; events must end by midnight.
- Family names and event assignment. Basic independent editable lists for tasks, shopping lists, routines, chores, meals, important dates, bills, notes, vacation, and journal. Lists support completion and up/down ordering, not full specialized workflows.
- Local browser storage, backup export/import, light/dark, week-start, row density, snap interval.
- In-app reminders while the app is open; no guaranteed background notifications.
- No external dependencies, no cloud account or server database.

## Standalone (offline)
Open the delivered Standalone.html in a mainstream browser. It contains all styling and JavaScript. This runs without network access by design. Browser restrictions may prevent local-storage persistence in some file viewers, especially on mobile. Use a real browser, not a ZIP/HTML preview. Export backups regularly; file-origin storage may change when the file is renamed or moved.
The standalone version is not an installable PWA and cannot automatically download updates.

## Installable PWA
Extract the PWA ZIP to a folder, preserving its contents. Serve the entire folder on one origin. The manifest, icons and service worker must remain at their original paths. First open the site online or on localhost and allow the service worker to install. Then test by disconnecting the network, closing/reopening and editing an event. Offline behavior requires this first successful cache installation. For an online host, use static HTTPS hosting (GitHub Pages, Cloudflare Pages, Netlify, or equivalent), set the root to the PWA folder, and avoid changing the origin or installation path between releases.

### Local server on macOS / Linux / Windows
From Terminal, Command Prompt or PowerShell in the extracted folder (Python 3 required):
```sh
python3 -m http.server 8000
```
On Windows use `py -m http.server 8000` if needed. Open http://localhost:8000/index.html. Stop the server with Ctrl+C. Localhost is a secure-context exception for service workers; an ordinary LAN HTTP IP address is not. Install via Chrome/Edge browser menu when offered.

### Android (Samsung Galaxy / Chrome / Samsung Internet)
For reliable installation, use the PWA hosted over HTTPS, open it in the browser and use Install app/Add page to Home screen. Install options vary by browser and OS version. Keep the same URL. A home-screen shortcut is not necessarily a standalone WebAPK. Actual Samsung/Android installation has yet to be verified. Standalone HTML may work via a browser's local file handling, but Android file previews can block scripts or storage.

### iPhone / iPad
Open the published HTTPS PWA directly in Safari (not the ChatGPT preview), tap Share, then Add to Home Screen. Enable Open as Web App if available and tap Add. Launch from the new Home Screen icon while online, wait for Settings to show Offline cache active, then try airplane mode. Safari and an installed app may use different storage; export a backup before transferring. iOS can evict site data; export backups. Background alerts are not guaranteed. Standalone local HTML may be restricted by the Files preview.

### Desktop
Windows/Linux: Chrome or Edge can install supported PWAs from their menus. macOS: Chrome/Edge; Safari's Add to Dock on supported macOS versions. In standalone mode simply open the HTML. Tablet uses the responsive layout. Mobile is optimized for portrait; wide screens retain landscape layout.

## Data, backup and recovery
Settings > Export backup downloads a JSON copy of local data. Restore backup validates the file and asks for confirmation before replacing data. Keep separate backups before changing browsers, clearing site data, or updating. Storage is per browser/origin; standalone and PWA do not share data automatically. No encryption/PIN, remote sync or multi-device sharing in this test version. Do not store highly sensitive personal records until privacy controls are implemented.
Sample events are no longer generated. Existing records explicitly marked as samples are removed automatically; all unmarked records remain.

## Updates
Keep the prior HTML/ZIP as a recovery copy. Export your data. For PWA, deploy updated files on the same URL, check for updates in Settings, then close all app tabs and reopen after installation. Each release must update version.json, the HTML version marker, APP_VERSION and the service-worker VERSION together; publish the corresponding update package. The hosted version feed is configured. For standalone, replace the file only after exporting and verifying your backup; restore if needed.

## Testing status
Version: 1.0.4 TEST — install/update release preserving approved v1.0.3. JavaScript syntax checked; 85 headless calendar/data assertions pass (including all 56 previous assertions, category creation/editing/reassignment/deletion, visibility and ordering, custom colors, legacy and custom backup compatibility, and escaped names). These are logic tests with browser stubs, not visual or interactive testing. Desktop Chrome preview was available for v1.0.4; the offline reload, event creation and persistence tests passed with the preview server stopped. Mobile installation, touchscreen gestures and real newer-version activation remain unverified. No STABLE claim. The PWA service worker and standalone offline design are present but must be tested on the target device. Run `node test-calendar.cjs` from the source directory to repeat logic checks.

## Next development
Confirm mobile portrait and desktop landscape layouts, live drag/drop and resize, backup/restore and offline tests. Add advanced family sharing and profile privacy, reminders in background, richer list/routine/meal/habit workflows, attachments, language localization (English only in this version), module settings, and further validation of the online update feed.
