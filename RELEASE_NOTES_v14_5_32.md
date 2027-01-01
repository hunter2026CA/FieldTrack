# FieldTrack v14.5.32 — Unified wind forecast

## Change
FieldTrack now requests current conditions, seven-day hourly wind, and seven-day daily wind in one Open-Meteo forecast response. All three views use the same selected coordinates, automatic timezone, and km/h unit setting.

The hourly wind panel and seven-day daily panel render from that same response. Opening the daily panel for the current forecast location reuses the payload already loaded by the hourly/current-weather request. A request-generation guard prevents a slower response for an older selected location from replacing a newer location's forecast.

## Interpretation
The daily wind number is the model's daily maximum, while each hourly value is a forecast for a specific hour. They are not expected to be identical. The important correction is that both values now come from the same forecast response, coordinate, timezone, and unit basis. Daily dominant direction can also differ from a selected hour's direction because it summarizes the day.

## Validation
- Full automated source regression suite: 51/51 passed.
- Runtime VM test: one API call populates current/hourly/daily data; the daily panel reuses the same response.
- No live API, iPhone/Android, or GitHub Pages deployment test has been performed.

## Other scope
Existing map-first UI, GPS, saved locations, user-drawn boundaries, route tracking, Crown Land and Roads & Trails features remain in the package. This release does not add group chat or shared trail-camera photo uploads.
