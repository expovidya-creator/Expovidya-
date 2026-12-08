# ExpoVidya Admin Dashboard — implementation roadmap

Branch: `admin-dashboard-ui` (built on `admin-dashboard-db`). Not merged, not deployed.
Uses the 4 production migrations as they are. **No database change is part of this branch.**

**Current status:** see [`STATUS.md`](STATUS.md) (updated 8 Dec 2026).

## Your requirements → what the existing database provides → dashboard v1

| Requirement | Database (already live) | Dashboard v1 (this branch) |
|---|---|---|
| Secure Owner login with authenticator MFA | Every admin rule needs an active role **and** an aal2 session **and** a verified TOTP factor | Email + password → first time: QR setup of the authenticator app; after that: a 6-digit code at every sign-in. Non-admins and deactivated admins are refused before MFA. 30-minute idle sign-out. Session lives only in the browser tab. |
| Kannada and English content | `*_en` / `*_kn` columns on every content table; `language` / `medium` (en, kn, both) | English and ಕನ್ನಡ fields side by side; Kannada shown in lists; "Kannada missing" filter; overview counts missing Kannada titles per subject |
| Subjects, chapters, lessons | `subjects`, `chapters`, `study_materials` | Full create / edit / publish / delete. **Lessons = "Lessons & notes"** (study_materials, type "Lesson / text notes" with a long lesson-text field). The database has no separate lessons table and none was added. |
| Video, PDF, study material | `video_lessons`, `question_papers`, `study_materials` + private buckets `content-free` / `content-premium` | YouTube or https links (YouTube ID read automatically), PDF/image upload (50 MB max), 5-minute preview links, replace or remove files, files deleted with their item |
| Free / premium controls | `is_premium` on every item; database refuses a file in the wrong bucket | Premium switch on every item. Changing Free ↔ Premium **moves the file** to the matching bucket automatically, with a warning. Question papers: free paper + Premium solution. Payments: **not touched**. |
| Student doubts | `admin_list_doubts`, `admin_get_doubt`, `admin_answer_doubt`, `admin_set_doubt_status`, `admin_set_answer_visible` (all logged) | Queue (waiting first), open, answer, resolve or reopen, hide or show an answer. Student text is always shown as plain text. |
| Student activity statistics | `admin_overview_stats` (totals only); Owner: `admin_list_students` / `admin_get_student` (logged) | Overview: students, active in 7 days (%), Premium, doubts waiting, content totals; published/total per subject. Owner: student list, search, detail (progress summary + raw data, Premium history). |
| Admin roles and permissions | `admin_roles` (Owner only), last-Owner guard | List, add by account email, change role, deactivate, remove. Menus follow the role: Editor = content; Support = doubts; Viewer = statistics. The database enforces this, not the page. |
| Audit logs | `admin_activity_logs`, written only by the database | Filter by action and area; before → after for every changed field; Owner sees everyone, others see only their own actions. Dashboard sign-in and sign-out are logged. |

### Security of the page itself
- No third-party code. The page talks to Supabase through a small client in `admin/js/api.js`, so the Content Security Policy allows **only this site's own scripts**.
- Nothing typed by students or admins is inserted as HTML. Text is always set as plain text. A test doubt containing `<script>` is displayed harmlessly.
- `_headers`: CSP, frame-ancestors none, HSTS, no-referrer, noindex, no-store. `robots.txt` blocks search engines.
- The public key in the page is the same publishable key the student site already uses. All protection is in the database.

## Stages

| Stage | What | Status | Needs your approval for |
|---|---|---|---|
| A | Dashboard v1 code + browser tests against a fake backend (35/35) | **Done** on branch `admin-dashboard-ui` | — |
| 5 | Supabase settings (PHASE5-SECURITY-CHECKLIST.md) | Waiting for you (re-checked 8 Dec: leaked-password protection still OFF) | your clicks |
| B | **Real-backend test on the disposable project**: create 4 test accounts there (owner, editor, support, viewer) and run the same browser test against real Supabase Auth, MFA, Storage and database rules | Not started | Writing to the **disposable** project (test users, admin rows, files) |
| C | Deploy: Cloudflare Pages project with root folder `admin/`, domain `admin.expovidya.com`, Cloudflare Access (only your email, one-time code), Access also on `*.pages.dev` | Not started | Deploy; needs the domain on Cloudflare |
| D | Your first sign-in on production: set up the authenticator; I confirm read-only that exactly 1 verified TOTP factor exists and the login was logged | After C | — |
| E | Student site reads content from the database (Subjects → Chapters → Lessons/Papers/Videos), import of today's built-in Science, papers and Kannada content into the database, "Ask a doubt" form for students | Not started | Changes to the live student site; content import writes to production |
| F | Premium files for subscribers: server function that gives a 5-minute link after checking an active subscription | Not started | Edge-function deploy. **Payments stay off.** |
| G | Payments (Razorpay web, Google Play Billing) | Not started | Explicit approval; legal and business checks |
| H | Extras: block or unblock students (server function), detailed activity statistics (daily active, per-subject progress), DPDP parental consent | Not started | **Database changes**: each would be a new migration for your approval |

## Before this branch is ever merged into main
GitHub Pages serves `main`, so merging would also publish `admin/` at `expovidya-creator.github.io/Expovidya-/admin/`, without Cloudflare Access. The student site's service worker would also cover that folder. That isn't a data risk, because the database enforces everything, but it's an unprotected second copy. Options at stage C: deploy the admin site from this branch only, or exclude `admin/` from Pages. Decision needed then.

## Known limits of v1 (no database change made to work around them)
- Detailed activity statistics (daily or weekly charts, per-subject progress across students) need a new aggregate function: stage H.
- Admins are listed by their label (note) and ID. Admin emails are not readable from the browser by design.
- A lost authenticator phone can't be reset from the dashboard. You remove the factor in Supabase → Authentication → Users.
- Doubt answers can't be edited, only hidden and replaced, so the original answer stays in the log.
- Video thumbnail upload isn't in v1. The column exists, and YouTube thumbnails are used.
- The student site doesn't read this content yet (stage E). Publishing in the dashboard has no visible effect for students until then.
