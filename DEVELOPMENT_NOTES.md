# FieldTrack — build notes

**Build checked:** 2026-12-01  
**Current artifact in this workspace:** `index.html` / v14.4.1 close-zoom candidate (not yet verified on the live GitHub Pages site; hosted checkpoint must be confirmed separately)

## Scope kept

- GPS hunting map
- User-drawn property boundaries
- Saved stands and waypoints
- Hunter location tracking
- Wind and weather

Out of scope: group chat and shared trail-camera photo uploads.

## Concrete changes in v2

1. Reworked the layout so the map is the main desktop pane, with controls beside it; on narrow/mobile screens the map is first and the controls follow below.
2. Added on-device GPS route recording with start/stop, current-location marker, an accuracy circle, a breadcrumb line, and local persistence (up to 3,000 points).
3. Added GPS track export in GeoJSON. The export now includes saved pins, the drawn property boundary, and the recorded track.
4. Expanded GeoJSON import to recognize points, user-drawn property-boundary polygons, and line tracks. Imported general polygons and tracks display on the map for the current session; imported pins and the recognized property boundary are saved locally.
5. Updated the OpenStreetMap tile URL to the exact standard endpoint and added linked map/weather attribution. Switched the topographic layer to the OpenMaps.fr OpenTopoMap-R endpoint with its requested attribution.

## Checks run

- `node --check app-inline.js` — passed (JavaScript syntax).
- Static HTML check — passed (38 unique IDs; map, GPS, import and export controls present; no duplicate IDs).
- Node smoke test — passed for app startup, simulated GPS watch start/record/stop, local track persistence, and GeoJSON import of a point, property-boundary polygon and line track.

These are local/static and mocked-browser checks. They do **not** prove live GPS on an iPhone, live map tile delivery, live weather API access, or production deployment.

## Current technical limits / blockers

- This is still a single-file web prototype, not an App Store / Google Play application.
- The GPS breadcrumb records the current device only. Real-time sharing of multiple hunters requires HTTPS hosting, accounts/permissions, and a real-time backend; none is connected in the current workspace.
- A private GitHub repository has since been created by the user, but this workspace has no authenticated GitHub connection or configured remote. The project has not been pushed or deployed; no hosting or production backend is connected.
- Nova Scotia parcel/ownership data is not a free default layer: GeoNOVA lists the property-parcel vector file as fee-based/restricted, and Property Online requires a subscription. The app must not present user-drawn lines as legal boundaries or infer private/Crown ownership.
- Map and weather providers need a production cost/terms review. OpenStreetMap's public tile server is best-effort and restricts bulk/offline tile downloads. Open-Meteo's free API is for non-commercial use with request limits and attribution. The exact satellite imagery endpoint also needs production terms/cost confirmation.

## Next implementation gate

The GitHub repository now exists, but the current project package still needs to be uploaded and verified there. An installable HTTPS test build then needs a hosting destination. Live multi-hunter location sharing additionally needs authentication, explicit consent, and a real-time backend. Until those are connected, this remains a self-contained browser prototype.

## v3 update — 2026-11-16

- Added local map-view persistence: FieldTrack restores the last map center and zoom on reload and saves subsequent map movements on this device. Invalid/corrupt saved views fall back to the Shelburne–Barrington default; zoom is clamped to Leaflet's supported 3–19 range.
- Updated the prototype badge to v3 and explained the local map-view behavior in the UI.
- Verification: inline JavaScript extracted and passed `node --check`; static HTML check passed with 38 unique IDs and assertions for the map-view restore/save behavior. This does not substitute for a live browser/device test.


## v5 update — 2026-11-17

- Reworked GPS recording around a versioned, recoverable local session checkpoint while retaining the v4 `fieldtrack-track` key for backward compatibility.
- On reload, restores the saved route, reports interrupted sessions, and lets the hunter resume onto the existing route rather than losing prior points. The browser cannot silently resume a GPS watch after reload; the hunter must tap Start again and grant/retain location permission.
- Added current/best GPS accuracy, recorded distance and point-count metrics. The accuracy circle reflects the reported horizontal accuracy.
- Added validation for coordinate ranges, stale/future timestamps, weak fixes (>60 m), duplicate/non-advancing timestamps and implausible jumps (>12 m/s). Temporary position-unavailable/timeouts no longer discard the route or automatically stop the watch; permission denial does stop it.
- Checkpoints are written on accepted points and when the page is hidden/unloaded. Tracks remain device-local; background tracking is not guaranteed by mobile browsers.
- Verification: JavaScript syntax and static structure checks; dedicated GPS logic tests cover accuracy filtering, valid-point acceptance, jump rejection, persistence/reload recovery and distance calculation. Simulated tests only; live iPhone GPS/background behavior still requires device testing over HTTPS.

### v5 verification details

- `node --check /tmp/fieldtrack-v5-inline.js` — passed.
- `node /mnt/data/fieldtrack/test_gps_v5.cjs` — passed: 44 unique IDs and required GPS controls; valid-fix recording; rejection of >60 m accuracy; rejection of implausible >12 m/s jump; distance calculation; page-hide interrupted checkpoint; reload restoration; resumed append; and clean manual stop.
- The test uses mocked Geolocation, map and browser storage. It does not establish actual GPS accuracy, browser process-kill behavior, or continued tracking while an iPhone is locked/backgrounded.


## v6 update — 2026-11-18

- Fixed a lifecycle bug in v5: a second `pagehide` handler called a normal stop after the interrupted-session checkpoint and could overwrite the interruption flag. v6 has one idempotent lifecycle suspension handler for `pagehide` and `beforeunload`; backgrounding via `visibilitychange` uses the same suspension path. It clears the active geolocation watch, saves the route as interrupted, and requires a deliberate user tap to restart.
- Added crash recovery for sessions whose last persisted state was still `active`: on next load, FieldTrack converts that stale active state into an interrupted session and offers recovery.
- Added continuous-route segmentation. Resuming after interruption/backgrounding, restarting after a manual stop, or receiving a fix after a gap longer than five minutes starts a new segment. The map and GeoJSON export keep each continuous segment separate, and distance totals do not include unknown travel across gaps. This avoids a misleading straight line through unrecorded terrain.
- The current GPS accuracy display now reflects the latest reported fix even when that fix is too weak to record; the best accepted accuracy remains part of the recording status.
- Preserved v4/v5 local track compatibility, the 3,000-point cap, existing accuracy/staleness/jump filters, and device-local checkpoints.

### v6 verification details

- `node --check /tmp/fieldtrack-v6-inline.js` — passed (complete inline JavaScript syntax).
- `node --check /mnt/data/fieldtrack/test_gps_v6.cjs` — passed.
- `node /mnt/data/fieldtrack/test_gps_v6.cjs` — passed: unique HTML IDs; single pagehide owner; current weak-accuracy display; accurate/weak/stale/jump handling; active-session persistence; idempotent pagehide/beforeunload suspension; watch cleanup; interrupted reload recovery; route segmentation; distance excluding route gaps; manual stop/restart; background/foreground handling; unclean-process-exit recovery; and actual segmented GeoJSON serialization.
- These are mocked-browser tests. They do not establish real iPhone GPS performance, background recording, browser process-kill behavior, or deployed HTTPS operation.

