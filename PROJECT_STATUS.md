# FieldTrack project status

## Current working package
- **v14.5.19 — first Nova Scotia rut-map package built and regression-tested (2026-12-13).** Whitetail Deer and Moose overlays are implemented; awaiting user upload/commit and iPhone visual confirmation.
- **v14.5.3 — earlier user-confirmed baseline (2026-12-07).** Live yardage label follows the drag and remains visible after release.
- v14.5.1 — Automatic map follow; retained in the v14.5.3 source baseline.
- v14.5.2 — intermediate measurement implementation; superseded by v14.5.3.

## v14.5.2 change
- Distance measurement now uses press-and-drag on the map instead of requiring two separate taps.
- A dashed line and endpoint marker update continuously while dragging.
- Live distance is shown in yards (one decimal), metres, and bearing; release keeps the measurement visible.
- Map panning is temporarily disabled during the measuring gesture and restored on release/cancel.
- This update is source-level tested only; iPhone touch testing is still required.

## v14.5.1 change
- Follow: On/Off control on map toolbar.
- My location enables follow by default after GPS fix.
- GPS updates keep 2D or 3D map centred while follow is on.
- Follow off permits free pan/zoom while GPS marker continues updating.
- Stopping live location turns follow off.

## Agreed scope
Map-first hunting prototype; GPS and route tracking; saved stands/pins; user-drawn boundaries; free-data-first Crown Land and weather where licensing/availability permit. Exclude group chat and shared trail-camera uploads. Do not promise zero operating cost until map/data/API licensing and hosting costs are validated.

## Publish status / blocker
No authenticated GitHub write access is available in this workspace. User action required: replace the repository-root `index.html` with the one in this package and commit it in GitHub. Then test drag-to-measure on the iPhone.

## Validation
Run `node run-tests.cjs` from this directory. Legacy version-label assertions were updated to the current v14.5.2 build label; behavior checks remain in place. This is local source-level regression validation, not a live iPhone touch test.


## v14.5.3 — on-map live yardage label
- Fixed the missing visible yardage readout: distance now appears in a high-contrast permanent map tooltip at the measurement line midpoint.
- Tooltip position and yardage update on every drag movement; label remains after release. Existing range/bearing status is retained.
- Automated suite: 26/26 checks passing. Device/browser deployment verification remains pending user confirmation.

## 2026-12-07 engineering review
- Inspected the v14.5.3 source ZIP and reran the complete regression suite: 26/26 passed.
- Corrected status: user has confirmed v14.5.3 is committed and the on-map live yardage label works. The older v14.5.2 deployment note above is historical and superseded by this confirmation.
- Added `OFFLINE_AND_RUT_IMPLEMENTATION.md` documenting the browser/native offline-map limitation, safe staged architecture, acceptance criteria, rut-data requirements, licensing notes, and exact blockers. This is an engineering specification, not an implemented offline-download feature.
- No GitHub credentials are available here; no deployment was performed.


## 2026-12-07 follow-up confirmation
- User confirmed the engineering-review ZIP was committed to GitHub.
- The v14.5.3 baseline and working live yardage measurement are now user-confirmed, not merely source-level claims.
- Re-extracted the committed-baseline package in the available workspace and reran `node run-tests.cjs`: **26/26 passed**.
- Next implementation target remains a staged PWA/offline foundation. This must clearly distinguish cached app shell and locally stored hunting data from true downloadable offline basemap regions. No tile-pack download feature is claimed.
- Deployment remains user-operated: this workspace has no authenticated GitHub write access.


## v14.5.4 — PWA shell and offline-state foundation (2026-12-08)
- Added `manifest.webmanifest`, an SVG app icon, and service-worker registration scoped relatively so it works under a GitHub Pages project path.
- Added a connection status in the header that distinguishes online from offline and warns that basemap/weather may be unavailable offline.
- Added service-worker caching for the app shell and runtime caching for the Leaflet/MapLibre library assets hosted on unpkg. Map tiles, Crown Land, terrain, satellite and weather requests remain network-only; this is deliberately **not** advertised as downloadable offline maps.
- Updated the regression suite's build-label expectations to v14.5.4 and added a PWA policy test.
- Verification: `node run-tests.cjs` — **27/27 passed**; JavaScript syntax checks for the inline app and service worker passed.
- Not yet verified: GitHub Pages deployment path, iPhone Add to Home Screen/install behavior, service-worker activation/update lifecycle, and cold-start in airplane mode. User must upload/commit the package and perform device validation.
- Scope correction: rut-map requirement is only Nova Scotia whitetail deer and moose; mule deer, blacktail deer and elk are excluded. No rut layers are implemented until licensed, defensible seasonal data is selected.

