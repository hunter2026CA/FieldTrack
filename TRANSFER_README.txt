FIELDTRACK v14.4.3 — TARGETED 3D OVERLAY PERFORMANCE CANDIDATE

Purpose
Reduce avoidable work in the 3D map when GPS fixes or other hunting data change. Instead of rebuilding every MapLibre GeoJSON source, FieldTrack now updates only the affected source and batches same-frame changes.

Files
- index.html: updated single-file app build (replace the repository root index.html)
- test_*.cjs: local regression checks (keep in the repository if desired)
- DEVELOPMENT_NOTES.md: project scope, decisions, and verification limits

What changed
- GPS location changes update only the current-location source.
- GPS route redraws update only the route source.
- Saved pins, property boundaries, drawing previews, measurement overlays, imported features and ownership features update only their matching sources.
- Updates are coalesced into one animation-frame flush.
- The 3D renderer still performs a full sync when first created or when switching from 2D to 3D. Updates made while 2D is active are held until that handoff.
- The 2D map remains the default and source of truth for saved data.

How to test after upload
1. Open FieldTrack and switch to 3D terrain.
2. Pan and rotate the map, then start GPS tracking if safe to do so.
3. Confirm the current-location marker and route remain visible as the GPS fix changes.
4. Switch to 2D, add or move a saved pin, then switch back to 3D. Confirm the pin and any saved boundary are visible.
5. Compare the 3D map's responsiveness with GPS tracking off and on. This is a real-device check; automated tests do not measure frame rate or battery use.
6. Confirm 2D, elevation colour bands, Crown Land, weather, pins and saved boundaries remain functional.

Upload
Upload the contents of this ZIP to the root of the existing private repository hunter2026CA/FieldTrack, replacing index.html. Commit with a message such as: Reduce 3D map overlay update work.

Verification limits
The Node checks exercise the actual source-update scheduler with mocked MapLibre sources and animation frames, and run existing regression checks. They do not prove live tile delivery, real Safari rendering, iPhone frame rate, GPU load, battery use, or deployment. This package has not been uploaded, committed, or deployed by this workspace.

Free-app note
This remains a browser prototype. Public map/weather services have usage terms and limits; a sustainable no-monthly-subscription architecture and future native-app costs have not yet been validated.
