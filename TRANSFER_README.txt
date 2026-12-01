FIELDTRACK v14.4.2 — ELEVATION COLOUR VISIBILITY CANDIDATE

Purpose
Strengthen the elevation-colour overlay after the v14.4.1 screen check showed no visible colour change. Put the five colour/range entries in the main Map legend, make the overlay more opaque, rename the map selector so it clearly says “Elevation colour bands”, and show whether terrain tiles load or fail.

Files
- index.html: updated single-file app build (replace the repository root index.html)
- test_*.cjs: local regression checks (keep in the repository if desired)
- DEVELOPMENT_NOTES.md: project scope, decisions, and verification limits

How to test after upload
1. Open FieldTrack and choose Land from the bottom navigation.
2. Under Map & terrain, set the 2D base map to “Elevation colour bands”.
3. The road map should remain visible under stronger blue/green/yellow/orange/red filled bands. Open Map legend in the Land panel to see the same colours and metre ranges.
4. Watch the elevation status message. It should report loaded tiles, or explain if some/all tiles failed. If tiles fail, check the internet connection, switch to Road map, then select Elevation colour bands again to retry.
5. Tap a clear point on the 2D map (not while drawing a boundary, measuring, or adding a saved pin). A marker should appear and the Elevation inspection card should show coordinates and estimated metres.
6. Confirm Road map, Satellite imagery, saved pins, property boundaries, Crown Land, and the 3D terrain toggle still work.

Upload
Upload the contents of this ZIP to the root of the existing private repository hunter2026CA/FieldTrack, replacing index.html. Commit with a message such as: Improve elevation colour visibility and legend.

Verification limits
The Node checks validate code structure, the actual Terrarium decoder/band thresholds, matching legend colours, and mocked/static feature wiring. They do not prove that AWS tile requests succeed in Safari, that the colours render on an iPhone, or that GitHub Pages has deployed the change. This package has not been uploaded, committed, or deployed by this workspace.
