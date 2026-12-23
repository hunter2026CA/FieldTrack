# Roads & Trails coverage improvement — v14.5.25

## Changes
- Expanded the Overpass query to include additional mapped way classes (`living_street`, `pedestrian`), lifecycle-tagged `abandoned:highway` and `disused:highway` tracks/paths, and mapped forestry cutlines (`man_made=cutline` with section/loggingmachine/firebreak classification).
- Increased query timeout from 20 to 45 seconds for larger rural areas.
- Increased bounding-box precision from 3 to 5 decimal places to reduce inward rounding at the visible map edge, which could omit ways close to viewport boundaries.
- Annotated returned features as mapped routes, legacy routes, or forestry cutlines so styling can be differentiated later.

## Limits and safety
This improves retrieval of features already mapped in OpenStreetMap; it cannot create missing trails. `highway=path` may represent pedestrian or other non-motorized access, and `man_made=cutline` is a forestry corridor, not proof of a usable trail or legal public access. FieldTrack must not imply access permission. Informal/unmapped trails still require another data source or user-added waypoints/tracks.

## Verification
A focused regression test checks the expanded query classes, lifecycle tags, forestry cutlines, timeout and bbox precision. Full project test suite results are recorded in `DEVELOPMENT_NOTES.md`. Live Overpass response and iPhone rendering have not been verified from this workspace.