## Historical delivery note — v6 (2026-11-18)

At the v6 checkpoint, no GitHub repository had yet been created. The user has since created the private `hunter2026CA/FieldTrack` repository, but the current workspace still has no authenticated connection or remote configured. Hosting and backend setup remain separate later steps.


## v7 update — 2026-11-19

- Added a live GPS fix-quality readout based on the device-reported horizontal accuracy: Excellent (≤10 m), Good (≤20 m), Fair (≤60 m), and Poor (>60 m). This is an accuracy classification, not a measurement of satellite radio signal strength.
- Added a last-fix time display. Older saved fixes show a date and time rather than a time-only value.
- A valid but weak fix now moves the current-location marker and expands the uncertainty circle, while remaining excluded from the recorded breadcrumb route. This makes it easier to distinguish a poor current fix from the last accepted route point.
- Last known coordinates, reported accuracy and timestamp are checkpointed separately from route points. After reopening, the map can show that position with the explicit label “Last known GPS fix — not live”; it does not claim that the phone is currently there.
- The last accepted route accuracy/time are restored on reload for older sessions that do not have the separate last-fix checkpoint. Implausible jump fixes are not promoted to the last-known position.
- Permission denial, unavailable location and stale fixes have distinct visible fix-quality states.
- Preserved v6 route segmentation, recovery behavior, GeoJSON segment export, local-only storage and the 3,000-point cap.

### v7 verification details

- Extracted the complete inline JavaScript and passed `node --check`.
- `node --check test_gps_v7.cjs` — passed.
- `node test_gps_v7.cjs` — passed: 48 unique HTML IDs; accuracy-quality classification; weak-fix marker and uncertainty-circle updates without route recording; independent last-fix persistence; non-live marker restoration; restored accuracy/time; stale and jump filtering; permission-denial state; interrupted recovery; route segmentation and distance; background suspension; and segmented GeoJSON serialization.
- Re-ran the v5 and v6 GPS regression suites; both passed.
- All GPS tests use a mocked browser, storage, map and Geolocation API. They do not prove real iPhone location accuracy, lock-screen/background tracking, or process-kill behavior. The v7 prototype remains a single-file browser app; it has not been deployed over HTTPS or tested on a physical phone.

## v8 update — 2026-11-20

- Improved property-boundary drawing with a visible first-point marker, an undo-last-point action, and a cancel-drawing action.
- The Finish button stays disabled until at least three points exist. Undoing below three points disables Finish again.
- Cancelling or switching to pin/measure mode discards only the unfinished outline and leaves the previously saved boundary untouched. Clearing a saved boundary remains a separate, confirmed action.
- Added `test_boundary_controls.cjs` to verify unique HTML IDs, full inline JavaScript syntax, control wiring, the three-point threshold, preview updates, undo behavior, cancel behavior, and preservation of an existing saved boundary.
- Updated the README and transfer instructions to identify v8 as the current entry point and to distinguish the historical v6/v7 GPS tests from the current v8 boundary test.

### v8 verification details

- `node test_boundary_controls.cjs` — passed.
- `node test_gps_v7.cjs` — passed against the archived v7 snapshot.
- `node test_gps_v6.cjs` — passed against the archived v6 snapshot.
- `node --check test_boundary_controls.cjs` — passed.
- These checks use mocked browser/map behavior and static JavaScript compilation. They do not establish live iPhone GPS, background tracking, map-provider uptime, or deployed HTTPS behavior.

## Current delivery blocker

The user reports that the private GitHub repository `hunter2026CA/FieldTrack` has been created. The current project workspace still has no authenticated GitHub connection or configured remote, so this run did not upload or deploy anything and cannot verify the private repository contents. The smallest next action is to finish uploading the project files through GitHub's web interface (or connect an authorized GitHub integration). HTTPS hosting and a production backend are still not configured. Real multi-hunter location sharing remains blocked until authentication, consent controls, and a real-time backend are implemented and tested. No group chat or shared trail-camera upload feature is included.

## v9 update — 2026-11-21

- Added a **Zoom to saved boundary** map control so a hunter can bring the complete drawn property outline into view after panning elsewhere or reopening the app.
- The control is disabled until a valid saved boundary exists. Boundary coordinates are checked for array shape, finite values, and latitude/longitude ranges before the app enables the action or draws the saved polygon.
- The fit uses Leaflet bounds with 36-pixel padding and a maximum zoom of 17, keeping the full outline visible rather than zooming excessively into a small property.
- Added `test_gps_v9.cjs`, which runs the GPS recovery/quality regression harness against the archived v9 snapshot. This closes a verification gap in the previous package.
- Preserved v8 as a historical HTML snapshot and saved the current app as `FieldTrack_Interactive_Prototype_v9.html`.

### v9 verification details

- `node --check test_boundary_controls.cjs` — passed.
- `node --check test_gps_v9.cjs` — passed.
- `node test_boundary_controls.cjs` — passed: unique IDs, full inline JavaScript syntax, three-point completion rule, preview, undo/cancel, preservation of the previous saved outline, coordinate validation, fit-control enable/disable, and fit-bounds arguments.
- `node test_gps_v9.cjs` — passed against current `index.html`: GPS quality, weak-fix display, separate last-fix persistence, non-live restored marker, route recording/recovery/segmentation, stale/jump filtering, permission status, lifecycle suspension, and segmented GeoJSON.
- `node test_gps_v7.cjs` and `node test_gps_v6.cjs` — passed as historical regression checks.
- These are automated tests with mocked browser/map/GPS APIs. A physical iPhone test over HTTPS is still required for real GPS, map interaction, and background behavior.

## Current delivery blocker after v9

The private GitHub repository is user-created, but this workspace still has no authenticated GitHub connection or configured remote. The v9 package is prepared locally; it has not been uploaded, pushed, or deployed. The smallest unblock is to upload the extracted v9 package contents to the existing private repository, or authorize a GitHub integration. Hosting, backend services, production map/weather terms, and ongoing costs remain unvalidated. No group chat or shared trail-camera photo uploads are in scope.


## v10 update — 2026-11-22

- Added an optional **Location name** field when dropping a saved pin, so hunters can name specific stands and waypoints (for example, “North ridge stand”) instead of relying only on generic categories.
- Saved-location cards and map popups now show the custom name and its type. Search matches names as well as types, notes, and coordinates.
- Added an **Edit details** action to update a saved location's name and field note. Cancelling either prompt leaves the saved record unchanged.
- Added a shared pin normalizer for saved and imported points. It rejects coordinates outside latitude/longitude ranges and bounds names to 48 characters and notes to 280 characters. Existing saved pins without names remain compatible and display their type as the title.
- GeoJSON export/import now preserves custom location names. The map remains the first panel in the narrow-screen/mobile layout.
- Added `test_saved_locations.cjs` for name normalization, coordinate rejection, name search, type filtering, HTML escaping, edit/cancel behavior, export/import wiring, unique IDs, inline JavaScript syntax, and mobile map-first layout.

