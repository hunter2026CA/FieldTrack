# FieldTrack v14.5.26

## Roads & Trails
- Removed the zoom-11 minimum; the overlay can request data at every satellite-map zoom level.
- Uses zoom-aware request bounds: wide zooms request a manageable regional area around the map centre, while closer zooms use the visible map bounds. Pan to load adjoining areas at wide zoom.
- Added endpoint failover across three Overpass services, with a per-endpoint timeout.
- Requests no longer abort merely because the user pans; useful loaded segments are merged and retained.
- Added a seven-day local cache for successful area responses and restore cached trail segments when the app starts.
- Includes mapped minor roads, tracks, paths, cycle/bridle/foot routes, abandoned/disused routes, and mapped forestry cutlines.
- Kept OpenStreetMap attribution and visible service-failure messaging.

## Hourly wind
- Hourly forecast cards and selected-hour detail now show 16-point compass abbreviations (for example SW, NNW, E) rather than degree values.
- Current wind direction field also shows the compass abbreviation. Wind speed remains a separate value.

## Important coverage limitation
FieldTrack can only display routes present in the underlying map datasets. This update improves request reliability and the range of mapped route classes, but it cannot reveal a trail that has never been mapped or included in an available dataset. At wide zoom, requests are intentionally regional around the map centre to avoid overwhelming public map-data services; pan across the area to load neighboring regions. This is not a guarantee of HuntScout-equivalent coverage.

## Validation performed
- Seven focused regression checks passed, including trail loading/cache/endpoint behavior, hourly wind labels, selected-hour behavior, compass handling, and visible version.
- All four inline JavaScript blocks passed Node syntax checks.
- The full legacy test suite was not used as a release gate because several existing tests still assert older version-specific or superseded behavior.
