# FieldTrack Roads & Trails — source and reliability update (v14.5.28)

## Verified public data source

The Government of Nova Scotia's NSTDB Roads, Trails and Rails Break Line Layer is a major additional candidate. Open Data Nova Scotia reports 41,052 line features (dataset page last updated May 5, 2026), tags include road, trail and track, and the licence is the Nova Scotia Open Government Licence. The official page exposes a GeoJSON resource and links to the GeoNova map service.

- Dataset: https://data.novascotia.ca/Roads-Driving-and-Transport/Nova-Scotia-Topographic-DataBase-Roads-Trails-and-/845c-gbqt
- GeoJSON resource: https://data.novascotia.ca/api/geospatial/845c-gbqt
- GeoNova map service: https://nsgiwa.novascotia.ca/arcgis/rest/services/BASE/BASE_NSTDB_10k_Roads_UT83/MapServer
- Licence: Nova Scotia Open Government Licence.

## v14.5.28 implemented

- Retains the existing OpenStreetMap query and attribution.
- Adds a second Overpass endpoint as a sequential fallback.
- Removes abort-on-pan behaviour; older requests may finish and populate cache but cannot overwrite the newest viewport.
- Deduplicates concurrent requests for the same viewport.
- Adds a bounded 40-viewport in-memory cache.
- Keeps existing visible trail lines if both services fail.
- Hourly wind cards and selected-hour detail already render 16-point compass abbreviations; preserved and regression-tested.

## Not yet implemented / limitations

NSTDB is verified as a suitable licensed public source, but it is not yet wired into the live map. Before integration, inspect its actual feature-code table and geometry response, then choose a low-bandwidth delivery design (prefer map-service tiles or viewport-filtered GeoJSON, not downloading the entire province repeatedly). Do not claim this update adds NSTDB trail coverage.

Neither public dataset guarantees every private woods path or informal ATV track. Map visibility is not permission to access or hunt on a property.