### v10 verification details

- `node --check test_boundary_controls.cjs`, `node --check test_gps_v9.cjs`, `node --check test_gps_v10.cjs`, and `node --check test_saved_locations.cjs` — passed.
- `node test_saved_locations.cjs` — passed.
- `node test_boundary_controls.cjs` — passed.
- `node test_gps_v10.cjs` — passed against the current `index.html`.
- `node test_gps_v9.cjs` — passed against the archived v9 snapshot.
- `node test_gps_v7.cjs` and `node test_gps_v6.cjs` — passed against historical snapshots.
- All browser, map, and GPS tests remain simulated/mocked; no live iPhone or deployed HTTPS test was possible in this workspace.

## Current delivery blocker after v10

The v10 code and tests are prepared in this workspace, but no authenticated GitHub connector or configured Git remote is available here. The private repository has not been updated by this run and no deployment exists. The next smallest action remains uploading the contents of the v10 package to the user's existing private repository. After that, a hosted HTTPS test is required before real-device GPS validation. Map/weather provider terms and operating costs, plus a backend for live multi-hunter location sharing, remain unvalidated. Group chat and shared trail-camera photo uploads remain excluded.

## v11 — weather/wind verification coverage (2026-11-22)

- Added `test_weather_v11.cjs` to verify the current app exposes wind speed, direction, gusts, and manual refresh; requests Open-Meteo wind values in km/h; renders direction as a compass bearing; and explains that the bearing indicates the direction the wind comes FROM.
- Added the weather test to the README's automated-check instructions.
- This is test/documentation coverage, not a change to the live weather provider or a measurement-accuracy guarantee. Real-world weather freshness and local wind variation still require field validation.


## v12 update — fixed north and wind-direction compass (2026-11-23)

- Replaced the phone-heading compass display with a fixed north-up compass labelled N, E, S, and W. North is a stable reference at the top; the display does not rotate with the phone.
- Added a green north arrow and a red wind arrow. The red arrow rotates to the meteorological wind bearing (the direction the wind comes FROM).
- Added explicit wind FROM and wind TOWARD readouts. The TOWARD bearing is calculated by adding 180 degrees and normalizing to 0–359.
- Added 16-point compass labels for the wind readouts so bearings such as 195° display as SSW and the opposite 015° as NNE. Existing eight-point labels used for yardage measurements are unchanged.
- If weather cannot load or the direction is missing, the wind arrow is hidden and both direction readouts show Unavailable; the fixed north arrow remains visible.
- Added `test_compass_wind_v12.cjs` for UI structure, unique IDs, helper math, arrow rotation, accessible labels, missing-data behavior, and inline JavaScript syntax.

### v12 verification details

- `node --check test_compass_wind_v12.cjs` — passed.
- `node test_compass_wind_v12.cjs` — passed.
- Full regression run passed: `test_saved_locations.cjs`, `test_weather_v11.cjs`, `test_compass_wind_v12.cjs`, `test_boundary_controls.cjs`, `test_gps_v10.cjs`, `test_gps_v9.cjs`, `test_gps_v7.cjs`, and `test_gps_v6.cjs`. All eight test scripts also passed `node --check`.
- These are mocked/static checks, not a physical iPhone compass, GPS, or live weather validation.
- No authenticated GitHub connection or configured remote is available in this workspace. The v12 package is prepared locally but has not been pushed or deployed. The user must upload the extracted package contents to the existing private repository and verify the hosted page before testing on iPhone.


## v13.1 update — 2026-11-24

- Kept the map as the default full-screen view and the five fixed bottom tabs: Map, Stands, Tracking, Weather, and Land.
- Added a manual **Map backup & restore** card to the Land tab. It exports/imports pins, user-drawn property boundaries, and recorded GPS tracks as GeoJSON; this is a device-file backup, not live multi-hunter sharing.
- Removed stale group-specific export/import handlers left behind when the earlier v13 UI removed its shared-map card. Those handlers referenced missing DOM elements and could stop the remainder of the page script during startup. The new backup controls replace that broken path without adding group chat or shared trail-camera uploads.
- Synchronized `aria-pressed` state between the Crown Land toggle in the Land panel and the quick toggle over the map, and added explicit Government of Nova Scotia attribution to the map layer.
- Updated the saved-location regression test to recognize the new full-viewport map layout. Added checks that all literal `$()` lookups point to existing HTML IDs.
- Source check: the official Nova Scotia Open Data entry describes the Crown Land Map dataset and links directly to the `PLANCrownLandsWM84V1/MapServer` service. The app uses that published service; the overlay remains a reference only, not proof of access or permission.

### v13.1 verification

- `node --check` passed for all nine `test_*.cjs` scripts.
- All nine test scripts passed: `test_mapfirst_crown_v13.cjs`, `test_saved_locations.cjs`, `test_weather_v11.cjs`, `test_compass_wind_v12.cjs`, `test_boundary_controls.cjs`, `test_gps_v10.cjs`, `test_gps_v9.cjs`, `test_gps_v7.cjs`, and `test_gps_v6.cjs`.
- ZIP integrity check passed after packaging.
- These checks are static/mocked. A live browser run, live Crown Land image requests, iPhone GPS, HTTPS deployment, and Pages deployment were not available from this workspace and remain to be tested after the user uploads/commits the package.

### Current delivery blocker after v13.1

The private GitHub repository is user-controlled and no authenticated GitHub connector or remote is configured in this workspace. The v13.1 package is prepared in the persistent project Library, but this run did not upload, commit, or deploy it to GitHub. The next user action is to upload the extracted v13.1 package contents to the existing `hunter2026CA/FieldTrack` repository and commit them.

## v13.3 update — GPS speedometer (2026-11-24)

- Added a prominent live GPS speed readout to the Tracking tab, with a km/h or mph selector.
- Added session maximum speed and average speed (recorded route distance divided by recorded segment time). The maximum is included in the local track-session checkpoint.
- Uses the browser's GPS speed when available; otherwise derives speed from consecutive valid GPS fixes. Unit preference is stored locally.
- Increased the movement-jump filter ceiling from 12 m/s to 80 m/s so normal ATV and boat travel speeds are supported without being discarded. Extreme calculated jumps remain rejected.
- Regression: `test_speedometer_v13_3.cjs` and the existing GPS, navigation, saved-location, weather, compass, and boundary tests pass. Inline application JavaScript syntax check passes.
- Automated tests are static/mocked; actual iPhone GPS accuracy, update cadence, and background behavior still require testing on the HTTPS-hosted app.


## v14.2 Crown Land colour correction — 2026-11-26

