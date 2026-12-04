# FieldTrack project status

## Current working package
- v14.5.1 — Automatic map follow (prepared 2026-12-04; not deployed)
- Previous user-committed version reported: v14.5.0

## v14.5.1 change
- Follow: On/Off control on map toolbar.
- My location enables follow by default after GPS fix.
- GPS updates keep 2D or 3D map centred while follow is on.
- Follow off permits free pan/zoom while GPS marker continues updating.
- Stopping live location turns follow off.

## Agreed scope
Map-first hunting prototype; GPS and route tracking; saved stands/pins; user-drawn boundaries; free-data-first Crown Land and weather where licensing/availability permit. Exclude group chat and shared trail-camera uploads. Do not promise zero operating cost until map/data/API licensing and hosting costs are validated.

## Publish status / blocker
No authenticated GitHub write access is available in this workspace. User action required: replace the repository-root `index.html` with the one in this package and commit it in GitHub. Then test Follow On/Off on the iPhone.

## Validation
Run `node run-tests.cjs` from this directory. This is local source-level regression validation, not a live iPhone GPS test.
