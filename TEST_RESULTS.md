# v1.1.4 TEST — release candidate
- Origin: v1.1.3 isolated TEST (prior live validation). User confirmed Google sign-in and sync.
- Prior live tests using synthetic records in separate verified accounts: upload, pull, reverse sync, cross-account rule denial, offline/reconnect, manual and automatic backups, download/restore, guest-to-empty-account migration, cold offline authenticated startup after v1.1.3 fix.
- New production-compatible candidate: Firebase bundle rebuild and five synchronization logic assertions passed.
- Chromium tests passed: account/guest UI and cached offline reload; mock accounts A/B isolated and local guest data retained; chart at 360, 768 and 1280 pixels including legend, date selection, event editor, empty ranges.
- Actual local Chromium service-worker update from fetched production v1.0.14 to v1.1.4: existing event, template, setting, manifest ID and local key retained; isolated TEST key retained; offline restart and new event persisted.
- Not verified: actual production-host login/email links, non-Gmail email delivery, actual second physical phone, production service-worker deployment, full manual offline multi-asset update. Google Cloud settings unchanged. Do not label STABLE until release acceptance.