- User-confirmed result from v14.1: the official Crown Land layer is now visible, but its fill remains light green. This confirms the base map service is returning parcels; the remaining issue is the renderer colour.
- Restored a per-request dynamic layer renderer targeting official MapServer layer 0, with a blue polygon fill (RGBA 39,137,215,92) and dark blue outline (RGBA 19,85,151,235). The style is applied through the documented `dynamicLayers` option and the service's `mapLayerId: 0` source.
- Changed the export image format to PNG32 and the Esri Leaflet response mode to JSON. This preserves alpha transparency and allows service response errors to be surfaced.
- Added a `requesterror` handler; the prior `tileerror` handler was not the documented MapService error event for this dynamic image layer.
- Matched the map legend to the blue fill and retained the previous v14.1 HTML as `FieldTrack_Interactive_Prototype_v14.1.html`.
- Fixed a wind-forecast data edge case discovered by the regression test: JavaScript treats `Number(null)` as zero, so absent hourly speed/gust/direction values could be displayed as `0.0 km/h` or `000° N`. The forecast now explicitly rejects `null`, `undefined`, and empty values and displays an em dash.

### v14.2 verification

- Extracted inline application JavaScript passed `node --check` (49,047 characters). All 15 test scripts passed `node --check` and execution, including the Crown Land style/legend checks, all GPS and saved-location regressions, speedometer units, map-first navigation, boundary tools, weather/compass, area measurement, and 24-hour wind forecast missing-value handling.
- The Geocortex catalogue for the official Nova Scotia service reports `Supports Dynamic Layers: True` and server version 11.5. Esri Leaflet documents the `dynamicLayers` option and `setDynamicLayers` method as the supported way to override service symbology.
- This is not yet a live server/device verification. The user must upload and commit the package, then confirm the hosted overlay colour. The workspace still has no authenticated GitHub connection or configured remote.


## v14.3.1 verification hardening and map-view spike — 2026-11-27

- Added `test_wind_forecast_race_v14_3.cjs`. It deliberately resolves two forecast requests out of order and verifies that the latest selected map point remains displayed; it also verifies that a late failure from an older request cannot replace a newer successful forecast.
- Added `MAP_VIEWS_TECHNICAL_SPIKE.md` after inspecting the current map implementation. The current app is Leaflet-based 2D raster mapping with point elevation lookup, not a 3D terrain map. The note evaluates MapLibre GL JS `raster-dem`/`setTerrain` as the first 3D proof-of-concept candidate and records provider/attribution/cost and Crown Land overlay migration checks.
- 4D remains undefined. A time dimension is documented only as a possible GIS interpretation, not an agreed feature definition. No 3D/4D engine or UI was added in this run.
- Validation: see the run summary for the full regression suite and extracted application JavaScript syntax check. These remain static/mock checks, not live iPhone, map-provider, or deployed-site verification.
- GitHub upload/commit/deployment was not performed because this workspace has no authenticated GitHub connection or configured remote.


## v14.3.1 in-app 3D terrain preview — 2026-11-28

- Added MapLibre GL JS as an alternate map renderer in the main app, with 2D Leaflet still the default. The new toolbar/panel controls switch between 2D and 3D satellite terrain.
- Configured Esri World Imagery as the 3D raster basemap and AWS Open Data Mapzen/Tilezen Terrarium as the raster-DEM terrain source. Added true `setTerrain()` relief, pitch/rotation navigation, hillshade, and user-selectable relief exaggeration.
- Added MapLibre GeoJSON layers that mirror saved pins, saved property boundary, segmented GPS route, current GPS marker, in-progress boundary/area drawing, distance/area measurements, imported GeoJSON and user-loaded ownership features. 3D map clicks are sent through the existing Leaflet click handler to keep one local data model.
- Added a MapServer export-image raster source for the blue Crown Land renderer in 3D, plus explicit error reporting. This endpoint has not been tested live; Crown Land parity is not yet verified.
- Added WebGL/library checks and fallback to 2D if the 3D engine or DEM fails. Camera center/zoom are preserved when returning to 2D.
- Researched terrain resolution: AWS/Tilezen Canada data is a broad-scale DEM with nominal ~30 m source resolution around zoom 12; high zoom can be oversampled. Nova Scotia's Elevation Explorer lists higher-detail LiDAR-derived DEM/DSM/hillshade downloads in some areas, including historical South West NS and Shelburne/Queens coverage. Exact property-level coverage and a browser tile service remain to be established.
- Added `test_3d_terrain_integration.cjs` for static wiring, DOM uniqueness, overlay synchronization hooks, camera/fallback and inline syntax. All 19 test scripts passed both `node --check` and execution; these checks do not prove live tile delivery or iPhone behavior.
- No authenticated GitHub remote is configured and container DNS/network access was unavailable. No upload, commit, deployment, or live service check was performed. Keep this labelled v14.3.1 preview; do not call it v14.4 yet.

## 2026-11-28 performance follow-up — hidden 3D overlay sync

- User reported that the app feels laggy after the 3D terrain preview was added.
- Inspection found that `syncMapLibreOverlays()` continued rebuilding all MapLibre GeoJSON sources whenever GPS fixes, pins, boundaries, or measurement shapes changed, even after switching back to the hidden 2D Leaflet map. GPS updates could therefore trigger unnecessary GeoJSON conversion and WebGL source updates in the background.
- Changed the synchronization function in `index.html` and its extracted `app-inline.js` mirror to return immediately unless 3D mode is active. Switching into 3D already performs a full overlay sync, so the visible 3D map catches up when needed.
- This is a targeted reduction in background work; it does not remove the cost of rendering live 3D terrain while 3D is selected. Needs an iPhone before/after feel test.

## 3D terrain performance pass — 2026-11-28

User reported that 3D terrain is slow/choppy while using FieldTrack on iPhone. Applied a conservative rendering profile in the main `index.html`:

- Lowered the Terrarium DEM source maximum zoom from 15 to 12 to reduce high-detail elevation tile work (higher zoom levels now overzoom available DEM tiles).
- Changed the default terrain exaggeration from 1.35× to natural 1.0×; stronger relief remains user-selectable.
- Disabled hillshade by default; users can still enable it manually. Hillshade was an additional terrain-processing pass on the same DEM.
- Reduced initial camera pitch from 58° to 45° and max pitch from 82° to 70°.
- Set MapLibre's tile cache cap to 40 tiles to limit memory pressure on mobile devices.
- Kept the 2D map, satellite imagery, Crown Land overlay, and saved hunting overlays in place.

Verification: all 19 `test_*.cjs` scripts passed, including integrated 3D terrain wiring, inline script syntax, map layers, GPS, saved pins/boundaries, speedometer, weather and wind forecast tests. These are local automated/static checks; actual iPhone frame rate and heat/battery use still need the user's device test. The change is not committed or deployed by this workspace.


## 2026-11-29 — 3D close-zoom resilience pass (v14.4.1 candidate)

User-observed issue: the 3D map can show “Map not available” when zoomed very close; the 2D map remains available.

