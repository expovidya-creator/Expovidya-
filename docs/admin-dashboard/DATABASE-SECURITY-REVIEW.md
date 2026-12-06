# ExpoVidya Admin Dashboard — Database & Security Review

**Status:** for your review. Nothing in here has been run on your real Supabase project.
**Branch:** `admin-dashboard-db` (not merged into `main`; the live website is unchanged).
**Date:** 6 December 2026

---

## 1. The files (what to review)

| File | What it is |
|---|---|
| `supabase/migrations/20261207100000_admin_foundation.sql` | Admin list, audit log, security helpers, admin read access to student tables |
| `supabase/migrations/20261207100100_content_tables.sql` | Subjects, chapters, study materials, question papers, videos |
| `supabase/migrations/20261207100200_doubts_and_subscriptions.sql` | Student doubts, answers, Premium subscriptions |
| `supabase/migrations/20261207100300_storage_and_admin_functions.sql` | File storage buckets, student list, overview numbers |
| `supabase/manual/bootstrap_owner.sql` | Makes YOU the first Owner (you run it by hand, once) |
| `supabase/manual/rollback_admin_dashboard.sql` | The "undo" button |
| `supabase/tests/rls_security_test.py` | 91 automatic security checks |

### How it was tested
I ran all four migrations on a **throwaway copy of Postgres on my side** that imitates Supabase and your two existing tables (same rules as your real ones). Then the test script pretended to be: a logged-out visitor, two students, and each admin role, with and without the 6-digit code.
**Result: 91 of 91 checks passed.** Running the migrations twice causes no errors. The undo script returns the database to exactly your current 2 tables and 6 rules, with student progress untouched, and the migrations can be re-applied afterwards.

What a local test cannot prove: small differences in Supabase's own internal setup. That is why we apply one migration at a time and check after each (section 7).

---

## 2. Every new table, in simple words

| Table | What it holds | Who can see | Who can change |
|---|---|---|---|
| **admin_roles** | The list of admins and their role (Owner, Editor, Support, Viewer). If you are not in this list, you are not an admin, whatever the browser says. | Admins | Owner only |
| **admin_activity_logs** | A diary the database writes by itself every time an admin adds, edits or deletes something, or opens the student list. | Admins | Nobody (cannot be edited or deleted from the app) |
| **subjects** | Mathematics, Science, Social Science, Kannada, English (+ future). Kannada and English names, colour, order. | Everyone, once published | Owner, Editor |
| **chapters** | Chapters of each subject, Kannada + English titles, description, order, free/premium, published/draft. | Everyone, once published (premium: Premium students) | Owner, Editor |
| **study_materials** | PDF notes, text notes, images, worksheets, revision sheets, important questions. Linked to subject and chapter. | Same rule | Owner, Editor |
| **question_papers** | Previous-year, model, practice, chapter tests, mocks. Year, paper code (e.g. 83-E), version (A/B), medium, paper PDF and solution PDF. | Same rule | Owner, Editor |
| **video_lessons** | YouTube links (no downloading or re-hosting), title, language, thumbnail, free/premium. | Same rule | Owner, Editor |
| **student_doubts** | A student's question, linked to subject/chapter, status pending → answered → resolved. | The student who asked + Support/Viewer/Owner | Student creates; Support/Owner change status only |
| **doubt_answers** | Admin answers. Kept forever; can be hidden, never deleted. | The student who asked + admins | Support, Owner |
| **user_subscriptions** | Who has Premium, start/end date, how (Razorpay, Google Play, or manual grant). | The student (own only) + Support/Viewer/Owner | Payments: only the future server. Manual grants: Owner only. |

**Your existing tables `profiles` and `user_data` are not changed.** Only one new rule is added to each: Owner/Support/Viewer admins may *read* them (to see student names and progress). Nobody can edit student progress from the dashboard.

The 5 subjects are pre-filled as **drafts**, so students see no change until you publish.

---

## 3. All security rules (RLS) in one table

RLS (Row Level Security) = the database itself checks every request. Even if someone copies the dashboard code, they can't get past it.

**Two-step rule for admins:** every admin power works only when the admin has signed in with password **and** a 6-digit authenticator code in that session (Supabase calls this `aal2`). A stolen password alone is not enough.

