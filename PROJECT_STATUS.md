# FieldTrack project status

## Current working package
- v14.5.2 — Live drag-to-measure (prepared 2026-12-04; not deployed)
- v14.5.1 — Automatic map follow (prepared 2026-12-04; user reports committed)
- Previous user-committed version reported: v14.5.1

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
