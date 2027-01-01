# Supabase v15.0.0 deployment and verification

The existing `FIELDTRACK 15.0 DATABASE FOUNDATION` SQL is expected to be installed already. This package uses these existing table columns:

- `profiles`: `id`, `display_name`
- `hunting_groups`: `id`, `name`, `created_by`, `created_at`
- `group_members`: `group_id`, `user_id`, `role`
- `group_messages`: `id`, `group_id`, `sender_id`, `message`, `created_at`
- `hunting_stands`: `id`, `user_id`, `name`, `latitude`, `longitude`, `notes`, `created_at`
- `waypoints`: same location fields plus `waypoint_type`
- `property_boundaries`: `id`, `user_id`, `name`, `boundary_geojson`, `created_at`
- `gps_tracks`: `id`, `user_id`, `name`, `route_points`, `started_at`, `ended_at`, `created_at`

## Deployment
1. Upload the contents of this ZIP to the root of the existing `hunter2026CA/FieldTrack` repository, replacing the old files, then commit.
2. Open the GitHub Pages app over HTTPS and reload it. The account service needs internet access.
3. In Supabase Authentication, keep email/password enabled. If email confirmation is enabled, complete the confirmation link before signing in.
4. Do not expose a service-role key in the website. The package uses the publishable key only.

## Two-account smoke test
1. Create account A and account B using two separate email addresses/devices or private browser sessions.
2. Sign in as A; create a stand, waypoint, boundary and GPS route. Confirm the account panel reports private sync completed.
3. Sign out as A and sign in as B. Confirm A's stands, waypoints, boundary and route are not visible to B.
4. Sign in as A; create a group. Add B by B's exact registered display name.
5. Open the group on both accounts. Send a message from A and confirm it appears on B without refreshing; reply from B and confirm it appears on A.
6. Sign out and back in as A; confirm the group and messages remain.

If any step fails, capture the exact on-screen error. Do not loosen or disable RLS as a workaround.