| Table | Visitor (logged out) | Student | Premium student | Viewer | Support | Editor | Owner |
|---|---|---|---|---|---|---|---|
| admin_roles | ✗ | ✗ | ✗ | read | read | read | read, add, edit, remove |
| admin_activity_logs | ✗ | ✗ | ✗ | read | read | read | read (no edit/delete for anyone) |
| profiles (existing) | ✗ | own only (unchanged) | own only | read all | read all | ✗ | read all |
| user_data (existing) | ✗ | own only (unchanged) | own only | read all | read all | ✗ | read all |
| subjects / chapters / materials / papers / videos | published + free | published + free | published (free + premium) | read all incl. drafts | read all incl. drafts | read + add/edit/delete | read + add/edit/delete |
| premium titles list (`premium_catalog`) | titles only | titles only | titles only | ✓ | ✓ | ✓ | ✓ |
| student_doubts | ✗ | ask; read own | ask; read own | read | read + change status | ✗ | read + change status |
| doubt_answers | ✗ | read answers to own doubts | same | read | read + write + hide | ✗ | read + write + hide |
| user_subscriptions | ✗ | read own | read own | read | read | ✗ | read + manual grant + cancel |
| Storage `content-public` | download by link | download by link | download by link | list | list | upload/replace/delete | upload/replace/delete |
| Storage `content-premium` | ✗ | ✗ | ✗ (gets 5-min link from server, later stage) | preview | ✗ | upload/replace/delete + preview | all |
| Student list with emails | ✗ | ✗ | ✗ | ✓ (logged) | ✓ (logged) | ✗ | ✓ (logged) |
| Overview numbers | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ |

Extra protections built into the database:
- The **last Owner can't be removed or demoted**, so you can't lock yourself out.
- A doubt sent by a student always starts as "pending" and is saved under their own account, even if someone fiddles with the request. Maximum 20 doubts per student per day (stops spam). Admins can't rewrite a student's question.
- **No fake payments:** the dashboard can't create a "Razorpay" or "Google Play" record. Only a manual grant, which must have an expiry date and records who gave it. Paid records can only be marked cancelled/refunded by an Owner, never extended.
- Students can't see raw payment data, even their own.
- **Premium files must be in the private bucket and free files in the public one.** The database refuses a mismatch.
- A chapter must belong to the subject you picked. A subject that still has chapters can't be deleted by accident.
- The student list **never returns passwords** or login secrets, and **admins are left out** of student counts.
- All text has length limits; YouTube IDs and colours are format-checked.

Full rule text is in the four migration files, each with comments in plain English.

---

## 4. How your Owner account is created securely

There is **no button, page or app call that can make someone an admin.** The first Owner can only be created from inside your Supabase dashboard, which only you can log into.

