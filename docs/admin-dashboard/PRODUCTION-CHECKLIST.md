# ExpoVidya — checklist before applying the admin migrations to the real project

Nothing on this list has been done on your real project. Each step needs your go-ahead.
**You** = something only you can do (your accounts). **Claude** = I do it after your approval.

## A. Decisions and approvals
- [ ] **You:** approve the database design (revision 4 review) or request changes.
- [ ] **You:** decide on Viewer and published content (option A: as now, the same as the public; option B: Viewer blocked from all content, see the clarification note).
- [ ] **You:** pick a date and time with few students online. Applying takes a few minutes.
- [ ] **You:** choose the separate admin email for the Owner account (not a student account).

## B. Protect the master accounts (before anything else)
- [ ] **You:** turn on 2-step verification for your **supabase.com** account.
- [ ] **You:** turn on 2-step verification for your **GitHub** account.
- [ ] **You:** turn on 2-step verification for your **Cloudflare** account (when created).
- [ ] **You:** install an authenticator app on your phone (Google Authenticator, Microsoft Authenticator or Authy).

## C. Read-only checks on the real project (Claude, after approval; no changes)
- [ ] Confirm the real schema matches what was tested: tables `profiles`, `user_data`, their 6 rules, the sign-up trigger, no existing `private` schema, no tables or types with the same names, no storage buckets named `content-free` / `content-premium`.
- [ ] Copy the existing migration `init_profiles_and_user_data` into `supabase/migrations/` on the branch, so Git matches the real history.
- [ ] Check the Security Advisor; look at the `handle_new_user()` item (pre-existing, not from these migrations) and report.
- [ ] Re-run the full test suite once more on the disposable project against the final files (already passing; a final confirmation).

## D. Backups (on the day)
- [ ] **You:** Supabase → Database → Backups: note what your plan offers (free plan: likely no downloadable backups).
- [ ] **You:** Table Editor → `profiles` → Export → CSV; same for `user_data`. Keep the files private on your computer; they are children's data.
- [ ] **Claude:** record row counts and a fingerprint of `user_data` (read-only), to compare after applying.

## E. Apply (on the day, one step at a time, stop at any problem)
- [ ] **Claude:** apply migration 1 → check the Security Advisor → **you** sign in on the live student website and confirm your progress shows.
- [ ] **Claude:** apply migration 2 → same check.
- [ ] **Claude:** apply migration 3 → same check.
- [ ] **Claude:** apply migration 4 → same check; confirm the two buckets are private.
- [ ] **Claude:** compare student counts and the fingerprint with step D. They must be identical.
- [ ] **Claude:** rename the 4 migration files on the branch to the versions Supabase recorded, so `migration list` shows local = remote.

## F. Create the Owner (on the day)
- [ ] **You:** Authentication → Users → Add user (the admin email, strong unique password, auto-confirm).
- [ ] **You:** SQL Editor → paste `supabase/manual/bootstrap_owner.sql` with your admin email → Run. Expect "Done: … is now the ExpoVidya Owner".
- [ ] **Claude:** read-only check that exactly one Owner exists and the audit log has the `bootstrap_owner` entry.
- [ ] The authenticator is set up when you first sign in to the admin dashboard (a later stage). Until then, the Owner has no admin powers (by design: no code, no access).

## G. Settings to fix at or before launch (you, in the Supabase dashboard)
- [ ] Authentication → Policies (password security): turn on **leaked-password protection**.
- [ ] Authentication → Multi-Factor: confirm **TOTP is enabled**.
- [ ] Authentication → URL configuration: correct Site URL (expovidya.com) and redirect URLs (also admin.expovidya.com when ready).
- [ ] Authentication → Emails: set up a proper email sender (custom SMTP). The default sender is limited.

## H. After applying
- [ ] **Claude:** read-only verification on the real project: every new table has RLS on; the function permissions match the review table; the student rules are unchanged; history and Git agree.
- [ ] **Claude:** update the review and status documents with the real results.
- [ ] **You:** delete the disposable project `expovidya-disposable-test` (Settings → General → Delete project).
- [ ] Merge the branch into `main` only when you approve it (the student website is unaffected by these files).

## I. Not part of this step (each needs its own review later)
- [ ] Admin dashboard screens (`admin/`) and Cloudflare Pages + Cloudflare Access (also protect the `*.pages.dev` address).
- [ ] Server functions: block/unblock student, `premium-file-link` (5-minute links), Razorpay and Google Play verification.
- [ ] Student website: read content from the database, "Ask a doubt" screen, premium locks.
- [ ] Importing the existing Science chapters, papers and Kannada lessons.
- [ ] **Legal:** DPDP Act verifiable parental consent for under-18 users, plus Terms and Privacy pages, before the public launch.

## If something goes wrong
- Stop at the step where it happened; nothing later is applied.
- Each migration is all-or-nothing, so a failed step changes nothing.
- To undo applied steps: export new-table data you want to keep, delete the two buckets in Storage, then apply `rollback_admin_dashboard.sql` as a new forward migration. Tested: student accounts and progress stay byte-identical.
