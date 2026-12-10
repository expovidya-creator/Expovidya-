# ExpoVidya Admin (admin.expovidya.com)

Plain HTML + JavaScript modules, no build step, no third-party code.

- `index.html` — page shell (strict Content Security Policy)
- `js/api.js` — minimal Supabase client (Auth incl. TOTP MFA, data, storage)
- `js/app.js` — sign-in, authenticator setup/verify, menu by role, idle sign-out
- `js/content.js` — subjects, chapters, lessons & notes, question papers, videos, files
- `js/people.js` — overview (with "Needs your attention"), doubts, students, admins, activity log
- `js/planned.js` — Chat safety, Reports, Announcements, Payments, Settings: shown as "Soon", not connected to any data yet
- `js/icons.js` — side-menu icons
- `_headers` — Cloudflare Pages security headers; `robots.txt` — no indexing

Deploy (only after approval): Cloudflare Pages, root directory `admin`, no build command;
protect the site and its `*.pages.dev` addresses with Cloudflare Access.

Test (fake backend, never the real project): `python3 tests/admin-ui/smoke_test.py`
