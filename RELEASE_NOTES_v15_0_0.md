# FieldTrack v15.0.0 — connected hunter accounts and private groups

## Implemented in this package
- Home-first entry screen retained, with real Supabase email/password registration, sign-in, session restoration, and sign-out.
- Group creation using `hunting_groups`; the existing database trigger is expected to add the creator as owner.
- Group list is built from the signed-in hunter's `group_members` rows, then fetches only those group records.
- Existing registered hunters can be added to an open group by exact display name through `profiles` and `group_members` (group admin RLS applies). This is an in-app add, not an email/push notification.
- Group messages read/write the existing `group_messages.message` column and subscribe to Supabase Realtime INSERT events.
- Signed-in hunter's own `hunting_stands`, `waypoints`, `property_boundaries`, and `gps_tracks` are synchronized using the existing owner-scoped RLS tables.
- Local browser copies remain in place; cloud sync is additional. Harvest journal/photos are still device-local and retain their existing export/restore backup.
- Supabase JavaScript client is included in the service-worker library cache. Network access is required for account and group features.

## Not included / not verified
- No GitHub push or deployment was performed; the user must upload/commit the package.
- No live Supabase account could be created or tested from this build workspace. The app-side calls are wired and source-tested, but live authentication, RLS, realtime delivery, and data round-trip must be confirmed on the deployed site with two separate accounts.
- Adding a hunter by display name adds that account immediately; there is no email invitation delivery, invite-token acceptance flow, or push notification.
- Harvest journal/photo cloud sync is not implemented because the existing database foundation has no harvest table/storage bucket.
- Province/territory selector, nationwide hunting regulation datasets, additional licensed trail coverage, and any new map imagery/data-provider contracts are not implemented by this release.
- Map tiles, satellite imagery, weather, and trail data still require internet and remain subject to their source coverage/licensing.

## Safety / privacy notes
- Only the Supabase publishable client key is embedded. No service-role key or database password is included.
- All user data writes are performed as the signed-in user and rely on the database RLS policies already installed in the user's Supabase project. Do not disable RLS.
