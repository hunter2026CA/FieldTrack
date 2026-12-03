# FieldTrack project checkpoint — 2026-12-03

## v14.4.8 property lines + PID work

- Updated the Land-tab control to explicitly request property lines plus on-map PID labels. The prepared Leaflet/Esri dynamic-map-layer integration now targets the official Nova Scotia NSPRD Web Mercator service variant whose layer metadata advertises PID labels and a PID attribute field.
- The integration is deliberately hard-disabled (`PROPERTY_PARCEL_MAP_AUTHORIZED=false`) pending written GeoNOVA confirmation of the restricted map-service licence for FieldTrack. The control explains the blocker instead of silently failing or displaying unlicensed data.
- Added links to the official labelled parcel map service and its parcel-layer metadata. Retained the non-survey / no-access-guarantee disclaimer. No owner names are shown.
- Added focused regression checks for PID-label intent, official PID field metadata, and the authorization gate.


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

- v14.4.8: all 22 regression tests passed after updating version-specific assertions; extracted inline application JavaScript passed `node --check`.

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
