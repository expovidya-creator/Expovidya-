# ExpoVidya Admin Dashboard — database & security package (FINAL)

Branch: admin-dashboard-db (GitHub: expovidya-creator/expovidya-). NOT applied to the live project yet.

Read in this order:
1. docs/admin-dashboard/PRODUCTION-RUNBOOK.md      — exact production steps (YOU vs CLAUDE)
2. docs/admin-dashboard/DATABASE-SECURITY-REVIEW.md — final security report, risks (§9), GO/NO-GO (§10)
3. docs/admin-dashboard/SECURITY-TEST-GUIDE.md      — what the tests prove / don't prove
4. docs/admin-dashboard/SECURITY-TEST-CATALOGUE.md  — every check by number
5. docs/admin-dashboard/CLARIFICATIONS-REV4.md      — Viewer, rollback history, concurrency on Supabase

Production SQL (apply in this order):
- supabase/migrations/20261206120000_admin_foundation.sql
- supabase/migrations/20261206120100_content_tables.sql
- supabase/migrations/20261206120200_doubts_and_subscriptions.sql
- supabase/migrations/20261206120300_storage_and_admin_functions.sql
Manual:
- supabase/manual/bootstrap_owner.sql          (YOU run once in the SQL Editor, runbook Phase 4)
- supabase/manual/rollback_admin_dashboard.sql (only if needed, applied as a new forward migration)
Tests (DISPOSABLE databases only — never the real project):
- supabase/tests/*  (database checks, real end-to-end, concurrency, stand-in schema)

Final results: 201/201 database checks · 103/103 real end-to-end · 8/8 concurrency on Supabase · 3/3 locally.
Fingerprints: supabase/CHECKSUMS.md5
