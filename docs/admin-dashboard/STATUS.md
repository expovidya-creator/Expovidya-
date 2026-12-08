# ExpoVidya Admin Dashboard — current status

**As of 8 Dec 2026.** Read-only review: repository branches, Supabase migrations, live project
checks, security advisor and the earlier security documents. **Nothing was changed** in
Supabase, production settings or application code, and nothing was deployed.

Previous status (6 Dec 2026): [`archive/STATUS-2026-12-06.md`](archive/STATUS-2026-12-06.md).

## Summary
The dashboard code is built and the production database is ready. What remains is
**Phase 5 (Owner's manual Supabase settings)**, a real-backend test, deployment, and the
Owner's first sign-in.

## Checks made on 8 Dec 2026 (read-only)

| Check | Result |
|---|---|
| Frontend points at the production project | Yes. `admin/js/api.js` uses `https://bplcotcjkgxgyzbozukb.supabase.co` (`expovidya`). The publishable key matches the live key `default`. The student site on `main` uses the same URL and key. CSP `connect-src` allows only that project. No reference to the disposable project (`cmhuajmvcbvpbdjiboxw`). |
| Service-role / secret keys | None in `admin/`, `docs/` or `tests/`. "service_role" appears only as a database role name in two migrations (a grant and a role check), not as a key. |
| Migrations on production | 5: `20261202054846` init, `20261206131741` admin_foundation, `20261206132742` content_tables, `20261206132945` doubts_and_subscriptions, `20261206133047` storage_and_admin_functions. |
| Storage buckets | `content-free` and `content-premium`, both private. |
| Owner account | Exactly 1 `admin_roles` row: role `owner`, active, user `38c5a483-4061-4167-99a6-5c18f9936f8d` = expovidya.admin@gmail.com, email confirmed. |
| Owner sign-in / MFA | Never signed in; 0 TOTP factors. Expected: the authenticator is set up at the first dashboard sign-in (stage D). Until then the database refuses every admin action. |
| Audit log | 1 row: id 1 `bootstrap_owner`. |
| Security advisor | 11 expected SECURITY DEFINER warnings for the admin functions, plus `premium_catalog` callable by anon (titles of published Premium items only, by design). **Leaked-password protection: still OFF.** No new findings. |
| Disposable project | 13 test users, 0 admins, 2 buckets. Dashboard not yet tested against it. |

## ✅ Completed
1. Database design, security review and the 4 admin migrations.
2. Security tests on the **disposable** project: 201 database checks, 103 real end-to-end checks, concurrency and lifecycle (undo) checks. All passed.
3. Production: migrations applied, Owner bootstrapped and logged, health check passed.
4. Dashboard v1 on branch `admin-dashboard-ui` (`admin/`): TOTP sign-in, bilingual content, files, Free/Premium, doubts, students, roles, activity log, 30-minute idle sign-out.
5. Browser smoke test `tests/admin-ui/smoke_test.py`: 35/35, against a **fake** backend.
6. Cloudflare security headers (`admin/_headers`) and `robots.txt` prepared.

## ⏳ Pending — Phase 5: awaiting the Owner's manual completion
Details: [`PHASE5-SECURITY-CHECKLIST.md`](PHASE5-SECURITY-CHECKLIST.md). Claude's tools cannot change these settings.

| # | Setting (Supabase dashboard) | Status 8 Dec |
|---|---|---|
| 5.1 | Authentication → Email → "Prevent use of leaked passwords" ON (Pro plan; otherwise minimum password length ≥ 10) | **OFF** (advisor) |
| 5.2 | Authentication → Multi-Factor → TOTP = Enabled; Phone off | Not confirmed |
| 5.3 | Authentication → URL Configuration → Site URL `https://expovidya-creator.github.io/Expovidya-/`, redirect URL same + `**` | Not confirmed |
| 5.4 | Authentication → Emails → custom SMTP sender | Not done (default sender) |
| 5.5 | 2-step login on the supabase.com and GitHub accounts | Not confirmed |

When finished, the Owner replies **"Phase 5 done"**; Claude then re-runs the security advisor (read-only).

## ⏳ Pending — Claude's work, each needs Owner approval
7. **Stage B**: real-backend test on the disposable project (test Owner, Editor, Support, Viewer; real Auth, MFA, Storage, rules). This is the main untested area: the dashboard has only run against a fake backend.
8. **Stage C**: Cloudflare Pages (root `admin/`), `admin.expovidya.com`, Cloudflare Access (Owner's email only), also on `*.pages.dev`.
9. **Stage D**: Owner's first sign-in and TOTP setup; Claude confirms read-only: 1 verified factor and the sign-in logged.
10. Delete the disposable project after stage B.

## ⛔ Blocked
- **Stage C** — needs `expovidya.com` on Cloudflare, and a decision on keeping `admin/` off GitHub Pages (merging this branch into `main` would publish an unprotected copy at `…github.io/Expovidya-/admin/`).
- **Stage D** — waits for stage C.

## Later (not needed to finish the dashboard)
- E: student site reads content from the database, content import, "Ask a doubt" form. Until then, publishing in the dashboard has no visible effect for students.
- F: Premium file links (edge function). G: payments (off).
- H: block/unblock students, detailed statistics, DPDP parental consent (new migrations).
