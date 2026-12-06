# ExpoVidya — production runbook: applying the admin database changes

Beginner-friendly, exact order. **YOU** = only you can do it (your accounts). **CLAUDE** = I do it, only after you type the approval phrase shown.
Nothing here has been done yet. Stop at any step that doesn't look right; nothing later happens.

Time needed: about 45–60 minutes in total, most of it checks. Choose a time when few students are online.

---

## Phase 0: before the day (YOU, about 15 minutes)

| # | Task | How |
|---|---|---|
| 0.1 | Turn on 2-step verification on **supabase.com** | supabase.com → your avatar → Account → Security → enable "Multi-factor authentication" |
| 0.2 | Turn on 2-step verification on **GitHub** | github.com → Settings → Password and authentication → Enable two-factor |
| 0.3 | Install an authenticator app on your phone | Google Authenticator, Microsoft Authenticator or Authy |
| 0.4 | Choose the **admin email** | A separate address only for admin work, never used as a student account. Don't send me the password. |
| 0.5 | Tell me: **"Approved: read-only check"** | This allows Phase 1 only (reading, no changes). |

---

## Phase 1: read-only check of the real project (CLAUDE, about 10 minutes, no changes)

| # | Task | What I look for |
|---|---|---|
| 1.1 | List tables, rules, triggers, buckets, functions, migration history | Must match what was tested: `profiles`, `user_data`, their 6 rules, the sign-up trigger, 1 migration (`init_profiles_and_user_data`), and **no** existing `private` schema, admin tables, types or buckets with the new names |
| 1.2 | Read the text of `init_profiles_and_user_data` from the migration history | Saved on the branch as `supabase/migrations/20261202054846_init_profiles_and_user_data.sql`, so Git matches the real history |
| 1.3 | Security Advisor | Record current warnings (expected: leaked-password protection; maybe `handle_new_user`) |
| 1.4 | Baseline | Counts of accounts, profiles and progress rows, plus a fingerprint of all progress data (numbers only, no personal data shown) |
| 1.5 | Report to you | **GO** only if 1.1 matches. Any surprise = **NO-GO** and I explain. |

---

## Phase 2: backup (YOU, about 5 minutes)

| # | Task | How |
|---|---|---|
| 2.1 | Download student profiles | Supabase → Table Editor → `profiles` → "Export" (top right) → CSV |
| 2.2 | Download student progress | Same for `user_data` |
| 2.3 | Keep the files private | Save on your own computer. They are children's data: don't email or share them. |
| 2.4 | Tell me: **"Approved: apply migrations"** | This allows Phase 3 only. |

---

## Phase 3: apply the 4 migrations, one at a time (CLAUDE, about 15 minutes)

For each migration I use Supabase's migration tool, so it's recorded in the migration history. Each one is all-or-nothing: if it fails, nothing from it remains.

| # | Step | Check after it |
|---|---|---|
| 3.1 | Apply `admin_foundation` | Security Advisor; student rules unchanged |
| 3.2 | **YOU:** open the live website, sign in with a student test account, confirm progress still shows | Reply "site OK" |
| 3.3 | Apply `content_tables` | Advisor; 5 subjects exist as drafts (students see no change) |
| 3.4 | Apply `doubts_and_subscriptions` | Advisor |
| 3.5 | Apply `storage_and_admin_functions` | Advisor; both buckets exist and are **private** |
| 3.6 | **YOU:** sign in to the live website again | Reply "site OK" |
| 3.7 | Compare with the Phase 1 baseline | Accounts, profiles and progress counts plus fingerprint must be **identical** |
| 3.8 | Verify security settings on the real project | RLS on for all 10 new tables; function permissions match the report table; no TRUNCATE on new tables |
| 3.9 | Rename the 4 files on the branch to the exact versions Supabase recorded, and push | `migration list` would show local = remote |

**If any step fails:** I stop and report. Steps already applied stay, safely (they only add things). We decide together: fix forward, or undo (see the end of this runbook).

---

## Phase 4: create the Owner (YOU, about 5 minutes)

| # | Task | How |
|---|---|---|
| 4.1 | Create the admin login | Supabase → Authentication → Users → "Add user" → "Create new user" → admin email, long unique password, tick **Auto Confirm User** |
| 4.2 | Make it the Owner | Supabase → SQL Editor → New query → paste the whole of `supabase/manual/bootstrap_owner.sql` → replace `REPLACE_WITH_ADMIN_EMAIL@example.com` with the admin email → **Run** |
| 4.3 | Expected message | `Done: <email> is now the ExpoVidya Owner…` If it says "An Owner already exists" or "No user with email", stop and tell me. |
| 4.4 | Tell me: **"Owner created"** | |

**CLAUDE 4.5:** read-only check that exactly one Owner exists and the log has a `bootstrap_owner` entry.

The authenticator (6-digit code) is set up the first time you sign in to the admin dashboard (next stage). Until then, this account has **no admin powers**, which is intentional.

---

## Phase 5: Supabase settings (YOU, about 10 minutes; can be done any time before launch)

| # | Setting | Where |
|---|---|---|
| 5.1 | Turn on **leaked-password protection** | Authentication → Sign In / Providers → Email (or Policies) → "Prevent use of leaked passwords" |
| 5.2 | Confirm **TOTP multi-factor** is enabled | Authentication → Multi-Factor |
| 5.3 | Site URL and redirect URLs | Authentication → URL Configuration → Site URL `https://expovidya.com` (add `https://admin.expovidya.com` when it exists) |
| 5.4 | Proper email sender | Authentication → Emails → SMTP settings (the default sender is limited to a few emails per hour) |

---

## Phase 6: finish (CLAUDE + YOU)

| # | Who | Task |
|---|---|---|
| 6.1 | CLAUDE | Update the report and status documents with the real results |
| 6.2 | YOU | Delete the disposable test project: Supabase → `expovidya-disposable-test` → Settings → General → Delete project |
| 6.3 | YOU | Decide when to merge the branch into `main`. It contains only SQL, tests and docs, so the student website doesn't change. |
| 6.4 | Both | Next stage: admin dashboard screens + Cloudflare Pages + Cloudflare Access |

---

## Undo plan (only if needed, after discussing)
1. YOU: export any data you want to keep from the new tables (Table Editor → Export).
2. YOU: Storage → `content-free` → Empty bucket → Delete bucket; same for `content-premium`. If it says "not empty", wait a few seconds and retry.
3. CLAUDE (after **"Approved: undo"**): apply `rollback_admin_dashboard.sql` as a new migration, commit it to the branch, verify the student counts and fingerprint.
4. Student accounts, profiles and progress aren't touched. The script cancels itself if they would change.

## Approval phrases (so nothing happens by accident)
- "Approved: read-only check" → Phase 1 only
- "Approved: apply migrations" → Phase 3 only
- "Owner created" → I verify Phase 4
- "Approved: undo" → undo only
