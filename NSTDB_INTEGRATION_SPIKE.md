# NSTDB Roads & Trails integration — v14.5.29

## Confirmed live service metadata

Official service:
`https://nsgiwa.novascotia.ca/arcgis/rest/services/BASE/BASE_NSTDB_10k_Roads_UT83/MapServer`

The MapServer root identifies these child layers:
- 7 — Highways
- 8 — Roads (feature descriptions include TRACK and TRAIL classes)
- 10 — Non Vehicle Features

The service supports dynamic map export and advertises JSON, geoJSON and PBF query formats. Its map spatial reference is UTM/NAD83 (WKID 2038 / 2961). Layer 8 metadata specifies a minimum scale of 1:150,000, so it is not expected to draw at every zoom level.

## Implemented in v14.5.29

The Leaflet map already loads Esri Leaflet 3.0.15. The Roads & Trails toggle now adds/removes an `L.esri.dynamicMapLayer` using visible layers `[7,8,10]`, alongside the existing OpenStreetMap GeoJSON overlay. Provincial layer loading, success, and error status messages are wired. An NSTDB error does not remove the OSM overlay.

## Remaining verification

- Confirm actual image rendering and CORS on GitHub Pages and iPhone Safari.
- Compare the same known rural locations at several zoom levels; note the official Roads layer scale threshold.
- Confirm visual distinction and attribution are readable on satellite imagery.
- Measure load time and service reliability before considering additional layers or vector-tile conversion.

No assertion is made that all informal trails, private forestry roads, or cutlines are present or legally accessible. NSTDB and OSM coverage differ by geography and scale.
