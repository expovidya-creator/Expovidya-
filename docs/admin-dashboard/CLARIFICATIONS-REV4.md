# ExpoVidya — clarifications on revision 4 (four questions)

Nothing was run on your real project. The new concurrency test ran only on the disposable project `expovidya-disposable-test`.

---

## 1. Viewer permissions: a correction

**I can't confirm "no published content" today.** Here is exactly what Viewer can and cannot see:

| | Viewer today |
|---|---|
| Statistics (totals) | ✓ |
| Drafts (any table) | ✗ (tested) |
| Premium content (rows or files) | ✗ (tested) |
| Draft or unpublished free files | ✗ (tested) |
| Student data, doubts, subscriptions, logs of others | ✗ (tested) |
| **Published, free content** (chapter titles, free notes, free PDFs) | **✓, the same as any visitor without an account** |

My revision 4 wording ("Viewer cannot read educational content") was too broad. The exception for published free content was in section 1 of the report, but the short summary didn't say it. I'm sorry for the confusion.

**Why it works this way:** published free content is public. The website shows it to anyone, logged in or not. A Viewer could simply sign out, or open the site in a private window, and see the same thing. So blocking it for Viewer accounts doesn't protect anything secret.

**If you still want Viewer accounts blocked from all content** (for example, to keep admin accounts strictly separate from learning), that's a small, safe change I can prepare for your approval:
- one extra "restrictive" rule on the 5 content tables and on free files: *"if the caller is a Viewer admin, refuse"*;
- plus tests showing Viewer gets 0 rows of published content and can't download published free files, while students and visitors are unaffected.

Your choice: **A) keep as now** (Viewer = statistics + what the public sees) or **B) block Viewer from all content**.

---

## 2. Migration history: why the two reports differ

They describe **two different versions of the rollback script**.

| | Revision 2 script | Revision 3/4 script (current) |
|---|---|---|
| How it's used | run by hand in the SQL editor | added to Git as a **new forward migration** |
| Migration history | **deleted** the 4 history records `20261206120000…120300` | **doesn't touch history** |
| Why changed | Supabase's documentation says deleting history records (`migration repair --status reverted`) is only for fixing a wrong record, not for undoing changes. Testing also showed Supabase records migrations under their **apply time** (e.g. `20261206054927`), so revision 2's delete would have matched **nothing**. | History then reads: 4 admin migrations, then 1 revert. Git holds the same 5 files, so they always agree. |

So the revision 2 statement was true for the revision 2 script, which was replaced. "History unchanged" in the revision 3/4 tests is the intended behaviour of the current script.

### Exactly what the current `rollback_admin_dashboard.sql` does, in order
1. **Safety stop:** if the bucket `content-free` or `content-premium` still exists, it raises an error and changes nothing. (You delete files in Storage first; Supabase doesn't allow deleting files with SQL.)
2. **Snapshot:** it records the number of accounts (`auth.users`), profiles and progress rows, plus a fingerprint of all progress data.
3. Removes the 5 storage rules named `ev …`.
4. Removes the 11 public admin functions (`admin_*`, `premium_catalog`, `my_admin_status`).
5. Removes the 10 new tables, children first: `doubt_answers`, `student_doubts`, `user_subscriptions`, `video_lessons`, `question_papers`, `study_materials`, `chapters`, `subjects`, `admin_activity_logs`, `admin_roles`.
6. Removes the 17 private helper functions one by one, then the empty `private` schema. There's **no "cascade"**, so if anything unexpected depends on them, it stops instead.
7. Removes the 8 new types.
8. **Verification:** it recounts accounts, profiles and progress and recomputes the fingerprint. If anything differs, it raises an error and **the whole undo is cancelled**.

It never names `auth.users`, `profiles`, `user_data`, their 6 rules, the sign-up trigger, or `supabase_migrations` (history). It runs as one all-or-nothing transaction.

Tested: undo on the disposable project left history unchanged, accounts the same and progress byte-identical, and the migrations re-applied cleanly. Locally, a deliberate change to a progress row mid-undo made it cancel itself.

---

## 3. Owner concurrency on real Supabase: done on the disposable project

**How (safe method):** Supabase's connection tool only allows one session at a time. But Edge Functions inside a project can open their own database connections. I deployed a test function, `ev-concurrency`, **only to the disposable project**. It opens **two real connections at the same time**: the first holds its change open for 3 seconds while the second tries a conflicting change. It uses the exact `bootstrap_owner.sql` and migration 1 from the branch (fingerprints matched).

**Results on Supabase (Postgres 17): 8 / 8 passed**

| # | Scenario | Result |
|---|---|---|
| 1 | Two Owner-setup (bootstrap) runs at the same moment | 1 Owner. Second run: "An Owner already exists" |
| 2 | WITH LOCK: two Owners demote themselves at once | 1 Owner. Second: "cannot remove or demote the last active owner" |
| 3 | WITH LOCK: two Owners demote each other at once | 1 Owner. Second refused |
| 4 | CONTROL (lock removed): self-demotion | **0 Owners**: the race is real on Supabase |
| 5 | CONTROL (lock removed): mutual demotion | **0 Owners** |
| 6 | Real migration restored | lock present again ✓ |
| 7 | AFTER RESTORE: self-demotion | 1 Owner ✓ |
| 8 | AFTER RESTORE: mutual demotion | 1 Owner ✓ |

The test file is `supabase/tests/e2e_concurrency/index.ts`. It deletes all admin rows of the project it runs in, so it must **never** be deployed to your real project. It says so at the top.

---

## 4. Production readiness

See `PRODUCTION-CHECKLIST.md`: decisions, account protection, read-only checks, backups, applying one step at a time, creating the Owner, settings, verification afterwards, and what's out of scope.
