# Roads & Trails overlay — v14.5.25 implementation note

## Implemented in the v14.5.22 source baseline
- Added an independent **Highlight roads & trails** checkbox to Map & terrain.
- Preference persists locally as `fieldtrack-roads-trails`.
- Overlay is shown only on the 2D satellite basemap; changing to street/topographic map hides it without clearing the preference.
- Orange GeoJSON linework is loaded from the OpenStreetMap Overpass API for the current map bounds.
- Requested OSM highway classes include major/minor roads, `service`, `track`, `path`, `footway`, `bridleway`, `cycleway`, and `steps`; this captures mapped forestry/access and recreational routes beyond government-maintained roads.
- Requests are debounced after map movement and previous in-flight requests are aborted. Zoom 11+ is required to avoid oversized regional queries.
- Status text reports loaded feature count and explicitly warns that coverage depends on community mapping.

## Important limitations
- This is a data overlay, not proof that a route exists on the ground or that public access is legal. Always verify landowner permission, closures, and applicable rules.
- Unmapped or private tracks will not appear. OSM coverage is uneven, especially for informal woods roads.
- The overlay currently targets the 2D satellite map. It is not yet synchronized into the 3D MapLibre renderer.
- Overpass is a community-operated query service, not a guaranteed uptime/production SLA. Requests require connectivity; the overlay is not offline-cached. If the endpoint is busy or unavailable, the map remains usable and the status reports the failure.
- OpenStreetMap data is © OpenStreetMap contributors and is available under the Open Database License; retain attribution when distributing.

## Verification
- Added `tests/test_roads_trails_overlay_v14_5_23.cjs`.
- Full project test runner: 41/41 checks passed after integration.
- This is a local build artifact only; it has not been deployed to GitHub Pages.


## v14.5.25 endpoint correction

The interactive layer now queries `overpass.private.coffee`, whose operator documents the endpoint for project use, instead of the overloaded FOSSGIS endpoint whose current guidance discourages read-only app/website use. OSM attribution is retained. This is not proof of service uptime, browser CORS success, or complete local trail coverage; live iPhone verification remains necessary.
