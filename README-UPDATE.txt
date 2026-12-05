FIELDTRACK v14.5.1 — AUTOMATIC MAP FOLLOW

What changed
- Added a Follow: On/Off control to the map tools.
- Pressing My location now enables Follow automatically after the first GPS fix.
- While Follow is on, each live GPS update recentres the active 2D or 3D map.
- Turning Follow off leaves the map free to pan and zoom; GPS updates and the green location dot continue.
- Stopping live location turns Follow off.

Publish
1. Extract this ZIP.
2. In hunter2026CA/FieldTrack, replace the repository-root index.html with this ft_work/index.html.
3. Commit and allow GitHub Pages to update.
4. On the phone, tap My location and confirm Follow: On. Walk a short distance; the map should stay centred. Tap Follow: Off and pan to confirm it stays put.

Limitations
- GPS and map tiles still need browser location permission and network access as applicable.
- This update is a prototype change, not a native-app or offline-map release.
- No GitHub commit or deployment was made from this workspace.


FIELDTRACK v14.5.2 — LIVE DRAG-TO-MEASURE
1. Replace the repository-root index.html with this package's index.html.
2. Commit the change in GitHub.
3. Open FieldTrack, tap Measure distance, then press and drag on the map.
4. Yardage updates live while dragging; release to keep the dashed measurement line.
5. The map returns to normal panning after release.

This package has local source-level regression checks only. Test touch interaction on the iPhone after publishing.
