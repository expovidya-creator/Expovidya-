# ExpoVidya Admin Dashboard — Database & Security Review (revision 2)

**Status:** for your review. **Nothing has been run on your real Supabase project** (`expovidya`).
**Branch:** `admin-dashboard-db` (not merged into `main`; the live website is unchanged).
**Date:** 6 December 2026.

All testing used a separate, throwaway Supabase project, **`expovidya-disposable-test`**, created on your free plan at no cost. Section 8 says how to delete it.

---

## 0. List of changes from revision 1

| # | Your request | What changed |
|---|---|---|
| 1 | Storage | The public bucket is gone. **Both buckets are now private** (`content-free`, `content-premium`). A free file can be downloaded only while a *published* row points to it, and its subject and chapter are published too. Uploading alone never makes a file public. |
| 2 | Privacy | **No admin role can read student tables directly any more.** Rev 1 gave Support and Viewer read access to `profiles` and `user_data`; that is removed, and the migrations add *no* rule to your existing tables. Emails and progress: **Owner only**, through 2 logged functions. Support: only the student's display name and class, and only next to a doubt. Viewer: aggregate numbers only. Subscriptions: Owner only. Audit log: Owner sees all; other admins see only their own actions. Admin list: Owner sees all; others see only their own row. |
| 3 | Audit log | Rev 1's separate "log this view" call could be skipped, and you were right. Now **the function that returns student data writes the log row itself, first, in the same transaction.** Doubts are handled the same way. Proven on Supabase (section 3). |
| 4 | MFA | The 2-step check is now three checks (section 4): the signed login token says `aal2`, **and** Supabase's own session record says `aal2` and still exists, **and** the account still has a verified authenticator. Signing out or removing the authenticator ends admin access immediately. |
| 5 | Testing | Tested on a real disposable Supabase project: applied twice, all 4 roles, password-only vs 2-step logins, real file uploads and downloads, student isolation, rollback, re-apply after rollback. Results in section 5. |
| 6 | Rollback | Precise list in section 6. Updated for the new objects, removes the migration-history rows, and refuses to run while the buckets still exist. |
| 7 | Date | Files renamed to `20261206…` (section 7). |

Other changes:
- **Unpublishing a subject or chapter now hides everything inside it**, both rows and files.
- **Doubts:** admins no longer touch the doubt tables directly. Support/Owner use functions to list, open, answer, change status and hide answers, and each one is logged.
- New Owner-only function `admin_get_student()` for the student profile page (profile, progress, subscription history), also logged.

### Files on the branch
| File | Purpose |
|---|---|
| `supabase/migrations/20261206120000_admin_foundation.sql` | Admin list, audit log, 2-step (MFA) checks |
| `supabase/migrations/20261206120100_content_tables.sql` | Subjects, chapters, materials, papers, videos |
| `supabase/migrations/20261206120200_doubts_and_subscriptions.sql` | Doubts (+ logged Support functions), subscriptions |
| `supabase/migrations/20261206120300_storage_and_admin_functions.sql` | Private buckets, logged student functions, statistics |
| `supabase/manual/bootstrap_owner.sql` | Makes you the first Owner (run once, by hand) |
| `supabase/manual/rollback_admin_dashboard.sql` | Undo |
| `supabase/tests/rls_security_test.py` → `generated_security_checks.sql` | 148 database security checks |
| `supabase/tests/e2e/index.ts` | 80 checks using real Supabase login, MFA and Storage |
| `supabase/tests/stand_in_existing_schema.sql` | Copy of your current 2 tables + 6 rules, for the disposable project |

---

## 1. Storage: how publishing and unpublishing affect file access

Both buckets are **private**. There are no public links: even for a published file, the "public URL" returns an error. (Tested.)

