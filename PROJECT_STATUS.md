# FieldTrack project checkpoint — 2026-12-03

## v14.4.9 free-data-first revision

- Removed the restricted Nova Scotia parcel-service/PID integration and its in-app control at the user's request. FieldTrack will not direct users toward paid parcel access as a required feature.
- Kept Crown Land overlay, user-drawn/saved boundaries, and optional user-supplied boundary-file import.
- Replaced obsolete parcel-service tests with regression checks ensuring the restricted integration and PID upsell do not return.


## Source of truth inspected

The latest supplied project package is `FieldTrack-v14.4.6-property-data-readiness.zip`.
Its root `index.html` is the v14.4.6 prototype. The separate `/mnt/data/ftcheck/index.html`
was an older v14.4.1 artifact and must not be used as the current source of truth.

## Scope

Included: GPS hunting map, user-drawn property boundaries, saved stands/waypoints,
current-device GPS tracking, and wind/weather. Explicitly excluded: group chat and
shared trail-camera photo uploads.

## Current verified prototype capabilities

- Map-first interface with compact horizontal top controls.
- 2D and 3D terrain modes, with a lower-angle low-zoom overview profile and
  graceful messaging when elevation tiles are unavailable.
- Crown Land overlay and legend; satellite road/place labels.
- User-drawn property boundaries and saved locations.
- Current-device GPS tracking, local route recovery/export, and speed units.
- Live weather and seven-day wind forecast UI.
- Property-owner lookup is deliberately **not connected**. Public parcel geometry
  access does not establish permission to publish personal owner information.

## Verification performed 2026-12-03

- v14.4.9: regression suite rerun after removing the restricted parcel integration; extracted inline application JavaScript passed `node --check`.

- Extracted the v14.4.6 package into this workspace.
- Added `run-tests.cjs` because legacy tests resolve `index.html` from both the
  project root and `tests/`; the package did not include the expected test mirror.
- `node --check` passed on the extracted inline application JavaScript.
- All 20 existing `.cjs` regression tests passed using the new runner.
- Tests are static/mocked checks, not an iPhone field test or proof of live deployment.

Run checks from this directory with:

```sh
node run-tests.cjs
```

## External blockers before a dependable first release

1. No authenticated GitHub remote or deployment credential is present in this
   workspace. The user must publish the package to the existing private repo and
   verify the hosted version label.
2. No licensed Nova Scotia owner-name data/API is connected. Do not display owner
   names or infer ownership until a provider grants access and permitted use.
3. Offline map downloads cannot be enabled against public OpenStreetMap tile
   servers without violating their usage policy. A provider and offline licence
   must be selected before implementing bulk tile storage.
4. Satellite imagery, terrain tiles, and weather API production terms/costs still
   need review. The no-monthly-subscription target is not yet cost-validated.
5. This remains a browser prototype; installable native packaging and any required
   backend/hosting architecture remain unbuilt.


## v14.5.0 live GPS follow update (2026-12-03)
- Changed the **My location** action from a one-time GPS sample to a live location-follow mode: it gets an initial fix, then starts `watchPosition` and updates the existing location marker and 3D overlay as fresh fixes arrive.
- Button becomes **Stop live location** while following; tapping it clears the location watch. Starting route recording stops the separate follow watch so two GPS watches do not compete.
- Live follow reports permission, signal, and timeout issues in the weather/status area. GPS follow does not record a route; route recording remains a separate explicit action.
- Automated verification: 22/22 regression tests passed; inline JavaScript syntax checked. Physical iPhone movement test still required after GitHub Pages deployment.
