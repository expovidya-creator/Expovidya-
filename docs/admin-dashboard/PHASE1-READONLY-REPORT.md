# Phase 1 — read-only check of the real ExpoVidya project

**Date:** 6 December 2026, 13:07 UTC · **Project:** `expovidya` (bplcotcjkgxgyzbozukb, Mumbai, Postgres 17) · **Approval:** "Approved: read-only check"
**Nothing was changed on the real project.** Only reads (SELECT queries and listings) were used.

## 1.1 Does the real project match what was tested?

| Item | Real project | Matches the tests? |
|---|---|---|
| Status | ACTIVE_HEALTHY, Postgres 17 | ✓ (test project is also Postgres 17) |
| Tables | `profiles`, `user_data` only (same columns) | ✓ |
| Row security (RLS) | on for both | ✓ |
| Student rules | the same 6 rules, limited to signed-in users (`to authenticated`) | ✓, slightly stricter than my first copy (now tested exactly) |
| Sign-up trigger | `on_auth_user_created` → `handle_new_user()` | ✓ |
| Sign-up function callable from the API? | **No** (execute removed for visitors and signed-in users) | ✓, so the earlier risk #3 does not apply |
| Foreign keys | both "on delete cascade" to `auth.users` | ✓ |
| Migration history | 1 entry: `20261202054846 init_profiles_and_user_data` | ✓ |
| Name clashes with the new objects | none (no `private` schema, no tables, types or functions with the new names) | ✓ |
| Storage | no buckets, no storage rules | ✓ |
| 2-step support tables | `auth.sessions` (with `aal`) and `auth.mfa_factors` present | ✓ |
| Extensions | plpgsql, pg_stat_statements, uuid-ossp, pgcrypto, supabase_vault | ✓ (nothing extra needed) |
| Security Advisor | only "Leaked password protection disabled" | ✓ as expected |
| Existing tables: TRUNCATE for API roles | yes on `profiles` and `user_data` (pre-existing, not reachable via the web API) | known: remaining risk #16, untouched as agreed |

## 1.2 Git now matches the real history
The text of `init_profiles_and_user_data` was read from the migration history and saved as
`supabase/migrations/20261202054846_init_profiles_and_user_data.sql` (md5 `0cfe05011989abfc7b7ab33645866891`).
The test stand-in is now an exact copy of it.

## 1.3 Re-test with the exact real setup (disposable project only)
The disposable project was rebuilt with this exact live migration, then the final 4 migrations were applied twice:
- Database checks: **201 / 201** (200 + read-only check)
- Real end-to-end checks: **103 / 103**
- Owner concurrency on Supabase (two real connections): **8 / 8** (lock present afterwards)

## 1.4 Baseline to compare after applying (numbers only, no personal data)
| Measure | Value |
|---|---|
| Taken at | 2026-12-06 13:07:13 UTC |
| Accounts (`auth.users`) | 3 |
| Profiles | 3 |
| Progress rows (`user_data`) | 19 |
| Progress fingerprint (md5) | `eefc7252dd2c28b4e90fea8acb477739` |
| Profiles fingerprint (md5) | `cf022fd06e2425b15d295e66d0912b85` |

These numbers can legitimately change if a student signs up or studies before Phase 3. In that case I take a fresh baseline right before applying.

## Result
**GO for Phase 2 (your backup), then Phase 3 (apply), after your approval phrase.**
