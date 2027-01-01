# FieldTrack v15.0.1 — account, group chat and cloud-sync corrections

## Corrected in this build
- Added the missing registered-hunter lookup and add-to-group controls. Only a group owner/admin can add another registered account; the app relies on the existing RLS policy and reports permission errors instead of bypassing them.
- Corrected group-message reads/writes/rendering to use the database's `group_messages.message` column, matching the SQL foundation and deployment guide.
- Added account-scoped cloud restore/sync for saved stands, waypoints, the user-drawn boundary and the current GPS track using the existing tables and user_id RLS. Local browser copies remain available. Cloud sync merges remote saved locations into the local list; it does not delete remote rows when a local item is deleted.
- Improved sign-in/session restore to trigger cloud data restoration.
- Bumped the visible app and service-worker cache version to v15.0.1.

## Validation
- `node run-tests.cjs`: 53/53 source-level regression checks passed.
- Inline JavaScript is parsed by the regression suite; `sw.js` also passes `node --check`.
- ZIP integrity checked after packaging.

## Not yet verified / still outstanding
- Live Supabase authentication, RLS behavior, cloud round-trip and Realtime chat with two separate accounts have not been exercised from this build environment. The deployed app must be tested with two accounts.
- Group adding is by exact registered display name, not an email invitation or push notification. Email/push delivery requires a provider and secure server-side function.
- Harvest records/photos are still local and exportable; cloud harvest sync/storage is not included.
- Canada-wide province/territory selection and official season/bag-limit datasets are not included. Each jurisdiction needs current official regulations and annual updates; no fabricated dates or limits are shown.
- Additional trail datasets, satellite/map licensing, downloadable offline basemaps and property ownership data remain dependent on provider coverage, permissions, costs and terms. No claim of complete trail coverage or free offline satellite maps is made.
- The package is not deployed. GitHub commit and iPhone/two-account acceptance tests remain user-operated.


## v15.0.2 additions
- Added persistent Home button on the map to return to the Home screen.
- Added multi-point yardage measurement under Tools, with cumulative total, point markers, undo, finish, and clear controls.
