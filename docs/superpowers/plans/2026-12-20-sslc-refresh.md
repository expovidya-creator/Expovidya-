# SSLC refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Readable subject colours, warmer cards, a More tab on phones and phone-friendly notes tables for SSLC.

**Architecture:** Everything lives in `index.html` (CSS vars, `shell()`, `home()`, a new `more()` page, `loadEvn()`). A Python Playwright check script drives the page in local mode (no Supabase) at 390 px and 1280 px.

**Tech Stack:** Vanilla JS/CSS single page, Python Playwright + system Chrome for checks.

**Spec:** `docs/superpowers/specs/2026-12-20-sslc-refresh-design.md`

## Global Constraints
- Light-mode subject colours: `--sci:#137A5F`, `--mat:#A86400`, `--soc:#C2410C`; dark mode keeps `#1F9D7A`, `#D18B0B`, `#E4572E`.
- Card colour light `#FDF8EF`; background stays `#FAF6EE`.
- Degree students' nav unchanged (Home, Mini, Profile).
- Bump `sw.js` cache to `ev-v22`.

## Review Focus
- Degree student on a phone → bottom bar still Home, Mini, Profile; `#more` redirects home with the Degree toast.
- A table with no `<th>` row, or a `.hdfig table.parts` → left as a normal table.
- Table cells containing `<b>`, `<br>` or lists → markup kept inside the card.
- Dark mode on `#more` → switch reflects and toggles the theme.
- Laptop width (1280 px) → sidebar and tables unchanged, More tab hidden.

---

### Task 1: Colours and cards
**Files:** Modify `index.html` (`:root` vars, `SUB.*.hex`, `SUBC`), `sw.js`.
- [ ] Set the vars with `light-dark(deep, today)`; `SUB` hex and `SUBC` to the deep values (white text sits on them in both modes); `--card` light `#FDF8EF`.
- [ ] Check: `tools/check_sslc.py` asserts computed `--sci` on body is `rgb(19, 122, 95)` in light mode.
- [ ] Commit.

### Task 2: More tab and `#more` page
**Files:** Modify `index.html` (`BNAV`, `navFor`, `shell`, `APP`, router, new `more()`).
**Produces:** route `#more`; `BNAV` last item `['more','More','menu']` for SSLC; Degree keeps `profile`.
- [ ] Check (failing first): at 390 px the bottom bar labels are `Home, Subjects, Mini, Papers, More`; tapping More shows tiles linking `#help`, `#stream`, `#science-games`, `#friends`, `#profile-saved`, `#help-line`; rows `#profile-goals`, dark mode switch `[data-tt]`, `#profile-account`, `#logout`. More is highlighted on `more`, `profile*`, `friends`, `notifications`, `stream`, `help`.
- [ ] Implement, run check, commit.

### Task 3: Phone home additions
**Files:** Modify `index.html` (`home()`, CSS `.mob`).
- [ ] Check: at 390 px home shows the countdown chip (or "Set exam date" link), a link `#help` "Ask a doubt", and a `#stream` card; at 1280 px those phone-only blocks are hidden.
- [ ] Implement with a `.mob` class hidden above 900 px; commit.

### Task 4: Phone tables
**Files:** Modify `index.html` (`loadEvn` → `evnTables(el)`, CSS under `@media(max-width:640px)`).
**Produces:** `evnTables(root:Element):void` — for each `.evn table` not inside `.hdfig` whose first row has ≥3 `th`, add class `cmp` (plus `cmp3` when exactly 3) and `data-th` on each later cell.
- [ ] Check: open `#science-notes` chapter 3 lesson at 390 px; Metals table has class `cmp cmp3`, a `td` has `data-th="Metals"`, rows render as blocks; at 1280 px it is still `display: table`-like rows; `<b>mercury</b>` still present.
- [ ] Implement, run check, commit.
