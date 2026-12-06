# Production apply report — ExpoVidya admin database (Phase 3)

**Date:** 6 December 2026 · **Project:** `expovidya` (bplcotcjkgxgyzbozukb) · **Approval:** "Approved: apply migrations" (after "site OK" for step 3.2)

## Applied (each recorded in Supabase's migration history)
| Order | Recorded version | Name | File (renamed to match) |
|---|---|---|---|
| 1 | 20261206131741 | admin_foundation | `supabase/migrations/20261206131741_admin_foundation.sql` |
| 2 | 20261206132742 | content_tables | `supabase/migrations/20261206132742_content_tables.sql` |
| 3 | 20261206132945 | doubts_and_subscriptions | `supabase/migrations/20261206132945_doubts_and_subscriptions.sql` |
| 4 | 20261206133047 | storage_and_admin_functions | `supabase/migrations/20261206133047_storage_and_admin_functions.sql` |

The files were only renamed. Their contents are byte-identical to what was applied (same md5 as tested). Git and the database history now list the same 5 migrations (including `20261202054846_init_profiles_and_user_data`).

## Verification on the real project
| Check | Result |
|---|---|
| Functions (28): code + who can run them | fingerprint `e2d28dfb…` = tested project ✓ |
| Security rules (39, incl. 5 storage rules) | `fb32fb69…` = tested ✓ |
| Table permissions (incl. no TRUNCATE on new tables) | `2231755b…` = tested ✓ |
| Table columns | `de2fda5a…` = tested ✓ |
| Buckets | `content-free`, `content-premium`: both private, 50 MB ✓ |
| RLS on every table | ✓ |
| Subjects | 5, all draft (students see no change) ✓ |
| Admins | 0 (Owner is created in Phase 4) ✓ |
| Student rules on profiles / user_data | the same 6 ✓ |
| Security Advisor | only the intended admin functions + leaked-password protection (Phase 5) ✓ |

## Student data
| Moment (UTC) | Accounts | Profiles | Progress rows | Progress fingerprint | Profiles fingerprint |
|---|---|---|---|---|---|
| 13:07 Phase 1 | 3 | 3 | 19 | eefc7252… | cf022fd0… |
| 13:16 before migration 1 | 3 | 3 | 19 | eefc7252… | cf022fd0… |
| after migration 1 | 3 | 3 | 19 | eefc7252… | cf022fd0… |
| 13:28 before migration 3 | 3 | 3 | 20 | 513ffc7d… | cf022fd0… |
| after migration 4 | 3 | 3 | 20 | 513ffc7d… | cf022fd0… |

The change from 19 to 20 rows came from **your own site check (step 3.2)**. One student account saved 5 settings between 13:19 and 13:26 UTC (including a new Science-quiz setting `sciq`), all **before** migration 2 ran at 13:27:42. The migrations didn't change any student data.
