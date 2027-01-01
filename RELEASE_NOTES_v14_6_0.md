# FieldTrack v14.6.0 — Home-first foundation

## Implemented
- Added a dedicated FieldTrack home/welcome screen shown before the map.
- Added a clear Open hunting map action; it dismisses the home screen and invalidates the map size for correct rendering.
- Added account and hunter group-chat entry points with honest service-state dialogs.
- Account UI explicitly does not collect passwords or pretend to authenticate users.
- Group chat is now included in the requested scope, but live messaging is explicitly marked inactive until a secure hosted authentication + realtime backend is configured.
- Bumped visible app version and service-worker shell cache to v14.6.0.
- Preserved the existing map, GPS, saved stands/waypoints, property-boundary, trail and wind/weather code.

## Verification
- `node run-tests.cjs` — **53/53 checks passed**.
- Added `tests/test_home_and_chat_entry_v14_6_0.cjs` for home screen, map entry, honest account/chat backend states, unique IDs and inline JS syntax.
- ZIP integrity checked after packaging.

## Not implemented / blockers
- No authenticated GitHub remote or credentials are connected in this workspace; deployment to GitHub Pages is not performed.
- Secure account registration/sign-in and real-time group messaging require a selected backend project, credentials/configuration, security rules and privacy decisions. The UI intentionally does not fake these functions.
- Trail coverage remains bounded by available provider data and current overlay query architecture. This release does not claim full provincial trail completeness or a measured loading-speed improvement.
- No live iPhone, Android, map-provider or weather API test was performed.