## v14.5.5 — offline shell reliability and connection detection (2026-12-09)
- Reworked service-worker precaching to resolve the app document and assets against `self.registration.scope`, so the cache keys are correct under the GitHub Pages `/FieldTrack/` project path.
- The app document is now the required install asset; manifest/icon and external mapping libraries are best-effort so an optional CDN failure does not prevent the worker from installing.
- Added install-time caching of the exact Leaflet, Esri Leaflet and MapLibre JS/CSS dependencies used by the app. Navigation falls back to the exact cached `index.html` URL when the network is unavailable.
- Improved the header connection indicator with a same-origin no-store probe, online/offline event handling, and a 30-second refresh. This helps catch cases where iOS reports stale `navigator.onLine` state.
- Basemap tiles, terrain/satellite imagery, Crown Land and weather remain network-only. This is still not downloadable offline map coverage; offline reopen can show the app shell and controls but not live map tiles/weather.
- Verification: `node run-tests.cjs` — 27/27 source-level regression checks passed; `node --check sw.js` and inline app JavaScript syntax check passed.
- Not verified: live GitHub Pages service-worker activation/cache behavior or iPhone Airplane Mode reopening. Requires user commit and device test. No GitHub credentials or persistent remote repo connection are available in this workspace.

## v14.5.6 — mobile connection indicator visibility fix (2026-12-09)
- Root cause found: the connection status element used the shared `.sub` class, and the mobile media rule hid every `header .sub` element. The connection checker was running, but its display was suppressed on iPhone-sized screens.
- Added a specific mobile CSS override for `header #connectionStatus`, with a compact high-contrast status pill that wraps within the header. Updated visible build label to v14.5.6.
- Added a regression test verifying the status element, mobile visibility override, version label, and online/offline event listeners.
- Updated existing version-label assertions to v14.5.6.
- Local automated suite: **28/28 passed**.
- Not yet deployed or tested on the user's iPhone. User must replace the repository-root `index.html` with this package's `index.html` and commit; then reload the live site and confirm the status pill appears. GitHub write credentials are not available in this workspace.

## v14.5.7 — Map-first wind hunt overlay (2026-12-09)
- Added a persistent, compact bottom Wind Analysis panel over the map with 7 selectable forecast days, hourly wind-direction arrows, wind speed in mph, and HuntZone/LandZone selectors.
- Added GPS-centred 50/100/150/200-yard distance rings. Green rings show range; red highlighted arc segments rotate to the current modelled wind-FROM bearing.
- The overlay follows live GPS position updates and refreshes direction when weather data updates. Hourly data uses Open-Meteo modelled wind; internet is required for forecast refresh.
- Preserved existing compass, wind forecast, GPS, tracking, pins, property boundaries, harvest, and live yardage code.
- Verification: `node run-tests.cjs` — 29/29 checks passed, including new `test_wind_hunt_overlay_v14_5_7.cjs`. Automated checks do not replace an iPhone visual/field test.

## v14.5.8 — screenshot-style bottom controls and interactive wind panel (2026-12-09)
- Replaced the six-tab bottom strip with five floating map controls matching the user's reference screenshots: Layers, Tools, large orange Add Pin, Wind, and Locate.
- Moved the former navigation destinations into the Tools panel; the Layers control opens the existing Land/layer controls. Existing hidden map actions remain wired to the same controls to preserve behavior.
- Removed the old top-row quick-control strip from the visible map layout.
- Added a Minimize/Expand control to Wind Analysis. Minimized state leaves a compact wind summary bar above the floating bottom controls.
- Converted hourly forecast entries into accessible selectable buttons. Selecting an hour updates the displayed selected-hour wind speed/direction and rotates the map's red wind-facing HuntZone sector.
- Preserved existing GPS, live GPS follow, saved stands/pins, boundaries, Crown Land, elevation, harvest, and drag-to-measure implementation.
- Verification: `node run-tests.cjs` — **30/30 source-level checks passed**, including a new regression test for the five-button layout, panel collapse, and hourly wind-to-map interaction. This does not replace iPhone visual/field testing.
- Not implemented in this build: Nova Scotia whitetail and moose rut-map overlays. Those still require a defensible, licensed data source before functional layers can be honestly supplied.

