# ExpoVidya Admin Dashboard — Database & Security Review (revision 5, FINAL)

**Status:** final, ready for the production runbook (`PRODUCTION-RUNBOOK.md`). **Nothing has been run on your real Supabase project** (`expovidya`). Nothing merged into `main`, nothing deployed.
**Branch:** `admin-dashboard-db`
**Date:** 6 December 2026
**Test project:** `expovidya-disposable-test` (throwaway, free plan, fake accounts only)

Companion files: `PRODUCTION-RUNBOOK.md` (exact production steps), `SECURITY-TEST-GUIDE.md` (what each test proves and doesn't prove), `SECURITY-TEST-CATALOGUE.md` (every check by number), `CLARIFICATIONS-REV4.md` (Viewer, rollback history, concurrency on Supabase).

**Final review (revision 5) in brief**
- **Decisions recorded:** Viewer = Option A (statistics + published free content, the same as the public; no drafts, premium or student information). Forward-only rollback approach accepted. Disposable-project concurrency results accepted.
- **One genuine issue found and fixed:** Supabase's default permissions gave signed-in users `TRUNCATE` (empty a whole table, which ignores RLS) on `admin_roles` and the 5 content tables. It isn't reachable through Supabase's web API, but the new migrations now remove `TRUNCATE`, `REFERENCES` and `TRIGGER` from API roles on all 10 new tables. This is three lines at the end of migration 4, with 4 new checks. Nothing else was redesigned.
- **Final results on the final files:** 201 / 201 database checks (Supabase and local), 103 / 103 real end-to-end checks, 8 / 8 concurrency checks on Supabase (incl. control), 3 / 3 locally; apply twice, undo, re-apply all ✓.
- **Recommendation: GO** for the database migration, following the runbook (section 10).

---

## 0. What changed (revisions 3 and 4)

| Your point | Change |
|---|---|
| 1. Viewer | **Viewer is now statistics-only.** No drafts, premium content, files, students, doubts or subscriptions. |
| 2. Rollback | **Rollback no longer deletes migration history.** It becomes a new forward migration in Git, as Supabase recommends. It removes each object by name (no "cascade"), and it verifies student data at the end, cancelling itself if anything changed. |
| 3. Audit | Execute permissions read from the database and shown below (section 3). No code change was needed. |
| 4. Premium | 8 new database checks and 9 new real-API checks for direct requests, guessed paths and tampered requests. Future verification design in section 4. |
| 5. Owner | **Fixed a real gap:** two Owners demoting themselves *at the same moment* could leave **zero Owners**. Proven with a two-session test, then fixed with a database lock. The bootstrap script now uses the same lock. Deleting the last Owner's login account is also refused. |
| 6. Student privacy (rev 4) | New ID-manipulation checks: student A uses student B's IDs for profile, progress, doubts, answers and subscription, through the database and the real API. All refused or 0 rows; B's data verified unchanged afterwards (section 5a). |
| 7. Test coverage (rev 4) | `SECURITY-TEST-GUIDE.md` explains what every group of tests proves **and what it does not**. |
| 8. Files (rev 4) | Everything in one ZIP. |
| Final (rev 5) | TRUNCATE/REFERENCES/TRIGGER removed from API roles on new tables (migration 4 only changed). Viewer Option A confirmed. Runbook added. |

**Also found while testing (important for the apply step):** when migrations are applied through the Supabase connection, Supabase records them under the *time they were applied* (e.g. `20261206054927`), not the file name. Section 2 explains how we keep Git and the database in step.

**Test results, final files (revision 5)** (all on the disposable project or locally, never on your real project)

| Run | Result |
|---|---|
| Database checks, disposable Supabase (Postgres 17) | **200 / 200**, plus the read-only check ✓ = **201 / 201** |
| Same checks, local Postgres 16 | **201 / 201** |
| Real end-to-end checks (real sign-in, real 6-digit codes, real Storage) | **103 / 103** |
| Concurrency checks on Supabase (two real connections, Edge Function) | **8 / 8**, incl. control: 0 Owners without the lock |
| Concurrency checks, local | **3 / 3** |
| Rollback: buckets still present | refused, nothing changed ✓ |
| Rollback after buckets deleted | ✓ history unchanged, accounts same, progress byte-identical |
| Rollback with student data deliberately changed mid-way (local) | whole rollback cancelled, data intact ✓ |
| Apply twice; re-apply after rollback; all checks again | ✓ 201 / 201 |
| Interrupted connection during a rollback attempt | nothing was half-done (all-or-nothing confirmed) |

---

## 1. Viewer: statistics + published free content (your decision: Option A)

| Viewer can | Viewer cannot |
|---|---|
| see `admin_overview_stats()`: totals only (students, chapters, papers, doubts…) | see drafts in any table |
| see published **free** content, the same as any visitor without an account | see premium content (rows or files) |
| see their own admin row and their own log entries | download draft or unpublished files |
| | see the student list, any student's data, doubts, subscriptions, or other admins' logs |
| | upload, edit or delete anything |

Tested: viewer sees 0 draft subjects and 0 draft/premium materials. Draft file download, premium file, upload, doubt list and student list are all refused, and subscriptions return 0 rows.

---

## 2. Rollback: migration history, Supabase practice, Git, student data

### What Supabase recommends
- Supabase tracks applied migrations in `supabase_migrations.schema_migrations`, and Git tracks the files. Supabase's guide says these are two separate systems that must stay in sync, and that every schema change should go through migration files ("never change the remote database directly").
- Deleting a history record is what the CLI command `supabase migration repair --status reverted` does. Supabase documents it **only for correcting a wrong record**: it changes the tracking table and does not undo any SQL.

**So revision 2 was wrong to delete history rows as part of an undo.** It also wouldn't have worked: we found the recorded versions are the apply time, not the file names, so the delete would have matched nothing.

### What revision 3 does instead (forward-only)
1. `rollback_admin_dashboard.sql` stays in `supabase/manual/` as a prepared, tested file. It is **not** run by hand in the SQL editor.
2. If we ever need to undo, it's copied into `supabase/migrations/` with a later date (e.g. `20261220120000_revert_admin_dashboard.sql`), committed to the branch, reviewed by you, and applied like any migration.
3. Result: history shows the 4 admin migrations **then** the revert; Git has the same 5 files. **History and Git always agree. Nothing is deleted from history.**

### Why it can't damage student data
- It never names `auth.users`, `profiles`, `user_data`, their 6 rules or the sign-up trigger.
- **No "cascade":** each object is removed by name. If something unexpected depends on one, the undo **stops** instead of removing it.
- **Built-in proof:** at the start it records the count of accounts, profiles and progress rows plus a fingerprint of all progress data. At the end it compares them, and if anything differs, the entire undo is cancelled. Tested by deliberately changing one progress row mid-undo: it cancelled and the data was intact.
- **All-or-nothing:** Supabase applies a migration as one transaction. (Confirmed accidentally: a connection failure mid-attempt left everything untouched.)
- **Refuses to start** while the storage buckets exist. Files are deleted by hand in Storage first, because Supabase blocks deleting files with SQL (confirmed).

### Keeping Git and the database in step when we apply (for later approval)
Your real project already has one migration in its history, `init_profiles_and_user_data` (2 Dec), which isn't in the repository yet. Before applying, with your approval, I'd:
1. copy that existing migration's SQL into `supabase/migrations/` (a read-only look at your real project), so Git matches today's history;
2. apply the 4 migrations, then rename the files in the same pull request to the exact versions Supabase records, so `supabase migration list` shows local = remote for every row.

(Alternative: you install the Supabase CLI and run `supabase db push`, which records the file names as versions. I can guide you, but the first route is simpler for you.)

---

## 3. Audit: public `admin_log_event` vs private helpers, with actual permissions

There are two kinds of functions:
- **Doors** (schema `public`): reachable through the API by any *signed-in* user. Every door's first line is `private.require_admin(...)`, which raises an error unless the caller is an active admin with a 2-step session and an allowed role. A student, or an admin without the code, gets an error and nothing else.
- **Internal helpers** (schema `private`): `private` is not exposed through Supabase's API at all, and the two log helpers have **no execute permission for anyone**: not visitors, not signed-in users, not even the server key. They only run *inside* a door, which runs as the database owner.

`admin_log_event` is a door. All it can do is write one of exactly two fixed entries, `dashboard_login` or `dashboard_logout`, with the **real caller** filled in by the database. It can't write anything else, write for someone else, or change or delete entries. Tested: made-up actions refused, students refused, password-only admins refused, and the log row names the real caller.

### Actual execute permissions (read from the disposable Supabase project)

| Function | Visitor | Signed-in | Server key | In API? | First check inside |
|---|---|---|---|---|---|
| `private.write_audit` | ✗ | ✗ | ✗ | no | n/a (internal) |
| `private.require_admin` | ✗ | ✗ | ✗ | no | n/a (internal) |
| trigger helpers (`log_admin_change`, `protect_last_owner`, `doubt_before_insert`, `subscription_before_write`, …) | ✗ | ✗ | ✗ | no | run only as triggers |
| rule helpers (`has_admin_role`, `can_view_content`, `is_published_free_file`, `has_premium`, `parents_published`) | ✓ | ✓ | ✗ | **no** | used inside security rules only; return true/false about the caller |
| `current_admin_role`, `is_admin`, `session_is_mfa_verified` | ✗ | ✓ | ✗ | **no** | return info about the caller only |
| `public.admin_list_students`, `admin_get_student` | ✗ | ✓ | ✓ | yes | Owner + 2-step; writes log first |
| `public.admin_list_doubts`, `admin_get_doubt`, `admin_answer_doubt`, `admin_set_doubt_status`, `admin_set_answer_visible` | ✗ | ✓ | ✓ | yes | Support/Owner + 2-step |
| `public.admin_overview_stats` | ✗ | ✓ | ✓ | yes | any admin + 2-step |
| `public.admin_log_event` | ✗ | ✓ | ✓ | yes | any admin + 2-step; 2 fixed actions |
| `public.my_admin_status` | ✗ | ✓ | ✓ | yes | returns the caller's own row only |
| `public.premium_catalog` | ✓ | ✓ | ✓ | yes | titles of published premium items only |

"Server key" = Supabase's secret service key. It's used only inside future server functions and never in a browser. Supabase's Security Advisor lists the doors as "SECURITY DEFINER functions callable by signed-in users". That's expected and intended, because each one checks role and code first.

---

## 4. Premium content security

### Today (tested)
| Attempt | Result |
|---|---|
| Visitor or student downloads a premium file through the Storage API | refused |
| **Premium** student downloads a premium file directly | refused (by design; see below) |
| Anyone asks Storage for a temporary link to a premium file | refused |
| "Public URL" with a guessed path | refused (bucket is private) |
| Guessed exact path, with or without a student login | refused |
| Listing the premium bucket | empty |
| Student flips a premium row to free | 0 rows changed |
| Student or Editor creates a *free* row pointing at the premium bucket | refused by a database rule |
| Free published row whose file has the **same name** in the free bucket | premium file still refused: the rule checks the bucket, not just the name |
| Free student reads premium text | 0 rows; `premium_catalog` gives titles only, no text or path |
| Viewer or Support previews premium files | refused (Owner/Editor only) |

Why it holds: Storage asks the database for permission on every request. For `content-premium` the only rule says "Owner or Editor with 2-step". There is no rule for students at all, so no path, guess or request shape can match.

### Future: how Premium students will get files (separate approval later)
1. The student app calls a server function `premium-file-link` with the **content id** (never a file path).
2. The server checks the student's login, then in the database: the row is published, its subject and chapter are published, and the student's subscription is active (`status = active`, not expired).
3. Only then does it create a **5-minute** link with the server key and return it, and it records the access.

### Future: payments (prepared, not active)
- **Razorpay (website):** a server function creates the order with the Razorpay secret (stored in Supabase secrets, never in the browser). After payment, Razorpay's signed webhook is checked with the secret. Only then does the server insert `user_subscriptions` with `source = razorpay` and the payment id. The same payment id can't be used twice (unique rule).
- **Google Play (Android):** the app sends the purchase token to a server function, which asks Google's Play Developer API whether it's real and active, acknowledges it, and writes `source = google_play`. Google's real-time notifications update renewals, cancellations and refunds.
- The dashboard can never create a paid record (tested: a fake Razorpay record is refused). Expiry is automatic: Premium access ends at `expires_at` without anyone doing anything.

---

## 5. Owner security

| Risk | Protection | Tested |
|---|---|---|
| Editor, Support or Viewer promotes self to Owner | Only an Owner (with 2-step) can add or change admin rows. Others' attempts change 0 rows or are refused. | ✓ editor, support, viewer each |
| Admin adds a second Owner row for themselves | refused | ✓ |
| Non-owner deactivates or removes the Owner | 0 rows changed | ✓ |
| Password-only Owner | no Owner powers | ✓ |
| **Two people run the bootstrap at the same moment** | The script takes a database lock, so the second run **waits**, then sees the first Owner and stops. | ✓ two real sessions: exactly 1 Owner |
| Last Owner demotes, deactivates or removes themselves | refused | ✓ |
| **Two Owners demote themselves at the same moment** | The last-Owner guard takes the same lock, so the second change waits, sees the first, and is refused. | ✓. Without the lock: **0 Owners** (gap fixed) |
| Two Owners demote each other at the same moment | at least 1 remains | ✓. Without the lock: 0 Owners |
| The last Owner's login account is deleted | refused while they are the last Owner | ✓ |
| Normal handover | Owner A adds Owner B; B can then demote A; B, now alone, can't demote self | ✓ |

If an Owner loses their phone: recovery is from the Supabase dashboard (your supabase.com account, which should have its own 2-step verification). Adding a second trusted Owner later is the best backup.

---

## 5a. Student privacy: can one student reach another's data by changing IDs?

**No.** The database decides *who you are* from Supabase's signed login token (`auth.uid()`). It never uses an ID that the app or browser sends. Every student rule says "only rows where the owner is me". So changing an ID in a request just returns nothing or is refused.

| Student A tries to… (using student B's ID) | Result | Tested |
|---|---|---|
| read B's profile, progress, doubt or subscription | 0 rows | database + real API |
| read the answers to B's doubt | 0 rows | database + real API |
| rename B's profile, overwrite or delete B's progress | 0 rows changed | database + real API |
| save progress under B's ID (insert or upsert) | refused | database + real API |
| move own rows to B's ID (profile, progress) | refused | database |
| move A's Premium to B / copy Premium to self | refused (column locked / not allowed) | database |
| call `admin_get_student(B)`, `admin_get_doubt(B's doubt)`, `admin_list_*` | refused (admins only, with code) | database + real API |
| answer a doubt through the admin function | refused | database |
| guess a premium file path | refused | database + real API |

Afterwards, B's progress and profile were read back and were **unchanged**. The doubt trigger also rewrites any "student_id" a student sends to their own ID, so a doubt can never be filed as someone else.

---

## 6. Files for review (all attached)

| File | Purpose |
|---|---|
| `supabase/migrations/20261206120000_admin_foundation.sql` | admin roles, audit log, 2-step checks, last-Owner guard |
| `supabase/migrations/20261206120100_content_tables.sql` | content tables and visibility (Viewer excluded) |
| `supabase/migrations/20261206120200_doubts_and_subscriptions.sql` | doubts (logged Support functions), subscriptions |
| `supabase/migrations/20261206120300_storage_and_admin_functions.sql` | private buckets, logged student functions, statistics |
| `supabase/manual/bootstrap_owner.sql` | first Owner (locked against concurrent runs) |
| `supabase/manual/rollback_admin_dashboard.sql` | undo, applied as a forward migration if ever needed |
| `supabase/tests/rls_security_test.py` | database security checks (generator, runner, catalogue) |
| `supabase/tests/generated_security_checks.sql` | the generated SQL that was run on Supabase |
| `supabase/tests/e2e/index.ts` | 91 real end-to-end checks |
| `supabase/tests/concurrency_test.sh` | Owner concurrency checks |
| `supabase/tests/stand_in_existing_schema.sql` | copy of your current 2 tables + 6 rules, for testing |
| `supabase/tests/make_catalogue.py` | rebuilds the test catalogue |
| `supabase/tests/e2e_concurrency/index.ts` | Owner concurrency test on a disposable Supabase project (never deploy to the real one) |
| `docs/admin-dashboard/PRODUCTION-RUNBOOK.md` | exact production steps, your tasks vs mine |
| `docs/admin-dashboard/CLARIFICATIONS-REV4.md` | Viewer, rollback history, concurrency answers |
| `docs/admin-dashboard/SECURITY-TEST-GUIDE.md` | what the tests prove and don't prove |
| `docs/admin-dashboard/SECURITY-TEST-CATALOGUE.md` | every check by number |

### Where each topic is tested (numbers in `SECURITY-TEST-CATALOGUE.md`)
| Topic | Database checks | Real end-to-end | Concurrency |
|---|---|---|---|
| Student isolation & privacy (incl. ID tricks) | 40 | 40 | n/a |
| MFA (2-step) | 22 | 18 | n/a |
| Storage | 20 | 28 (storage & premium) | n/a |
| Premium & subscriptions | 24 | (included above) | n/a |
| Audit logging | 12 | 4 | n/a |
| Privilege escalation & Owner safety | 22 + #0 | 6 | 3 |
| Content (incl. Viewer statistics-only) | 22 | 3 | n/a |
| Doubts | 33 | 4 | n/a |
| Table permissions & RLS coverage (rev 5) | 4 | n/a | n/a |
| **Total** | **199 + #0 + read-only = 201** | **103** | **3 local + 8 on Supabase** |

(The end-to-end groups are sorted automatically by keywords, so a few checks could sit in a neighbouring group. The catalogue lists every one.)

---

## 7. Unchanged from revision 2 (short)
- Both buckets private; free files readable only while published (and subject + chapter published); new access stops immediately on unpublish. Temporary links issued *before* unpublishing last until they expire (tested). Use Replace or Delete file for instant removal.
- Owner-only student emails and progress; Support sees student name and class with doubts only; every student-data view logged before data is returned; read-only requests refused.
- 2-step check = signed token aal2 + Supabase session aal2 + verified authenticator. Sign-out or authenticator removal ends access immediately.
- File names use the date written (`20261206…`). Supabase records the apply time; see section 2 for keeping them aligned.
- Cloudflare Access + Supabase login + database rules; protect the `*.pages.dev` address too.
- Before applying: download `profiles` and `user_data` as CSV (free plan), keep them private.

## 8. Next steps
Follow `PRODUCTION-RUNBOOK.md`. Nothing happens on your real project until you type the approval phrase for each phase.

---

## 9. Remaining risks (honest list)

**Before / while applying**
1. **Not yet run on your real project.** All testing used a copy of your two tables built from my Stage 1 notes. The first real step will be a read-only check that your real schema matches (with your approval).
2. **History / Git alignment.** Supabase records migrations under the time they're applied. We'll rename the files to match in the same pull request (section 2), or else `supabase migration list` would show a mismatch. It's harmless to data but confusing later.
3. **Pre-existing item, not from these migrations:** on the test copy, the Security Advisor said your sign-up function `handle_new_user()` can be called through the API. On your real project it didn't show up in Stage 1. We should check it read-only and, if needed, fix it in a separate small change.
4. **Free plan: no automatic backups.** Download `profiles` and `user_data` as CSV yourself before applying, and keep them private.

**Design limits you should know**
5. **Temporary links for free files** made *before* you unpublish keep working until they expire (tested). The student site will use short links. For instant removal, use Replace or Delete file.
6. **Premium students can't open premium files yet.** That needs the future `premium-file-link` server function (section 4). Until then, premium files are reachable only by Owner and Editor.
7. **Premium YouTube videos can't be truly protected.** Anyone with the link can watch. Use YouTube for free videos only.
8. **Your supabase.com, GitHub and Cloudflare accounts are master keys.** The Supabase dashboard's SQL editor bypasses every rule here. Turn on 2-step verification for all three.
9. **One Owner = single point of failure.** If you lose your phone, recovery is through the Supabase dashboard. Adding a second trusted Owner later is safer.
10. **Trusted people can still misuse access.** The Owner can see children's emails and progress. Every view is logged, but logging can't prevent misuse. Keep the admin list small.
11. **The undo deletes everything entered in the new tables** (content, doubts, subscriptions, logs). Export first. Student accounts and progress are protected.

**Outside these tests**
12. No load testing, no independent penetration test, and Supabase's own password-guessing limits and emails weren't tested.
13. The admin screens, the server functions (block/unblock student, premium links, payments), Cloudflare Access and the student-site changes are later stages. Each will need its own review and tests.
14. **Legal:** India's DPDP Act requires verifiable parental consent before processing data of under-18 users, which a database can't solve. Plan it before launch.
15. Leaked-password protection is off (Supabase setting) and Supabase's default email sender is limited. Fix both at launch.
16. **Your existing tables `profiles` and `user_data`** have the same default `TRUNCATE` permission for API roles (pre-existing, not reachable through the web API). As agreed, I didn't change existing tables. I recommend a separate one-line fix later, with your approval.


---

## 10. GO / NO-GO recommendation

| Item | Recommendation |
|---|---|
| **Applying these database migrations to the real project** | **GO**, *on condition* that Phase 1 of the runbook (read-only check) confirms your real project matches what was tested, you've turned on 2-step verification on supabase.com and GitHub, and you've downloaded the CSV backups. |
| Creating the Owner account | **GO** after the migrations (runbook Phase 4). |
| Using the admin dashboard with real student data | **NO-GO yet.** The dashboard screens, Cloudflare Access and the Owner's authenticator setup come next. |
| Selling Premium / premium files for students | **NO-GO yet.** Needs the `premium-file-link` server function and payment verification (Razorpay / Google Play). |
| Public launch to under-18 students | **NO-GO** until parental consent (DPDP Act), Terms and Privacy pages are in place. A small, consented beta with known testers is reasonable. |

I'll wait for your approval phrase before doing anything on your real project.
