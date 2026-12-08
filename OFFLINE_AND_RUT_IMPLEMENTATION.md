# FieldTrack next-feature engineering brief

Prepared: 2026-12-07 08:15 America/Halifax
Baseline inspected: `index.html` from the v14.5.3 ZIP supplied in this conversation.

## Verified baseline

- The current source is a single-page GitHub Pages prototype using Leaflet 1.9.4 for the 2D map and MapLibre GL JS 5.6.2 for 3D.
- The source already includes GPS watch/route tracking, saved locations, user-drawn/imported GeoJSON boundaries, Nova Scotia Crown Land display, elevation, wind/current weather, seven-day wind forecast, and drag-to-measure with an on-map yardage label.
- `node run-tests.cjs`: **26/26 checks passed** on 2026-12-07.
- The test suite is source-level regression validation only; it does not prove iPhone GPS behavior, offline operation, data licensing, or live service availability.

## Critical offline-map architecture finding

The present app is browser-based. MapLibre GL JS does **not** provide the native offline-region download API available in MapLibre Native. A web implementation can cache app files and selected network responses using a service worker/Cache API, but that is not equivalent to a robust, user-managed offline map pack. Safari storage is quota-limited and may evict website data. Therefore do not label ordinary browser tile caching as guaranteed offline maps.

### Recommended staged approach

1. **PWA shell first (web prototype):** add a service worker to cache the app shell and explicitly versioned local assets. Keep GPS, stands, waypoints, tracks, and boundaries in durable local storage with export/backup. Show an explicit offline status.
2. **Map tiles only after provider clearance:** choose a tile source whose terms expressly permit bulk/offline downloads, define zoom limits and a region-size cap, then implement bounded tile-pack downloads and integrity checks. Do not bulk-download public demo tiles or assume a free endpoint permits it.
3. **Reliable downloadable regions for the standalone app:** when moving beyond GitHub Pages, use a native MapLibre SDK/runtime with its offline-region manager. Reuse the existing GeoJSON data model and map styling where practical.
4. **Field validation:** download a small test region on iPhone, enable airplane mode, cold-start the app, verify map tiles + saved pins + GPS track, then test storage-pressure/eviction and a partially failed download.

### Offline acceptance criteria

- User chooses a named rectangular/polygon region and zoom range; app estimates storage before download.
- Download shows progress, pause/resume, failure state, and delete controls.
- Region is marked **Ready** only after all required style, glyph, sprite, and tile resources are verified.
- In airplane mode after a cold restart: cached base map renders, GPS position updates, new pins/stands/boundaries save locally, and track recording continues.
- Missing/evicted resources produce a clear warning; app never claims the region is fully offline when it is not.
- Online sync/export is deferred safely; no user-created hunting data is lost when network returns.

## Rut-map data requirements

The agreed Nova Scotia scope is two independent toggles only: Whitetail Deer and Moose. Mule deer, blacktail deer and elk are explicitly excluded. No trustworthy, licensed, geographically complete rut-timing layer has yet been selected. A toggle without actual source data would be a misleading fake feature.

Before implementation, each species layer needs: source/provider, geographic coverage (Nova Scotia/Canada/North America), definition of the mapped value (observed activity, forecast peak, or general breeding-season window), year/season validity, update cadence, attribution, redistribution/offline rights, and a way to represent uncertainty. Prefer an honest coarse seasonal forecast with source/date and uncertainty over invented parcel-level precision.

### Rut overlay acceptance criteria

- Two independent switches (Whitetail Deer and Moose); each only changes its own map source/layer.
- Legend identifies species, meaning, season/year, source, and uncertainty.
- No layer is shown as current if its data is stale or outside its geographic coverage.
- Turning a layer off removes it from both 2D and 3D; changing map mode preserves each switch state.
- No claim of exact deer location or guaranteed movement.

## Data and licensing notes

- Nova Scotia's Crown Land dataset is published as open data under the Open Government Licence – Nova Scotia; its metadata says the dataset is updated monthly. Preserve source attribution and show its last-updated date. This does not grant rights to unrelated basemap tiles.
- Nova Scotia property-record parcel data is not a free substitute: the provincial DataLocator describes digital property mapping as a purchase/requested service. Keep paid parcel/PID lookup out of the free-first prototype, consistent with the agreed scope.

## Next implementation order

1. Correct/verify map-follow on the user's deployed iPhone build while preserving v14.5.3 measurement.
2. Add the PWA shell and offline GPS/user-data behavior (not tile downloads yet).
3. Select and document an offline-permitted basemap provider before implementing region tile packs.
4. Select a licensed rut data source before adding the four functional species overlays.

## Current blocker

No authenticated GitHub write access is available in this workspace, and no tile-provider/offline redistribution decision or rut-data provider has been approved. The supplied ZIP is sufficient for local code work and regression tests, but deployment still requires the user to upload/commit a tested ZIP or provide an authorized repository workflow. Do not claim an update has been deployed.


## v14.5.4 implementation note
The PWA app-shell foundation is now present in the project: manifest, icon, service worker, online/offline status, and runtime caching for the external map JavaScript/CSS libraries. Basemap tiles and weather remain network-only by design. The app therefore has not yet achieved dependable offline map operation or downloadable offline regions.