## v14.5.10 — selected-hour wind state and summary
- Started from the latest available Library package named v14.5.9 compact-header; its embedded app was still labelled v14.5.8, so the build identity is now consistently v14.5.10.
- Hardened hourly wind selection into one shared handler: selecting an hour updates the map's red wind-facing sector, selected-hour speed/direction/time summary, and accessible selected state.
- The selected hour remains highlighted when the panel redraws for the same forecast day; switching days clears the prior hour so a stale time cannot be shown as selected.
- HuntZone/LandZone changes now redraw the current selected-hour status using the selected zone's purpose.
- Existing minimize/expand control remains, with the compact header retaining the current selected-hour wind summary.
- Verification: `node run-tests.cjs` — **31/31 source-level checks passed**, including a new selected-hour regression test. No iPhone interaction test has been performed in this run.
- Deployment: no authenticated GitHub write access. User must upload the package's repository-root `index.html` (and supporting files if prompted) and commit it. Existing rut maps remain unimplemented pending a defensible, licensed Nova Scotia whitetail/moose data source.


## v14.5.11 — menu stability and LandZone waterfowl approach
- Fixed panel restoration so only original sidebar cards are moved back; the temporary Tools card no longer gets appended into the hidden sidebar.
- Layers now toggles its panel closed when tapped again. Tools now toggles closed when tapped again and opens a clean panel after other panels.
- LandZone now replaces the red wind-facing sector with three animated waterfowl markers approaching the hunter from the selected wind-FROM side. HuntZone retains its red wind/scent sector. Switching zones redraws the map overlay immediately.
- Added `test_menu_landzone_v14_5_11.cjs`. Full local regression suite: **32/32 passed**. JavaScript syntax is checked by the suite.
- Not yet verified on iPhone or on GitHub Pages. This package is based on the latest available v14.5.10 ZIP; no authenticated GitHub write access is available here. User must upload/commit the package contents, then test repeated Layers/Tools taps and LandZone on device.

## v14.5.12 — LandZone remains selectable when Wind Analysis is minimized (2026-12-12)
- Investigated the user's latest iPhone screenshot against the actual v14.5.11 ZIP. The screenshot shows the Wind Analysis panel minimized; the HuntZone/LandZone selector was inside the collapsed content, so the user could not see or change the active zone from that state. This made it difficult to confirm whether the waterfowl overlay had been selected at all.
- Added compact Hunt and Land buttons to the always-visible Wind Analysis header, with a live HUNTZONE/LANDZONE label. Both the compact and expanded selectors call one `selectWindZone()` handler, update active styling, redraw the map overlay, and refresh the hourly status.
- This is a usability fix for selecting/confirming LandZone while the panel is collapsed. It does not claim iPhone visual verification of bird rendering.
- Verification: full regression suite and JavaScript syntax checks are recorded below; package archive integrity also checked. No authenticated GitHub deployment access is available.
- Final verification result: `node run-tests.cjs` — **32/32 passed**. `node --check sw.js` passed; inline application script syntax is included in the suite. ZIP integrity checked after packaging.

## Latest LandZone build: v14.5.14

The LandZone map overlay was adjusted to the user's supplied reference layout: grey range rings, parallel blue downwind arrows, red waterfowl silhouettes in an upwind-facing V formation, and an orange downwind staging arc. Build label and service-worker shell cache are v14.5.14. Automated regression suite: 34/34 passed. Still requires on-device visual validation; do not describe it as confirmed visually until the user checks the deployed build.


## v14.5.18 — LandZone bird facing correction (2026-12-13)
- Used the latest saved v14.5.17 package as the source baseline.
- Changed only the waterfowl artwork heading: each bird now rotates to `normalizeBearing(from + 180)`, reversing its prior facing so the bill points toward the GPS marker.
- Preserved each bird's geographic position, spacing, V formation, scale, wind arrows, range rings, orange staging arc, and GPS marker.
- Updated build labels and regression assertions.
- Verification: full local regression suite and JavaScript syntax checks; device rendering still requires upload/commit and iPhone confirmation.
- No authenticated GitHub write connection is available here; deployment was not performed.