Changes in this candidate:
- Set the MapLibre map maximum zoom to 19, matching the advertised maximum zoom of the Esri imagery, road-label, and place-label sources and the existing 2D map ceiling. MapLibre's documented default map maximum is 22, so the 3D map previously allowed zoom levels beyond the imagery sources' declared maximum.
- Keep the DEM source at maxzoom 12 and the 40-tile cache cap. This preserves the mobile performance change rather than blindly increasing elevation tile work. At zooms above the source maximum, MapLibre reuses source data at its maximum zoom; higher zoom does not create new elevation detail.
- Change DEM tile-error handling: a missing/failed elevation tile now shows a clear warning while keeping 3D satellite imagery and hunting overlays active. It no longer forces the whole map back to 2D for an individual DEM tile error. The warning clears after zooming back to 12 or below.
- Add a focused close-zoom regression test and extend the integrated 3D test.

Verification performed in this workspace: Node syntax check and automated test scripts are run against the candidate package. These checks validate configuration and regression behavior only; they do not prove that Esri tiles cover every location/zoom or that the fix has been deployed to GitHub Pages or tested on the user's iPhone.

Remaining data limitation: the AWS/Tilezen Terrarium DEM is a broad-scale elevation source. Zooming farther in can enlarge its existing elevation samples but cannot reveal property-scale LiDAR detail. High-resolution Nova Scotia LiDAR still needs a suitable tile endpoint and coverage/licensing check.

## Elevation bands and tap-to-inspect update (working candidate)
- Replaced the old topographic raster-circle presentation in the Topographic map selection with a transparent, color-coded elevation overlay generated from AWS Terrain Tiles (Terrarium RGB elevation encoding).
- Elevation bands are currently fixed to metre ranges: blue 0–50 m, green 50–100 m, yellow 100–150 m, orange 150–200 m, and red 200 m+. This makes the highest areas red and progressively lower areas blue. The on-screen legend explains the bands.
- Tapping the map in normal map mode now drops a visible elevation marker, fetches the estimated elevation for that exact coordinate, and displays both elevation and coordinates. Older asynchronous responses are ignored so a slow earlier request cannot overwrite a newer point.
- The terrain overlay uses cached source tiles and a bounded 96-tile in-memory cache. Elevation sampling and map tiles still require internet; this is not an offline elevation dataset. Accuracy depends on the source DEM resolution and should be treated as an estimate, not survey-grade data.
- Added `test_elevation_color_inspection.cjs` covering tile source/decoding, five ordered bands, legend, topographic activation, tap marker, elevation readout, and stale-request protection.
- Validation: inline JavaScript syntax check passed; all existing `test_*.cjs` scripts passed; all 8 new elevation regression checks passed. Real-device rendering and AWS tile CORS/network behavior still require iPhone testing.

## 2026-11-30 — v14.4.2 elevation-colour visibility candidate

The user reported that the hosted v14.4.1 screen showed no visible elevation colour change. The available v14.4.1 package did contain an elevation-band implementation, but the first candidate had a relatively faint combined overlay, placed its colour key only in the Map & terrain controls, and did not show whether tile requests were succeeding. This follow-up makes the state visible and the failure diagnosable.

Changes in this candidate:
- Renamed the 2D selector option from “Topographic contours” to “Elevation colour bands” so it no longer suggests that the old contour-circle raster is still being selected.
- Increased the colour tile opacity from 0.58 to 0.92 and the per-pixel alpha from 145 to 220, while keeping the road map underneath for orientation.
- Added the five matching colour/range rows to the main Map legend: blue 0–50 m, green 50–100 m, yellow 100–150 m, orange 150–200 m, red 200 m+.
- The main legend entries and elevation status panel appear only while the elevation-colour layer is selected.
- Added live tile-loading, successful-tile, and failed-tile status messages. A failed Terrarium request is removed from the in-memory cache so switching away and back can retry it instead of reusing a permanently rejected promise.
- Added a fallback image decoder for browsers without `createImageBitmap` and explicit handling for unavailable canvas contexts.
- Extracted the Terrarium RGB conversion and five-band classifier into small functions so the tests can exercise the actual code and verify exact threshold boundaries and colour-to-legend matches.
- Preserved the tap-to-drop elevation marker and estimated elevation readout, with stale-request protection.

Verification performed in this workspace:
- All 16 `test_*.cjs` scripts passed `node --check` and execution.
- Extracted the complete inline application JavaScript and passed `node --check`.
- The elevation test exercised the actual Terrarium decoder at 0 m and 50 m, all five band thresholds, exact CSS legend colours/ranges, layer activation, tile failure/retry wiring, tap marker/readout, and unique DOM IDs.
- Existing regression checks passed for 3D terrain, map-first navigation, Crown Land styling, boundaries, GPS route recovery, pins, speedometer, wind compass, weather, and 7-day forecast.

Limits and delivery blocker:
- These are local automated/static checks. This workspace has no `.git` directory, configured remote, or authenticated GitHub connector. The package has not been uploaded, committed, or deployed to `hunter2026CA/FieldTrack`; therefore it cannot yet change the live GitHub Pages app.
- No live browser/iPhone render or AWS tile request was possible here. The in-app status message is specifically intended to reveal whether the next hosted test is receiving tiles or failing to fetch/decode them.
- The colour bands use broad-scale AWS/Tilezen terrain tiles, not property-scale LiDAR. Point elevation remains an online estimate and is not survey-grade. Offline terrain tiles are not included in this candidate.
- AWS's published Terrarium encoding formula matches the decoder used here: `(R × 256) + G + (B / 256) − 32768`. Reference: https://builder.aws.com/content/3KXNRgty67OBCbbPgNp0q9bdo8I8/3d-terrain-mapping-and-multi-hazard-simulation-using-aws-terrain-tiles

Smallest next action: upload the contents of `FieldTrack-v14.4.2-elevation-colour-fix.zip` to the repository root, replacing `index.html`, and commit. Then open Land → Map & terrain → Elevation colour bands and read the new tile status before judging the colour rendering.

## 2026-12-01 — v14.4.3 targeted 3D overlay synchronization

The user confirmed that v14.4.2's elevation colour bands are visible and working on their iPhone. The next priority is reducing avoidable work in the alternate 3D renderer without changing the 2D map or stored hunting data.

Changes in this candidate:
- Replaced unconditional rebuilding of all ten MapLibre GeoJSON sources with source-specific dirty flags for pins, saved boundary, GPS track, current location, boundary/area drafts, measured area, range line, imported shapes and loaded ownership features.
- Batched source updates into one `requestAnimationFrame` callback. Multiple changes within one display frame now share one scheduled flush.
- GPS location fixes update only the current-location source; route redraws update only the track source; pin, boundary, import and ownership actions update their own sources.
- A full synchronization still runs when 3D sources are first created and whenever the user switches into 3D, so changes made while 2D is active are caught up before display.
- Changes made while the 3D map is hidden remain queued and do not schedule hidden-renderer work.
- Updated the measurement-line clear action to clear its 3D source as well.
- Added `test_3d_overlay_sync_efficiency.cjs`, which executes the actual scheduler with mocked MapLibre sources and animation frames. It checks selective source updates, same-frame batching, full 3D handoff synchronization, and queuing while 2D is active.