| File state | Visitor / student | Premium student | Editor / Owner |
|---|---|---|---|
| Uploaded, row still a **draft** | ✗ refused | ✗ | ✓ preview |
| Uploaded, **not attached** to any row | ✗ refused | ✗ | ✓ |
| Free row **published** (and its subject + chapter published) | ✓ download | ✓ | ✓ |
| Row **unpublished**, or its chapter/subject unpublished | ✗ refused again, immediately | ✗ | ✓ |
| Any file in **content-premium** | ✗ | ✗ directly. Later, a server function will give a 5-minute link after checking the subscription | ✓ (Viewer ✗) |

How it works: every download request goes to Supabase Storage, which asks the database "may this person read this file?". The rule answers yes for `content-free` only if a published, free row points to that exact file. So publishing and unpublishing is just changing the row's status in the dashboard. Nothing is moved or copied.

**One honest limit (tested):** while a file is published, a visitor can make a *temporary download link* (signed URL). If you unpublish, **new** links and downloads are refused at once. But a link someone made *before* you unpublished keeps working until it expires. Supabase can't cancel an issued link. What this means:
- It affects only content that *was already published as free*, so it was public anyway.
- When the student site is built, it will make links that last only a few minutes.
- If you ever need a file gone **immediately** (e.g. uploaded by mistake), use **Replace file** or **Delete file**. That removes the file itself, so old links stop working.

Premium files never get links from the database rules; that will be the server function's job.

---

## 2. Least-privilege permissions

| | Owner | Editor | Support | Viewer | Student | Visitor |
|---|---|---|---|---|---|---|
| Student emails, list of students | ✓ (logged) | ✗ | ✗ | ✗ | ✗ | ✗ |
| One student's progress & subscription history | ✓ (logged) | ✗ | ✗ | ✗ | own only | ✗ |
| Read `profiles` / `user_data` tables directly | ✗ (own only) | ✗ | ✗ | ✗ | own only | ✗ |
| Doubts: question + student **name and class** | ✓ (logged) | ✗ | ✓ (logged) | ✗ | own only | ✗ |
| Answer / resolve / hide answers | ✓ | ✗ | ✓ | ✗ | ✗ | ✗ |
| Subscriptions (read, manual grant, cancel) | ✓ | ✗ | ✗ | ✗ | own only (read) | ✗ |
| Aggregate statistics (totals only) | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ |
| Content incl. drafts (not personal data) | read + write | read + write | published only | read only | published | published, free |
| Upload / replace / delete files | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Preview premium files | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Admin list | all | own row | own row | own row | ✗ | ✗ |
| Audit log | all | own actions | own actions | own actions | ✗ | ✗ |
| Add / change / remove admins | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |

Every admin column requires an active admin role **and** a 2-step session.
*Viewer and content:* Viewer can read educational content, including drafts, because it contains no personal data. If you'd rather Viewer sees statistics only, that's a one-line change.

---

## 3. Audit log: how opening student data is logged, and why it can't be bypassed

You're right that reading data (SELECT) does not fire normal triggers. So reads of personal data are logged **by the only door that leads to it**:

1. **There is no other door.** No admin role has a rule on `profiles`, `user_data`, `student_doubts` or `doubt_answers`. The browser can't reach `auth.users` (where emails live) at all. The only way for an admin to see another student's email, progress or doubt is one of these functions: `admin_list_students`, `admin_get_student`, `admin_list_doubts`, `admin_get_doubt`.
2. **Log first, then data, in one transaction.** Each function checks role and 2-step status, then writes the audit row (who, role, what, which student or search), and only then returns data. If the log write fails, the whole call fails and no data comes back.
3. **Read-only requests can't use them.** A plain HTTP GET runs in read-only mode, so writing the log is refused and the call fails (HTTP 405).
4. **Nobody can write, edit or delete log rows through the API**, the Owner included. The log helper functions can't be called from a browser.
5. **Changes** (insert, update, delete) to admin, content, subscription and doubt tables are logged by triggers, with before/after values.