## v14.5.19 — Nova Scotia rut reference overlays
- Added exactly two independent map overlays: Whitetail Deer and Moose. No mule deer, blacktail deer, or elk.
- Each overlay has its own persistent on/off toggle, status text, and legend entry; overlays render in both Leaflet 2D and MapLibre 3D.
- Whitetail timing is described only as a broad autumn breeding period because the provincial source confirms autumn but does not publish a precise peak date. Moose timing uses the provincial September–October breeding window.
- Deer shapes are coarse provincial regional reference circles; moose shapes are coarse circles around the published mainland concentration regions plus a broad Cape Breton Highlands reference area. All are explicitly labelled approximate and not sightings, density, or exact animal locations.
- Added a prominent warning that mainland Nova Scotia moose are endangered and cannot be hunted. This overlay is wildlife-awareness context, not a hunting-location recommendation.
- Sources linked in-app: Nova Scotia Shubenacadie Wildlife Park white-tailed deer life cycle; Nova Scotia mainland moose FAQ; 2021 mainland moose recovery plan.
- Automated rut-specific checks: 10 assertions covering scope, toggles, seasonal logic, regional references, disclaimers, protection warning, 2D/3D integration, and legend hooks. Full suite: **37/37 passed**.
- Updated the service-worker shell cache key to v14.5.19 so a newly deployed build replaces the older cached app shell.
- Not deployed: user must upload and commit the ZIP. Device/browser visual testing remains pending.

## v14.5.20 — harvest journal backup export (2026-12-15)
- Added a separate JSON export for the on-device harvest journal, including attached resized photos and all saved entry fields.
- Clarified in the UI that this backup is separate from the GeoJSON map backup and contains private hunting information.
- Service-worker shell cache and visible build label updated to v14.5.20.
- Automated regression suite: **38/38 passed**.
- Not deployed or tested on an iPhone. GitHub write credentials are not available in this workspace; user must upload/commit the package and then test the export on device.


## v14.5.21 — iPhone-friendly harvest backup export (2026-12-15)
- Replaced the download-only harvest export with native file sharing on supported iPhones, plus a browser-tab fallback and desktop download fallback.
- Preserved the existing versioned JSON backup payload and local harvest records.
- Pending real-device verification on the user's iPhone after GitHub Pages deployment.

### Latest update — v14.5.23
Harvest entries now show a tappable photo thumbnail. Selecting it opens the attached image in a full-screen mobile-friendly viewer; close via the X, backdrop, or Escape key. Photos remain part of harvest backup exports. Automated source checks: 40/40 passed. Not yet tested on a physical iPhone or deployed to GitHub Pages.


## 2026-12-21 — Roads & Trails overlay implementation

Implemented a first functional 2D satellite Roads & Trails overlay in the v14.5.23 source baseline. Independent persistent toggle, orange OSM linework, map-bounds queries, movement debounce/request cancellation, zoom threshold, and coverage/access caveats are documented in `ROADS_TRAILS_OVERLAY_v14_5_23.md`. Added `tests/test_roads_trails_overlay_v14_5_23.cjs`. Full automated suite passed 41/41. Not deployed; 3D synchronization and offline caching remain future work.


## Current build — v14.5.25 (2026-12-22)
Roads & Trails now queries the Private.coffee Overpass endpoint rather than the overloaded FOSSGIS endpoint. This code-level correction follows the endpoint operator's published usage guidance; it does not guarantee uptime or complete trail coverage. Live request and iPhone map rendering still require verification. See `ROADS_TRAILS_OVERLAY_v14_5_24.md`.


## 2026-12-23 — Roads & Trails coverage follow-up

Prepared v14.5.25 with expanded OSM way/lifecycle classes, forestry cutline retrieval, longer query timeout, and higher-precision viewport bounds. Added a regression test and implementation note. This is a coverage-recall improvement, not a guarantee of complete local trail coverage; see `ROADS_TRAILS_OVERLAY_v14_5_25.md`. Not deployed; live server and iPhone verification still required.


## Current package
- Current next build: **v14.5.27**, based on the user's v14.5.26 upload. This is a version-label/cache-key correction; no new feature integration is claimed.

## 2026-12-28 — v14.5.30 persistent regional Roads & Trails cache
- Added normalized regional cache keys so small pans/viewport changes can reuse one larger cached area instead of issuing a new exact-bounds query every time.
- Added IndexedDB persistence for successful OSM trail responses, with a seven-day freshness window and a 150-area storage cap. Kept the existing 40-entry memory cache, in-flight request de-duplication, sequential endpoint fallback, and stale-response guard.
- Bumped the visible build and service-worker shell cache to v14.5.30.
- Added a dedicated persistent-cache regression test. Full automated suite: **48/48 passed** on 2026-12-28.
- Not deployed and not verified on physical iPhone/Android hardware. First-load speed still depends on external data services; this change primarily accelerates revisits and nearby pans. Coverage still depends on source data.

