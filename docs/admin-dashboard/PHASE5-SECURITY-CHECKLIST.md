# Phase 5 — Supabase security settings (status 6 Dec 2026, 15:20 UTC)

Checked read-only on the live project `expovidya` (bplcotcjkgxgyzbozukb). Nothing was changed.
Claude's tools cannot change Supabase Authentication settings, so items 5.1–5.4 are **your** clicks.

| # | Setting | Status now | Who | What to do |
|---|---|---|---|---|
| 5.1 | Leaked-password protection | **OFF** (security advisor: `auth_leaked_password_protection`) | YOU | Authentication → Sign In / Providers → Email → turn on "Prevent use of leaked passwords". Supabase offers this only on the **Pro plan**. If the switch is greyed out on the Free plan, see note A. |
| 5.2 | TOTP (authenticator app) MFA | The Owner has **0 authenticators** and has never signed in (expected) | YOU | Authentication → Multi-Factor → check **TOTP = Enabled** (it is on by default). Leave Phone MFA off. You enrol your authenticator at your first dashboard sign-in (stage D). |
| 5.3 | Site URL + redirect URLs | Not readable with Claude's tools | YOU | Authentication → URL Configuration. **Site URL** = `https://expovidya-creator.github.io/Expovidya-/` **until expovidya.com is live**. If you set expovidya.com before then, student confirmation and reset emails will link to a site that doesn't exist. **Redirect URLs**: `https://expovidya-creator.github.io/Expovidya-/**`, and later `https://expovidya.com/**`. The admin dashboard needs no redirect URL because it sends no emails. |
| 5.4 | Email sender (SMTP) | Default Supabase sender (only a few emails an hour) | YOU | Authentication → Emails → SMTP settings. Needs a sender address on your own domain (for example `no-reply@expovidya.com`) from a provider such as Brevo, Resend or Zoho. Do this before real students sign up. |
| 5.5 | Two-step login on the accounts that control everything | Unknown | YOU | Turn on 2FA for your **supabase.com** account and your **GitHub** account. Anyone who gets into those can bypass every database rule, so this matters more than any setting above. |
| 5.6 | Security advisor: 11 "SECURITY DEFINER function executable" warnings | Expected, no action | — | These are the planned admin functions. Each checks the admin role and MFA inside before doing anything, which was verified in the Phase 3 tests (201/201 + 103/103). The one marked anon, `premium_catalog`, returns only titles of published Premium items, by design. |
| 5.7 | Cloudflare Access in front of admin.expovidya.com (including `*.pages.dev` previews) | Not yet: no deployment exists | YOU + CLAUDE | Done at the deploy stage (roadmap stage C), only with your approval. |

**Note A (Free plan):** if leaked-password protection is not available, set Authentication → Passwords → minimum length to at least 10 characters, and use a long, unique password for the admin account. The database already refuses every admin action without the authenticator code, so a stolen password alone cannot reach admin data.

**After you finish 5.1–5.4**, reply "Phase 5 done". I'll re-run the security advisor (read-only) to confirm 5.1. I can't see 5.2–5.4 with my tools, so I'll take your word for those.
