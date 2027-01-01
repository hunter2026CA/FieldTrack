# FieldTrack project status — v15.0.0

## Current package
- v15.0.0 source package built from the user's saved v14.6.0 archive.
- Home-first entry, Supabase email/password auth, group creation/listing, add registered hunter by display name, group message read/write and Realtime subscription are wired.
- Signed-in data sync is wired for stands, waypoints, user-drawn property boundary and GPS route, using the existing owner-scoped RLS tables.
- Existing map, GPS, weather/wind, trail overlay, harvest journal, and map tools retained.

## Verification
- ZIP source baseline integrity checked before editing.
- Inline application JavaScript syntax check passed.
- `node run-tests.cjs`: **53/53 source-level regression checks passed** after updating the release assertions and adding v15.0 account/group/cloud-sync checks.
- Service worker cache bumped to v15.0.0 and Supabase client CDN added to precached library assets.
- These checks do not prove a live Supabase login, RLS enforcement, two-account chat delivery, or GitHub Pages/iPhone behavior. Those require deployment and a two-account smoke test.

## Known limitations
- No authenticated GitHub write access is available; no push or deployment was performed.
- Group member addition is by exact registered display name and immediately adds the member. Email/push invite delivery and invite-token acceptance are not included.
- Harvest records and photos remain local to the device and should be backed up with the existing export feature; no harvest table/storage bucket exists in the installed database foundation.
- Province/territory switching, nationwide regulations, new licensed trail datasets, and broader map-provider integration remain separate work.
- Offline basemap imagery is not included. Network is required for satellite tiles, weather, trail services, auth, and realtime messaging.

## Current baseline
- Source baseline: saved v14.6.0 ZIP.
- New package label: v15.0.0.
- GitHub deployment remains user-operated.
