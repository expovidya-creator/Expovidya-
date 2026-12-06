# ExpoVidya — what the security tests prove, and what they don't (final)

Plain-language guide to the three kinds of tests. Every single check is listed by number in `SECURITY-TEST-CATALOGUE.md`.

| Kind | File | How many | Where it ran | Result |
|---|---|---|---|---|
| **A. Database checks** | `supabase/tests/rls_security_test.py` (→ `generated_security_checks.sql`) | 201 | Disposable Supabase project (Postgres 17) and local Postgres 16 | 201 / 201 on both |
| **B. Real end-to-end checks** | `supabase/tests/e2e/index.ts` | 103 | Disposable Supabase project, through its real login, 6-digit-code, API and file services | 103 / 103 |
| **C. Concurrency checks** | `supabase/tests/e2e_concurrency/index.ts` (Supabase) and `supabase/tests/concurrency_test.sh` (local) | 8 + 3 | Disposable Supabase project (two real connections) and local Postgres 16 | 8 / 8 and 3 / 3 |
| D. Lifecycle | (steps run by hand) | — | Disposable Supabase project | apply ✓, apply again ✓, undo ✓, re-apply ✓ |

**Nothing ran on your real project.** The disposable project has a copy of your two existing tables and their 6 rules, made from the Stage 1 inspection, and fake accounts only.

---

## A. Database checks: how they work

Every request that reaches Supabase is turned into a database session with a **role** (`anon` for visitors, `authenticated` for signed-in users) and the **login token's contents** (who you are, and whether you entered the 6-digit code). Each check switches to exactly that role and token, as student A, student B, a visitor, or each admin with and without the code. Then it tries something and records whether the database allowed it, refused it, or returned 0 rows.

Each check runs in its own safety bubble (a savepoint), so a refused attempt doesn't stop the rest.

