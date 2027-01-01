# FieldTrack current status

- Current package: **v15.0.1**.
- Baseline retained from v14.6.0.
- v15.0.1 corrects the Supabase group-message column, adds registered-hunter group membership UI, and adds account-scoped cloud restore/sync for stands, waypoints, user boundary and current GPS track.
- Automated source-level suite: **53/53 passed**. This is not live backend or device verification.
- Supabase project and initial database foundation were created by the user. Client uses only the publishable key; no service-role key is embedded.
- No GitHub write access is available in this workspace. User must upload/commit package and test on deployed HTTPS site.

Outstanding: two-account live auth/RLS/realtime testing; email/push invitations; harvest cloud table/storage; Canada-wide province and official regulation datasets; more licensed trail/map sources; offline basemap support subject to terms; provider-cost review.

Current package: FieldTrack v15.0.3. Home navigation and multi-point yardage tool added. v15.0.3 moves yardage into a dedicated map mode with a plus-to-lock workflow and live yardage labels on the line; real-device testing is still required.