Steps (you'll do these with me, after approval):
1. **Protect the master keys first:** turn on 2-step verification for your **supabase.com**, **GitHub** and **Cloudflare** logins. Whoever controls these controls everything.
2. Supabase → **Authentication → Users → Add user → Create new user**.
   Use a **separate email only for admin work** (not your student test account). Use a long, unique password and tick "Auto Confirm User".
3. Supabase → **SQL Editor** → paste `supabase/manual/bootstrap_owner.sql`, put that email in the marked line, click Run. It refuses to run if an Owner already exists.
4. The first time you open the admin dashboard, it asks you to scan a QR code with an authenticator app (Google Authenticator, Microsoft Authenticator, Authy). From then on: password + 6-digit code.
5. Later, you add Editors/Support/Viewers from the dashboard (Owner only). Each must also set up the authenticator.

**If you lose your phone:** an Owner can't get in without the code. Recovery is done from the Supabase dashboard (remove the old authenticator from your admin user, then set up a new one). Once you trust someone, adding a second Owner is the safest backup.

---

## 5. How Cloudflare Access and Supabase login work together

Think of it as **two locked doors plus a guard inside**:

```
Someone opens admin.expovidya.com
        │
  Door 1: Cloudflare Access ── only emails on your list get a one-time code by email.
        │                       Everyone else never even downloads the dashboard page.
        ▼
  Door 2: Supabase login ───── admin email + password + 6-digit authenticator code
        │
        ▼
  Guard: database rules (RLS) ─ every single read/write is checked against admin_roles
                                and the role. This is the real protection.
```

Why both?
- **Cloudflare Access** keeps strangers and bots from even seeing the login page. It costs nothing (free for up to 50 users).
- But your Supabase address is public (the student website uses it too), so Cloudflare can't guard it. That's why **the database rules are what really decide** who can see or change what. Even someone who got past Door 1 and copied the dashboard code gets nothing without an admin role and the 6-digit code.

Setup (later, at deployment, with step-by-step screenshots-level guidance):
1. Cloudflare → Zero Trust → Access → Applications → Add **self-hosted** app for `admin.expovidya.com`.
2. Policy: "Allow" → Emails → your admin email(s). Login method: one-time PIN by email.
3. **Important gotcha:** Cloudflare Pages also gives every site a `something.pages.dev` address. That address must be protected too (Pages project → Settings → "Enable access policy" for preview deployments, and add the production `.pages.dev` address to the same Access app). Otherwise the dashboard page could be opened there (the database rules still protect the data).

---

## 6. Backups and how to restore

**Important fact:** these migrations **don't modify or delete** any existing table, row, student account or progress. They only *add* things. Even so, we back up first.

### Before applying (with you)
1. **Check your Supabase plan:** Supabase → Database → Backups. Paid (Pro) projects have automatic daily backups; Free projects may not. Tell me what that page shows.
2. **Download your student data yourself:** Table Editor → `profiles` → Export → CSV, and the same for `user_data`. Keep these files private on your own computer. They are children's data, so don't email or share them.
3. I save a **structure-only snapshot** (tables, rules, functions; no student data) into the branch, so we have a written record of "before".

### How to restore
- **Undo the admin changes:** run `supabase/manual/rollback_admin_dashboard.sql` in the SQL Editor. Tested: it removes only the new admin items and keeps students and their progress. Files in the two buckets must be removed first (the script tells you).
- **If student data were ever damaged** (not expected): Table Editor → table → Import data from CSV, using your downloaded files. Or, on a paid plan, Database → Backups → Restore.

---

## 7. How we'll apply it (only after your "approved")

1. Backups (section 6).
2. Apply **migration 1 only** → run Supabase's Security Advisor → you sign in on the live student website and check your progress still shows.
3. Same for migrations 2, 3 and 4, one at a time.
4. Create the Owner (section 4).
5. Run a short read-only check that the rules are in place on the real project.

If anything looks wrong at any step, we stop and use the undo script.

---

## 8. Risks to existing students and progress, honestly

| Risk | How likely / impact | What protects you |
|---|---|---|
| Student logins or progress broken | Very low. Existing tables, rules and sign-up trigger are not changed. | Tested; undo script; CSV backup; check after each step |
| Students seeing each other's data | None added. New rules only give access to verified admins. | 91 tests incl. "student A can't see B" |
| Admins seeing children's personal data | By design (names, emails, progress), for Owner/Support/Viewer only | Editors excluded; every view of the student list logged; keep the admin team small; DPDP consent before launch |
| Someone becoming admin | Needs your Supabase dashboard or an Owner + 6-digit code | 2-step on supabase.com/GitHub/Cloudflare; Cloudflare Access |
| Free draft files reachable by direct link | Files in the public bucket can be opened by anyone who has the exact link, even while the row is a draft | Random file names; upload sensitive drafts only when ready, or mark premium |
| Premium YouTube videos shared | Anyone with a YouTube link can watch, even "unlisted" | Use YouTube only for free videos for now; private video hosting can come later |
| Lost authenticator phone | Owner locked out until fixed in Supabase dashboard | Recovery steps (section 4); add a second Owner later |
| Security Advisor warnings | It may list "security definer functions" as notices | Expected: these are the admin functions, each checks the admin role first |
| Student website changes | None in this step. New content tables start empty and subjects are drafts | The website will only read them after a separate, reviewed change |

---

## 9. Not in this step (coming later, each for your approval)
- Server functions: block/unblock a student account, give a student a 5-minute premium file link, future Razorpay and Google Play verification.
- The admin dashboard screens (`admin/` folder).
- Student website: read published content from the database, "Ask a doubt" screen, premium lock, while keeping all current content.
- Importing your existing 13 Science chapters, 9 papers and Kannada lessons into the new tables.

---

## 10. What I need from you
1. Read this, and say **"approved"**, or tell me what to change.
2. Tell me what Supabase → Database → Backups shows (plan / backups available).
3. Choose the admin email you'll use for the Owner account (don't send me any password).
4. Turn on 2-step verification for supabase.com, GitHub and Cloudflare, if not already on.