## 2026-12-30 — v14.5.31 hourly wind unit correction
- Inspected the actual available v14.5.30 ZIP rather than relying on prior progress claims.
- Found that the hourly Open-Meteo request explicitly requested `wind_speed_unit=kmh`, but the hourly cards and selected-hour summary converted those km/h values to mph and labelled them mph. This directly explained a major apparent mismatch against the daily forecast, which was labelled km/h.
- Corrected hourly cards and selected-hour summary to display the returned km/h values without conversion; updated visible version and service-worker cache key to v14.5.31.
- Added `tests/test_wind_hourly_units_v14_5_31.cjs`.
- This is a verified unit/display correction only. Hourly and daily forecasts still use separate API requests, so request synchronization and real-world forecast differences remain open work. No live API or device verification is claimed.


## 2026-12-31 — v14.5.32 unified weather response
- Re-inspected the staged v14.5.31 source and confirmed the earlier hourly/daily synchronization claim was not yet implemented: `loadWeather`, `loadWindHourly`, and `loadWindForecast` made three separate Open-Meteo requests.
- Replaced those separate requests with one forecast request containing `current`, `hourly`, and `daily` fields, using the same coordinates, automatic local timezone, and km/h units. The hourly and daily panels now render from the same response payload.
- Opening the 7-day panel at the same coordinates reuses the existing combined response instead of making a second request. Newer location requests invalidate older responses before they can overwrite the UI.
- Preserved daily maximum wind/gust and dominant FROM-direction presentation; this does not mean a daily maximum should equal every hourly reading. It ensures both views are drawn from the same model response and unit basis.
- Added static regression coverage plus a runtime VM test confirming one API call supplies current/hourly/daily values and the daily panel reuses that payload.
- Verification: `node run-tests.cjs` — **50/50 checks passed** before the additional runtime test; the added runtime test also passed independently. Final full-suite rerun pending.
- Not verified: live Open-Meteo behaviour, iPhone rendering, or deployed GitHub Pages. No authenticated GitHub repository connection is present in this workspace.

## 2026-12-31 — current official Nova Scotia trail-data references
- Current search confirms the provincial NSTDB Roads, Trails and Rails dataset was updated **May 5, 2026** and is available under the Nova Scotia Open Government Licence. Its metadata describes roads, trails and rail features, but the dataset's contents/scale do not guarantee every informal ATV or woods trail.
- GeoNOVA reported on **November 16, 2026** that updated NSTDB topographic data using 2023/24 aerial photography covers more than 10,000 km² (about 11.5% of provincial map-sheet coverage), including parts of Cumberland, Colchester and Halifax counties.
- The authoritative Nova Scotia Road Network is a complementary road-centreline source; it is not a substitute for a complete recreational-trail inventory.
- Sources: https://data.novascotia.ca/Roads-Driving-and-Transport/Nova-Scotia-Topographic-DataBase-Roads-Trails-and-/4fz9-jce3 ; https://geonova.novascotia.ca/nova-scotia-topographic-data-updates-now-available ; https://data.novascotia.ca/Roads-Driving-and-Transport/Nova-Scotia-Road-Network-NSRN-/484g-adjn

## 2027-01-01 — v14.5.33 hourly forecast null-value correction
- Re-opened and inspected the staged v14.5.32 ZIP in the current workspace. Confirmed the combined current/hourly/daily Open-Meteo request is present in source.
- Found a remaining hourly-data edge case: `Number(null)` evaluates to zero, so absent hourly speed/direction values could be rendered as `0 km/h` and north even though daily values already had an explicit missing-value guard.
- Added `hasForecastNumber()` and applied it to hourly cards, selected-hour summaries, and direction labels. Valid zero wind remains a legitimate numeric value; null/undefined/empty values display as unavailable.
- Updated visible version and service-worker shell cache to v14.5.33; added a runtime regression test for missing and valid values; adjusted existing assertions to the new helper.
- Verification: `node run-tests.cjs` — **52/52 passed**.
- No live API/device test or GitHub deployment was performed. The current workspace has no authenticated GitHub remote; user upload/commit remains required for hosted verification.