Verification performed: all 17 `test_*.cjs` scripts passed both `node --check` and execution. The new scheduler test executed the actual scheduling functions with mocked MapLibre sources and animation frames, verifying source-specific updates, same-frame batching, full 3D handoff sync, queued changes made in 2D, and feature-to-source routing. The complete inline application JavaScript passed syntax compilation and all 94 HTML IDs are unique. These checks cannot measure iPhone frame rate, GPU load, battery use, or real tile-network behaviour.

Delivery limits: this workspace contains the v14.4.2 ZIP only; it has no `.git` directory, configured Git remote, or authenticated GitHub connection. v14.4.3 is a local candidate until the user uploads the package contents to the private `hunter2026CA/FieldTrack` repository and commits them. No deployment is claimed.

Next device check: after publishing, compare 3D pan/rotate smoothness with GPS tracking off and on; then confirm pins, saved boundaries, and route lines remain visible after switching 2D → 3D. If terrain itself is still choppy, the remaining cost is likely DEM/WebGL rendering rather than repeated unrelated overlay updates and will require a separate device-focused tuning pass.

## 2026-12-01 — Follow-up diagnosis after iPhone report

User report: 3D terrain remains slightly choppy while moving around; hillshade was already off.

Inspection of the v14.4.3 `index.html` confirms:
- `hillshadeToggle` is unchecked by default and the `ft-hillshade-layer` starts with `visibility: 'none'`.
- The 3D style still composites satellite imagery, a raster DEM terrain source, a raster road-label layer, a raster place-label layer, and (when enabled) a Crown Land raster layer.
- The DEM source is limited to zoom 12; satellite and both label raster sources allow zoom 19.
- The MapLibre map is configured with a 40-tile cache. This configuration alone does not identify the cause of device-side frame drops.

Conclusion: hillshade is not the explanation for the reported lag. Remaining candidates include terrain mesh/rendering work, satellite/label raster tile loading, and device/browser GPU limits. No performance improvement is claimed from static inspection.

Next diagnostic requested from user: determine whether the stutter is worse at close zoom or also occurs when zoomed out. This helps distinguish high-detail terrain/imagery workload from general map interaction/rendering overhead before changing map detail or removing labels.

## 2026-12-01 — v14.4.4 adaptive 3D overview candidate

User reported that 3D terrain is most choppy while zooming out, rather than at close hunting zoom. Based on the v14.4.3 source, the 3D renderer retains satellite, DEM terrain, road labels, place labels and optional Crown Land layers; hillshade was already disabled. Static inspection cannot identify actual device frame-time bottlenecks, so this candidate makes one conservative camera adjustment without removing map content or changing terrain resolution.

Changes:
- Added an adaptive 3D overview camera profile: at zoom 7 and below, pitch is reduced to 28°; above zoom 7, the normal 45° hunting perspective is restored.
- The profile is applied on initial 3D map creation, when re-entering 3D, and after zoom gestures finish.
- Preserved the DEM source/maxzoom, user-selected terrain exaggeration, satellite imagery, road/place labels, Crown Land layer, and all hunting overlays.
- Bumped the app build label to v14.4.4.

Verification:
- Added `test_3d_overview_zoom_profile.cjs` to check the low-zoom and close-zoom pitch values, zoom-end application, preserved terrain exaggeration, DEM zoom cap, and label layers. Updated integration tests for the new build label and adaptive pitch.
- All `test_*.cjs` scripts passed syntax checks and execution in this workspace.
- Extracted inline application JavaScript passed `node --check`; all HTML IDs are unique.
- These checks do not measure iPhone frame rate or prove that the adaptive pitch improves the user's device experience. The user must publish the candidate and compare zoom-out movement in Safari.

Delivery: no authenticated GitHub connection or configured remote is available in this workspace. This is a local candidate, not deployed. Next step is user upload/commit, followed by a device test specifically zooming out through zoom 7 and back in.

## 2026-12-01 — v14.4.5 map-first horizontal top controls

User shared an iPhone screenshot showing the floating My location, Crown land, and 2D/3D mode buttons stacked vertically on the right side, covering a large portion of the map. The user approved moving these controls into a horizontal row across the top.

Changes:
- Moved the three floating map actions into one horizontal row spanning the top-right map area.
- Reserved the left 64 px for MapLibre's zoom/compass control so the new row does not cover those controls in 3D.
- Buttons share available width, use compact responsive text, and truncate rather than wrap on narrow phones.
- Respected the iPhone top safe-area inset.
- Moved the map-mode status message into a small pill below the row so it no longer takes a full button-sized column.
- Preserved the existing control IDs and click handlers; no map action logic or hunting data was changed.
- Bumped the app label to v14.4.5.

Verification:
- Added `test_top_map_controls_v14_4_5.cjs` for horizontal layout, safe-area spacing, reserved map-navigation space, status placement, and presence of all three existing controls.
- Updated version-label expectations in the 3D overlay-sync and adaptive-overview regression tests.
- Inline application JavaScript syntax check passed; all 94 HTML IDs remain unique.
- All regression scripts are rerun as part of this package build. Actual iPhone appearance and touch-target comfort still require the user's device check.

Delivery limitation: no GitHub authentication or configured remote exists in this workspace. This is a local candidate until the user uploads the package contents to the repository root and commits. The existing map controls' action wiring is retained unchanged.

## 2026-12-02 — v14.4.6 property-data access gate

The next requested map capability is tapping a parcel to identify its owner. Before adding a live parcel/owner query, I checked the current Nova Scotia government and GeoNOVA terms rather than guessing at an endpoint or displaying unlicensed personal information.

Changes:
- Added an in-app Land-tab explanation that private owner-name lookup is not connected yet and why.
- Added direct official links to GeoNova DataLocator and Property Online, plus a prefilled email enquiry to GeoNOVA asking about approved app use, owner-name permissions, endpoints, fees, updates and disclaimers.
- Kept the existing Crown Land dataset link and reinforced that parcel graphics are not legal surveys or proof of access.
- Added `PROPERTY_DATA_ACCESS.md` with the verified official data routes, licensing/price constraints, a safe integration path and the smallest unblocker.
- Bumped the app label to v14.4.6. This is a data-readiness/disclosure update, not a claim that owner lookup is working.

Verified findings:
- Nova Scotia's NSPRD contains parcel graphics and ownership/assessment/value attribution, but digital products are restricted-use and fee-based.
- The public NSPRD map service is free for graphical property-line display under a restricted licence; the licence explicitly excludes Personal Information and requires attribution, a user disclaimer before enabling the service, and a link to the licence.
- The official NSPRD product sheet lists provincial standard coverage at $8,786.42 + tax, a custom PID extract at $0.20/PID plus a $34.30 processing fee + tax, and standard monthly provincial updates at $731.92/month + tax. These figures need reconfirmation before any purchase.
- Property Online is subscriber access; the official page currently lists $99.65/month + tax for five hours, plus $19.93/hour + tax for additional time. This is not an app API or republication permission.
- The Nova Scotia Crown Land dataset is openly downloadable as GeoJSON under the Open Government Licence – Nova Scotia and is identified as monthly updated in the federal open-data catalogue.

