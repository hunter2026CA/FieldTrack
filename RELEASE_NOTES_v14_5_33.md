# FieldTrack v14.5.33 — hourly forecast missing-value handling

Date: 2027-01-01

## Change

- Added a shared numeric-value guard for hourly wind speed and direction.
- Missing Open-Meteo values (`null`, `undefined`, or empty strings) now remain unavailable instead of being coerced by JavaScript's `Number(null) === 0` into a false `0 km/h` reading or a false north wind direction.
- Applied the same guard to selected-hour summaries and compass-direction labels, while preserving valid numeric zero values.
- Updated the visible build label and service-worker shell cache key to v14.5.33.

## Verification

- Added `tests/test_hourly_wind_missing_values_v14_5_33.cjs` with runtime checks for missing speed/direction and valid readings.
- `node run-tests.cjs`: **52/52 passed**.
- These are local automated/source-level checks. Live Open-Meteo data, physical iPhone behaviour, and GitHub Pages deployment remain unverified.

## Scope

No group chat or shared trail-camera photo uploads. Existing map, GPS, saved locations, user-drawn boundaries, trail overlays, and combined current/hourly/daily weather flow are retained.
