# FieldTrack v14.5.30 — persistent regional trail cache

## Implemented
- Normalizes nearby map viewports to a reusable 0.01-degree regional cache key. The requested OSM area is expanded outward to the normalized cell bounds so a cached response covers other viewports sharing that cell.
- Adds an IndexedDB cache that survives reloads and browser restarts on the same device.
- Reuses saved trail areas for up to seven days; bounds persistent storage to the 150 most recently saved areas.
- Keeps the existing 40-entry in-memory cache and in-flight request de-duplication.
- Keeps the sequential Overpass fallback and the official Nova Scotia NSTDB dynamic map layer.
- Preserves the latest-request guard so a slow response from an earlier pan cannot replace the current viewport.
- Updates the service-worker shell cache name so GitHub Pages clients fetch the new app shell.

## Verification
- Added `tests/test_roads_trails_persistent_cache_v14_5_30.cjs`.
- Full project regression suite: 48/48 checks passed on 2026-12-28.
- This verifies source-level behavior and regression assertions only. It does not prove live Overpass uptime, field coverage, storage availability on every browser, iPhone/Android rendering, or deployed GitHub Pages behavior.

## Known limits
- First visit to an area still requires a network request.
- Trail completeness depends on the underlying OSM/NSTDB data and the visibility/scale of the provincial map service. This cache improves repeat loading, not missing source data.
- Browser storage may be evicted by the operating system/browser; it is an acceleration cache, not a user backup.
- The current package is not deployed. The user must upload/commit it to GitHub Pages for real-device verification.
