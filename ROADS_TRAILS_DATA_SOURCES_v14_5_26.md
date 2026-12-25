# Roads & Trails source expansion research — 2026-12-24

## Verified additional Nova Scotia source

The Government of Nova Scotia publishes the Nova Scotia Topographic Database (NSTDB) Roads, Trails and Rails line layer. The dataset description says it is updated from aerial photography and field-collected GPS, with field inspections verifying road types. The dataset is tagged for road, trail, railroad, bridge, culvert, ferry crossing, foot bridge, ramp, track and tunnel. It is under the Nova Scotia Open Government Licence.

- Open Data catalogue: https://data.novascotia.ca/Roads-Driving-and-Transport/Nova-Scotia-Topographic-DataBase-Roads-Trails-and-/gywn-246n
- GeoJSON resource: https://data.novascotia.ca/api/geospatial/62ap-bhwk?
- GeoNOVA MapServer: https://nsgiwa.novascotia.ca/arcgis/rest/services/BASE/BASE_NSTDB_10k_Roads_UT83/MapServer
- Catalogue last updated: 2026-05-05 (checked 2026-12-24)

## Integration decision

Treat NSTDB as a second, independent provincial source alongside OpenStreetMap, not as a replacement. Before enabling it in the app, inspect the MapServer layer list/geometry and confirm whether its line layer exposes the same road/trail features and supports viewport-filtered queries. If using the GeoJSON download, do not fetch the full province on every map movement; stage/process it into bounded regional vector tiles or use the service's spatial query capability. Preserve source attribution and source-specific feature metadata.

## Important coverage caveat

NSTDB is a substantial authoritative addition, but it does not prove that every informal ATV path, hunting trail, cutline, or private access track is mapped. HuntScout's published materials describe its map layers and government-data approach but do not disclose a specific trail-data provider or guarantee a trail inventory. Do not copy its proprietary data or imply that visible lines are legally accessible.

## Sources checked

- Government of Nova Scotia Open Data listing: https://data.novascotia.ca/Roads-Driving-and-Transport/Nova-Scotia-Topographic-DataBase-Roads-Trails-and-/gywn-246n
- Open Canada listing for NSTDB line layer: https://open.canada.ca/data/en/dataset/cb246f8b-2806-82d1-c8e8-a364b6b61dbe
- HuntScout Google Play listing: https://play.google.com/store/apps/details?id=com.huntscout