Proven on the disposable Supabase project:
- Calling the student list added **exactly one** log row (counted before and after).
- A GET request was refused: `405 … cannot execute INSERT in a read-only transaction`.
- An Owner inserting a log row was refused: `permission denied for table admin_activity_logs`. Editing and deleting were refused too.
- Editor, Support and Viewer reading `profiles` or `user_data` directly got 0 rows, and reading `auth.users` was refused.

---

## 4. MFA (AAL2): exactly how it is enforced

Supabase gives every logged-in user a signed token. After **password only** it contains `"aal": "aal1"`. After the **6-digit authenticator code** is verified, Supabase issues a new token with `"aal": "aal2"`.

Every admin rule and function goes through one database check, `private.session_is_mfa_verified()`, which requires **all three**:
1. the token says `aal2` (the token is signed by Supabase, so a browser can't edit it);
2. Supabase's own session record (`auth.sessions`) for this token still exists, belongs to this user, says `aal2` and hasn't expired;
3. the user still has a **verified** authenticator (`auth.mfa_factors`).

Then: active row in `admin_roles` → role allowed for this action → proceed.

| Situation | Result | Tested on Supabase |
|---|---|---|
| Password only (aal1) | **No admin data or actions at all.** Students list, stats, adding admins, editing content, uploading and granting Premium are all refused; logs and drafts return 0 rows. The dashboard can see "you still need your code" via `my_admin_status()`. | ✓ |
| Token edited by hand to say aal2 | Rejected by Supabase (bad signature) | ✓ |
| Token says aal2 but the session is aal1 or gone | Refused | ✓ (database tests) |
| Authenticator removed | Refused **immediately**, even with the same token | ✓ |
| Signed out (all devices) | Old token refused **immediately** | ✓ |
| Token expired | Rejected by Supabase. The app refreshes it and keeps aal2 only while the session is still valid; otherwise sign in again with password + code | ✓ (invalid token refused) |
| Admin deactivated by Owner | Refused immediately | ✓ |
| Signing in again with password only | Refused until the code is entered | ✓ |

Settings you'll check later (not changed now): Authentication → Multi-Factor → TOTP enabled (it was enabled by default on the test project); access-token lifetime stays at Supabase's default (1 hour).

---

## 5. Test results

| Test run | Where | Result |
|---|---|---|
| Apply all 4 migrations | Disposable Supabase (Postgres 17) | ✓ |
| Apply all 4 **again** on top | Disposable Supabase | ✓ no errors, no duplicates, student rules unchanged |
| 148 database security checks (4 roles × password-only vs 2-step, students, visitor, storage rules, doubts, subscriptions, audit, read-only) | Disposable Supabase | **148 / 148** |
| 80 real end-to-end checks: real accounts, real password sign-in, real authenticator enrolment and 6-digit codes, real REST calls, real file uploads/downloads via Storage | Disposable Supabase | **80 / 80** |
| Rollback while buckets exist | Disposable Supabase | ✓ refused, nothing changed |
| Rollback after buckets deleted | Disposable Supabase | ✓ (section 6 numbers) |
| Re-apply after rollback + all 147 database checks again | Disposable Supabase | **147 / 147** (the separate read-only check had already passed) |
| Real end-to-end checks again after re-apply | Disposable Supabase | **80 / 80** |
| Same 148 checks | Local Postgres 16 | 148 / 148 |

Applied files were checked by fingerprint (MD5): the disposable project downloaded the files from the branch, and they matched my copies exactly.

**Supabase Security Advisor on the test project.** No issue needs changing in the migrations:
- *Critical "RLS disabled"*: only on my temporary test-result tables (`_ev_…`). They exist only in the disposable project.
- *"Extension in public" (pg_net)*: the test project's download helper. Not used in your project.
- *"Signed-in users can execute SECURITY DEFINER function"* (the 11 admin functions) and *"anon can execute premium_catalog"*: expected. These are the doors described in section 3; each checks role + 2-step first. `premium_catalog` returns titles only.
- *`handle_new_user()` executable*: this comes from my **copy of your existing sign-up trigger**, not from these migrations. I didn't check your real project for it (no access by agreement). We can look at it separately.
- *Leaked password protection disabled*: same as your real project. Turn it on at launch (Authentication → Policies).

---

## 6. Rollback: exactly what it removes and keeps

**Removes**
- Tables, with all their rows: `admin_roles`, `admin_activity_logs`, `subjects`, `chapters`, `study_materials`, `question_papers`, `video_lessons`, `student_doubts`, `doubt_answers`, `user_subscriptions`
- The whole `private` schema (only the admin helper functions are in it)
- Public functions: `admin_list_students`, `admin_get_student`, `admin_overview_stats`, `admin_log_event`, `admin_list_doubts`, `admin_get_doubt`, `admin_answer_doubt`, `admin_set_doubt_status`, `admin_set_answer_visible`, `premium_catalog`, `my_admin_status`
- Types: `admin_role`, `content_status`, `content_language`, `material_type`, `paper_type`, `doubt_status`, `subscription_status`, `subscription_source`
- The 5 storage rules named `ev …`
- The 4 migration-history rows (so they can be applied again)

**Keeps, untouched**
- All accounts (`auth.users`), logins, passwords, sessions
- `profiles`, `user_data` and every row in them, plus their 6 rules
- The sign-up trigger, the `yt-feed` function, all other Supabase settings
- Your website and GitHub repository

**Done by hand first:** export anything you want to keep from the new tables, then in Storage empty and delete `content-free` and `content-premium`. Supabase refuses to delete files with SQL (confirmed on the test project), and the script refuses to run while the buckets exist. Emptying a bucket finishes in the background, so if "Delete bucket" says it's not empty, wait a few seconds and try again.

**Tested result** (disposable project): afterwards only `profiles` and `user_data` remained. Accounts went 13 → 13 and progress rows 5 → 5, with progress byte-for-byte identical (same fingerprint). The student rules were identical, and the sign-up trigger was present. Then the migrations were re-applied and re-tested successfully.

I won't run the rollback on your real database.

---

## 7. Date convention

Supabase orders migrations by the number at the start of the file name: `YYYYMMDDHHMMSS` in UTC. Rev 1 used 7 December by mistake. The files are now `20261206120000` … `20261206120300` (6 December 2026, 12:00–12:03 UTC, one minute apart to keep the order). When applied, Supabase records them under these numbers. If we apply on another day, the names stay the same; they mean "written on", not "applied on".

---

## 8. Owner account, Cloudflare Access, backups (unchanged from rev 1, summarised)

- **Owner:** create a separate admin email under Authentication → Users, then run `bootstrap_owner.sql` in the SQL Editor (it refuses if an Owner already exists). On first dashboard login, scan the QR code with an authenticator app. Turn on 2-step verification for supabase.com, GitHub and Cloudflare first.
- **Cloudflare Access** (door 1, emails on your list only) + **Supabase login with password + code** (door 2) + **database rules** (the guard that really decides). Also protect the `*.pages.dev` address.
- **Backups before applying:** check Database → Backups (your organisation is on the **Free plan**, which may not include downloadable backups). Download `profiles` and `user_data` as CSV yourself and keep them private. Rollback as in section 6.
- **Disposable test project:** `expovidya-disposable-test`. It holds only fake test accounts (`…@test.expovidya.invalid`) plus two test functions (`ev-e2e`, `ev-bucket-cleanup`). Delete it when you're done reviewing: Supabase → that project → Settings → General → Delete project. The free plan allows 2 active projects.

---

## 9. Still not in this step
Server functions (block/unblock student, 5-minute premium links, Razorpay/Google Play verification), the dashboard screens, the student-site changes, importing existing content. Each will come to you for approval.

## 10. What I need from you
1. Review the revised files and say **"approved"** or what to change. Nothing will run on your real project before that.
2. Decide: should Viewer see content (as now), or statistics only?
3. Tell me if I may pause the disposable test project for you (I can't delete projects; only you can, in the dashboard).
