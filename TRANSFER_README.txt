FIELDTRACK v14.4.1 — 3D CLOSE-ZOOM RESILIENCE CANDIDATE

Purpose
Fix the 3D map allowing zoom beyond the imagery sources' declared zoom coverage and keep a single missing elevation tile from forcing the whole 3D map back to 2D.

Files
- index.html: updated app build (replace the repository root index.html)
- test_*.cjs: local regression checks (optional to upload; useful to keep in the repository)
- DEVELOPMENT_NOTES.md: change log and verification limits

Suggested GitHub upload
Upload the contents of this ZIP to the repository root and replace the existing index.html when GitHub asks. Keep all existing app files unless they are explicitly replaced by this package. Commit with a message such as: Fix 3D close zoom and preserve terrain fallback.

After publishing
1. Open the GitHub Pages app and choose 3D terrain.
2. Zoom in to the same area that previously showed “Map not available”.
3. Confirm the map stops at zoom 19 rather than zooming farther, and that imagery plus pins/boundaries remain visible.
4. If a DEM tile is unavailable, the 3D map should remain visible and show a warning; zoom out slightly for more complete relief.
5. Confirm the 2D map still works as before.

Verification
15 Node test scripts passed in the model workspace, including the new close-zoom regression test. These are static/mock checks only. No GitHub upload, commit, deployment, live tile check, or iPhone test was performed by this workspace.