Verification:
- Added `test_property_data_access_v14_4_6.cjs` for version label, official links, licensing-contact route, and non-survey/access disclaimers.
- Updated the horizontal-controls regression test to expect v14.4.6.
- All 20 regression scripts passed, including their `node --check` syntax checks; the extracted inline application script also passed `node --check`. These are static/local checks and do not verify live provider access, GitHub Pages deployment, or iPhone behavior.

Blocker for actual owner names: written GeoNOVA/Service Nova Scotia permission for displaying owner attribution in FieldTrack, plus an approved service endpoint/data product and its update/fee terms. The prefilled enquiry link is in the Land tab. No GitHub credentials or configured remote are available in this workspace, so this package is local until the user uploads and commits it.


## 2026-12-03 — v14.4.7 private parcel line integration scaffold

Inspected the current v14.4.6 Land tab and confirmed it had no private parcel line layer. Added a dedicated “Show private property lines” control, parcel status text, and an integration scaffold targeting the official Nova Scotia NSPRD no-labels Web Mercator ArcGIS MapServer (`PLAN_NSPRD_NoLabels_WM84`). The service is explicitly locked behind `PROPERTY_PARCEL_MAP_AUTHORIZED=false` because its item metadata points to a restricted-use licence and written application permission has not been confirmed. Clicking the control now states the exact blocker and points users to the official parcel map-service information. No private owner data is requested or displayed.

Validation: added `test_property_parcel_layer_gate_v14_4_7.cjs`; full test suite and inline JavaScript syntax check run after the edit.


## 2026-12-03 — v14.4.8 property lines + PID labels

Updated the Land tab control to say ‘Show property lines + PIDs’. Switched the prepared service URL from the no-labels NSPRD map variant to the official WM84 map service whose layer metadata advertises a PID field and PID label expression. Added a direct link to layer metadata. The map service remains hard-disabled pending written GeoNOVA authorization; this change does not activate unlicensed data or claim a live map test. PID display is explicitly distinguished from private owner-name lookup. Added focused regression coverage.
\n\n## 2026-12-03 — v14.4.9 user decision\n- User rejected paid/restricted property line + PID access as inconsistent with FieldTrack goals. Removed the in-app parcel toggle, service integration, and upsell/licensing panel.\n- Preserved Crown Land, manual property boundary drawing/saving, and user-supplied boundary import.\n- No paid parcel dependency will be reintroduced unless the user explicitly changes this requirement.\n

## 2026-12-03 — v14.5.0 live GPS follow
The map location marker previously moved only when a one-shot location request was made or when the user explicitly started GPS route recording. Updated the My location control to request an initial high-accuracy fix and then maintain a separate geolocation watch, updating the same Leaflet marker, accuracy circle, and 3D location source. The control toggles the watch off cleanly. Route recording stops the standalone follow watch before starting its own watch to avoid duplicate GPS polling. Browser background suspension and iOS permission behavior still need a real-device test.

## v14.5.1 — Automatic map follow (2026-12-04)
- Added an explicit Follow On/Off control to the map toolbar.
- My location enables follow after acquiring the initial GPS fix.
- Live GPS callbacks recenter either the Leaflet 2D map or MapLibre 3D map while follow is enabled.
- Follow is independent of route recording and does not stop the GPS watch when disabled.
- Stopping the live-location watch disables follow.
- Added `tests/test_map_follow_v14_5_1.cjs` to assert the control and 2D/3D behavior are wired.
- Not deployed: the user must replace root `index.html` and commit through GitHub.


## v14.5.3 measurement label
The v14.5.2 code wrote the live distance only to #rangeText in the side panel. That panel is hidden in the mobile map-first layout. v14.5.3 adds a permanent Leaflet tooltip at the midpoint of the measured line, styled for contrast and updated during pointer movement. The existing side-panel text remains for desktop.

## v14.5.14 LandZone reference-layout update — 2026-12-12

- Reworked LandZone to follow the user's second reference screenshot: muted grey distance rings with 50/100/150/200 labels, three parallel blue wind-flow arrows, an upwind-facing seven-bird V formation, and an orange downwind staging arc.
- Wind arrows use the selected forecast hour's meteorological FROM bearing and point in the opposite (downwind) direction. Bird markers are staged downwind and their heads face toward the FROM bearing (upwind, toward the hunter).
- HuntZone styling and its wind-facing sector were left separate from LandZone styling.
- Updated the service-worker shell cache identifier and build label to v14.5.14.
- Verification: `node run-tests.cjs` passes 34/34 source-level regression checks; ZIP archive integrity check passes. These checks do not replace a live iPhone visual check of the map projection, marker scale, or appearance.

## v14.5.15 LandZone directional correction (2026-12-12)
- Clarified against the user's reference screenshot: the three blue wind-flow arrows belong on the wind-source side of the GPS marker and point downwind toward the marker; the waterfowl formation belongs on the opposite/downwind side and faces upwind toward the hunter.
- Replaced fixed 150-pixel arrow glyphs with three geographically anchored Leaflet shaft lines from 200 yd to 50 yd along the meteorological wind-FROM bearing, with arrowheads pointing at the 50 yd ends (wind TO = FROM + 180°). This keeps direction and spacing tied to map coordinates when zooming or rotating.
- Kept birds staged on the opposite side (FROM + 180°) and oriented into the wind (FROM bearing), plus existing GPS-centred range rings and orange staging arc.
- Updated app/service-worker version to v14.5.15 and added/updated regression assertions for the directional geometry.
- Verification: `node run-tests.cjs` => 35/35 passed. No live-device visual verification yet.

## v14.5.19 rut-map implementation
The first Nova Scotia rut-map package contains two map overlays only: Whitetail Deer and Moose. These are seasonal reference overlays, not live animal data. White-tailed deer timing is kept at the broad autumn level (provincial life-cycle source); moose uses the provincial September/October breeding window. Generalized circular regions communicate broad geography and deliberately do not claim population density or exact range boundaries. Mainland moose region names are drawn from the provincial FAQ; Cape Breton Highlands is labelled as a broad reference area. Mainland moose are endangered and the UI warns they cannot be hunted. Each switch persists independently and updates both the 2D Leaflet map and 3D MapLibre map. No live sightings feed, exact rut-peak forecast, or parcel-level wildlife prediction is included.

## v14.5.20 — harvest journal backup export
- Added a dedicated **Export harvest backup** action to the Harvest Log.
- Exports all saved harvest entries to a versioned JSON file, including their resized photo data, GPS coordinates, notes, quantity, and timestamps. This is separate from the existing GeoJSON map/track backup so harvest records are not silently omitted from the map export.
- Added an in-app privacy reminder: the backup contains sensitive hunting locations and photos and should be kept private.
- Bumped the visible app build and service-worker shell cache to v14.5.20.
- Added a regression check for the export control, versioned backup envelope, entry/photo inclusion, filename, privacy copy, and cache version.
- Verification: `node run-tests.cjs` — **38/38 passed**. This is source-level automated verification; no browser/device test or deployment was performed.