### What they prove
| Group | In plain words |
|---|---|
| Student isolation & privacy (40) | A student only ever sees their own profile, progress, doubts, answers and subscription. **Deliberately using another student's ID** (reading, renaming, overwriting, deleting, moving rows to the other ID, calling admin functions with their ID) is refused or changes nothing, and afterwards the other student's data is checked to be unchanged. No admin role can read student tables directly; only the Owner gets emails and progress, through logged functions. |
| MFA (22) | Without the 6-digit code, an admin has no admin powers at all. A token claiming the code was entered while Supabase's session says otherwise is refused. Removing the authenticator or signing out ends access immediately. |
| Privilege escalation & Owner safety (22 + #0) | Nobody but an Owner with the code can add or change admins. Editor, Support and Viewer can't promote themselves, deactivate or remove the Owner. The last Owner can't demote, deactivate or delete themselves, and their login account can't be deleted. A normal handover to a second Owner works. Bootstrap refuses a second Owner. |
| Audit logging (12) | Opening the student list writes exactly one log row. Opening a student is logged with their ID. Nobody can insert, edit or delete log rows. The internal log helpers can't be called. A read-only request can't get student data. `admin_log_event` only accepts its two fixed actions and records the real caller. |
| Table permissions & RLS coverage (4) | No API role holds TRUNCATE, REFERENCES or TRIGGER on the 10 new tables, and RLS is on for all of them. A signed-in user, even the Owner through the API, can't empty a table. |
| Content (22) | Drafts are visible only to Owner and Editor. Viewer and Support see nothing beyond what the public sees. Only Owner and Editor can change content. Kannada text is stored correctly. A material's chapter must belong to its subject. |
| Storage (20) | Free files are readable only while published (and while their subject and chapter are published). Unpublishing hides them again. Premium files are readable only by Owner and Editor. Only Owner and Editor can upload. |
| Premium & subscriptions (24) | Students can't grant, extend, copy or move Premium. Fake payment records are refused. Premium rows are readable only with an active subscription. Premium files are refused by guessed path, same-name tricks and flipping rows to free. |
| Doubts (33) | Students ask and read only their own doubts and answers. Support sees only the student's name and class. Answers and status changes go through logged functions. Questions can't be rewritten. Hidden answers disappear for the student. |

### What they do NOT prove
- **That Supabase's own services behave the same way.** They imitate requests inside the database; they don't send real web requests. That's what part B is for.
- **Your real project.** They ran on a copy of your existing tables, built from my inspection notes, not on your actual database.
- **Concurrency.** Each check runs alone. Part C covers that.
- **The website, the Android app, or the future admin screens.** Those don't exist for this feature yet.

---

## B. Real end-to-end checks: how they work

A small test program inside the disposable project creates 6 fake accounts (Owner, Editor, Support, Viewer, two students). It signs in with real passwords, enrols a real authenticator and types real 6-digit codes, then calls the real Supabase web API and Storage service, exactly as a browser or a modified app would.

### What they prove
- Supabase really issues "password only" vs "code entered" sessions, and our rules respond correctly to both.
- **A token edited by hand to claim the code was entered is rejected by Supabase.**
- Signing out, removing the authenticator, or a broken token immediately stops admin access.
- Real file uploads and downloads follow the rules. Draft files are refused, published free files download, and unpublishing refuses again. Premium files are refused for visitors, students (even Premium ones), guessed paths, "public" links and temporary-link requests. Editors can preview.
- **The ID tricks work the same through the real API:** student A reading, renaming, overwriting, deleting or upserting student B's data, reading B's doubt, answers or subscription, or calling admin functions with B's ID. All refused or 0 rows, and B's data is checked unchanged afterwards.
- A read request made as an HTTP GET can't fetch student data (HTTP 405), because the log entry can't be written.
- One behaviour is **recorded, not prevented**: a temporary link created *before* a free file was unpublished kept working until it expired (HTTP 200).

### What they do NOT prove
- Behaviour under heavy load, or many users at once.
- Supabase's own protection against password guessing (rate limits). That's Supabase's job and wasn't tested here.
- Email delivery (password reset, confirmation emails).
- That the deployed copy of the test program was byte-for-byte identical to the file. It was pasted in, while the SQL files were fingerprint-checked. The file in the ZIP is the one that was deployed, apart from the copy step.
- Anything about the real project, Cloudflare Access, or the future admin screens.

---

## C. Concurrency checks: how they work

Two separate database sessions run at the same time. The first holds its change open for 3 seconds while the second tries a conflicting change.

### What they prove
- Two simultaneous bootstrap runs produce exactly one Owner.
- Two Owners demoting themselves, or each other, at the same moment always leave at least one Owner.
- **Control:** with the lock removed, the same tests ended with **zero Owners**. So the lock is what protects you, and the gap was real.

### Also run on Supabase
The same scenarios ran on the disposable Supabase project, through a test Edge Function that opens two real database connections at once: **8 / 8**. That includes the control run, where removing the lock produced 0 Owners on Supabase too, and a re-check after the lock was restored.

### What they do NOT prove
- More than two people acting at exactly the same time. The lock makes all of them wait in line, so the result is the same, but only two were tested.

---

## D. Lifecycle checks (disposable project)

- Applied all 4 migrations, then again on top: no errors, no duplicates, your 6 existing student rules unchanged.
- **Undo** (as a forward migration): refused while files remain. After the buckets were deleted, only `profiles` and `user_data` remained, migration history was unchanged, accounts were the same, and progress was byte-identical. Then re-applied and all checks passed again.
- Undo with student data deliberately changed mid-way (local): the whole undo cancelled itself and the data stayed intact.
- A dropped connection during an undo attempt left nothing half-done.

---

## Things no test here covers
- Your real database: it hasn't been touched, by your instruction.
- Human misuse by a trusted Owner. The log records it but can't stop it.
- Anyone with access to your **supabase.com account**: the dashboard's SQL editor bypasses all of these rules. Protect that account with 2-step verification.
- Legal requirements for children's data (DPDP Act parental consent).
- A professional penetration test by an independent security company.
