# FieldTrack v14.5.27 — Multi-source Roads & Trails

## Roads & Trails
- Retained OpenStreetMap/Overpass as one source, including endpoint failover and viewport-based requests.
- Added a second independent source: the Nova Scotia Topographic Database Roads, Trails and Rails Break Line GeoJSON endpoint (`845c-gbqt`). The provincial dataset reports 41,052 line features and is published under the Nova Scotia Open Government Licence.
- Requests only the current regional/viewport bounding box from the provincial source, rather than downloading the entire provincial dataset to a phone.
- Merges provincial and OSM features into the same orange overlay and keeps source attribution in feature tooltips.
- Adds stable geometry-based IDs to provincial features to reduce duplicate display when adjacent viewports overlap.
- Upgraded local cache key to v3 so mixed-source cached data is kept separate from the previous OSM-only cache.
- Preserves the all-zoom loading behavior and map-pan refresh.

## Important limitations
- The provincial NSTDB layer is a roads/trails/rails topographic dataset, not a verified inventory of every ATV or legally accessible hunting trail.
- The provincial API query and iPhone rendering have not been live-tested from this offline build environment. The new source fails independently: if it is unavailable, the existing OSM source remains available.
- ATVANS/SANS trail layers and commercial trail datasets still require a permitted data feed, export, or partnership; they are not represented as integrated in this release.
- A mapped line does not establish public access or permission to travel.

## Validation
- Multi-source integration regression test added.
- Existing focused trail, cache, hourly-wind, and syntax checks run for this release; live API response and on-device behavior remain to be confirmed after deployment.