## v14.5.21 — iPhone-friendly harvest backup export
- Reworked the harvest backup action to use the native Web Share sheet when file sharing is supported, allowing iPhone users to choose **Save to Files**.
- Added an iPhone browser fallback that opens the JSON backup in a new tab with instructions to use Share → Save to Files; desktop browsers retain a direct download fallback.
- Kept the backup JSON format and harvest data unchanged. Export cancellation is reported without modifying saved records.
- Advanced the service-worker shell cache to v14.5.21.

## v14.5.22 — Harvest photo viewer
- Saved harvest photo thumbnails are now explicit buttons. Tapping one opens its attached photo in a full-screen dark viewer sized for mobile screens.
- The viewer has an accessible dialog label, close button, backdrop-to-close behavior, Escape-key close behavior, and restores page scrolling when closed.
- The original photo data remains attached to the harvest entry and therefore remains included in the existing JSON harvest backup.
- Added a focused regression test for photo-viewer markup, entry selection, closing behavior, mobile image sizing, and backup retention.


## v14.5.25 — Roads & Trails endpoint correction (2026-12-22)

- Investigated the actual v14.5.23 package after the user reported the layer showed unavailable. The toggle and GeoJSON renderer existed, but requests targeted `overpass-api.de`, which current OpenStreetMap guidance describes as overloaded and discourages for read-only app/website use.
- Changed the single interactive request endpoint to `https://overpass.private.coffee/api/interpreter`. Its operator documents use in projects and states commercial use is permitted. No multi-endpoint fan-out or automatic failover was added. OSM attribution and explicit unavailable/off status remain.
- Added endpoint regression coverage. Live endpoint response, browser CORS and iPhone rendering are not verified because this workspace has no outbound DNS/network access. No GitHub push or Pages deployment was performed; no authenticated GitHub connection or configured remote is available.


## v14.5.25 — Roads & Trails coverage improvement (2026-12-23)

- User reports the unavailable error is gone, but many visible trails and portions of trails are missing. Inspected the actual v14.5.24 source rather than treating this as another endpoint failure.
- Expanded retrieval to include additional mapped highway classes, lifecycle-tagged abandoned/disused track and path ways, and tagged forestry cutlines; increased Overpass timeout to 45 seconds and bbox precision to five decimal places to reduce viewport-edge omissions.
- Added a focused coverage regression test. This improves recall only for data present in OpenStreetMap; it cannot recover unmapped informal trails. Cutlines are forestry corridors and must not be presented as confirmed usable/public trails.
- Live data coverage and deployed iPhone behavior remain unverified. No GitHub credentials/remote are configured, so no push or deployment occurred.

## v14.5.26 — hourly compass labels and Nova Scotia trail-source research (2026-12-24)
- Changed hourly wind forecast cards and the selected-hour summary from numeric degrees to 16-point compass abbreviations (N, NNE, NE … NNW). Numeric bearings remain internal for map arrows and wind geometry.
- Updated the visible app build label and service-worker shell cache to v14.5.26 so deployed clients can receive the changed shell.
- Researched and documented an additional official Nova Scotia trail/road source: the NSTDB Roads, Trails and Rails line layer, licensed under the Nova Scotia Open Government Licence. Its service must be inspected for queryable line-layer IDs and spatial-query support before integrating it; this build does not yet draw NSTDB features.
- Added a regression check for the 16-point conversion and both hourly display locations.
- Verification: `node run-tests.cjs` — **45/45 checks passed**. This is source-level verification; no live Overpass/NSTDB requests or iPhone rendering were performed.
- Deployment blocker: no authenticated GitHub write access in this workspace. User must upload/commit the package contents to `hunter2026CA/FieldTrack`; live trail coverage must then be tested on-device.


## v14.5.27 — corrected next-build versioning (2026-12-24)
- Used the user's uploaded v14.5.26 package as the source baseline; advanced the visible app label and service-worker cache key to v14.5.27.
- Updated regression assertions to expect v14.5.27 and renamed the focused hourly-wind regression test accordingly. No feature behavior was changed in this version-only correction.
- Verification: `node run-tests.cjs` run against the extracted package; this checks source-level regressions, not live map services or iPhone deployment.

## v14.5.28 — Roads & Trails request resilience (2026-12-25)
- Started from the user's v14.5.27 package and advanced the visible version and service-worker shell cache to v14.5.28.
- Replaced abort-on-every-pan behavior with request sequencing: older viewport requests may finish and populate cache but cannot overwrite the newest view.
- Added a sequential secondary Overpass endpoint, in-flight request deduplication, and a bounded 40-viewport memory cache. Existing rendered routes are retained when both services fail.
- Confirmed the hourly forecast cards and selected-hour detail already use 16-point compass abbreviations; preserved this behavior and included it in regression coverage.
- Researched the official NSTDB Roads, Trails and Rails Break Line Layer: 41,052 line features, updated May 5, 2026, Nova Scotia Open Government Licence. Documented its GeoJSON and GeoNova service endpoints. It is NOT yet integrated into the map; this version must not be described as adding provincial NSTDB coverage.
- Verification: `node run-tests.cjs` — **46/46 checks passed**; `node --check sw.js` passed; ZIP integrity checked after packaging. These are source-level checks only; no live map-service/CORS or iPhone field test was possible here.
- Deployment blocker: no authenticated GitHub write access or configured remote in this workspace. User must upload the ZIP contents to the repository root and commit. Live coverage remains unverified.

## v14.5.29 — official Nova Scotia NSTDB Roads & Trails layer integration (2026-12-25)
- Responded to the user's report that v14.5.28 changed the version but did not improve map coverage. Confirmed v14.5.28 had only made the existing OSM Overpass requests more resilient; it did not add another map-data source.
- Inspected the live Government of Nova Scotia NSTDB ArcGIS MapServer metadata. Confirmed layer 7 = Highways, layer 8 = Roads (its feature descriptions include TRACK and TRAIL classes), and layer 10 = Non Vehicle Features. The service advertises GeoJSON/PBF query formats and uses a provincial UTM/NAD83 spatial reference.
- Added an Esri Leaflet dynamic map layer for NSTDB layers [7, 8, 10] to the existing Roads & Trails toggle. The official provincial layer and OSM vectors now load together on 2D satellite view. Added loading/load/error status messages; if the provincial service errors, the OSM overlay remains available.
- Bumped visible app version and service-worker shell cache to v14.5.29. Added a dedicated regression test for the provincial service URL, confirmed layer IDs, toggle lifecycle, OSM fallback, and version.
- Verification: `node run-tests.cjs` — **47/47 checks passed**; `node --check sw.js` passed. Live browser/iPhone map rendering and provincial service CORS are not verified in this workspace; those require testing the deployed build on the user's device. The NSTDB layer is scale-dependent (the Roads layer metadata specifies a minimum scale of 1:150,000), so not every class will appear at every zoom.
- No GitHub push or Pages deployment performed; authenticated repository write access is not available here. User must upload/commit the package to `hunter2026CA/FieldTrack` and test the Roads & Trails toggle in 2D satellite view.
