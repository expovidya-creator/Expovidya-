# SSLC refresh: colours, More tab, phone tables (20 Dec 2026)

## Why
Testers said some things are hard to find on phones. White text on the Science, Maths and Social colours is hard to read (2.8–3.7:1). Tables in notes are cramped on phones. This is step 1; PUC gets its own look next, then Degree.

## What changes (light mode; dark mode keeps today's subject colours)
- Subject colours: Science #1F9D7A → #137A5F, Maths #D18B0B → #A86400, Social #E4572E → #C2410C (white text 4.7–5.3:1). Kannada purple unchanged. Decorative uses (splash spinner, gradients, profile-card bubbles, illustrations) stay as they are.
- Cards slightly warmer: #FFFCF6 → #FDF8EF. Background stays cream #FAF6EE.
- Phone bottom bar: Home, Subjects, Mini, Papers, **More** (Profile moves into More). Degree students keep Home, Mini, Profile.
- New `#more` page: profile row, tiles (Ask a doubt, Stream guide, Science games, Friends, Saved, Help), exam date, dark mode switch, Settings, Log out. Works on laptop too, but the laptop sidebar is unchanged.
- Phone home: exam countdown next to the greeting, an "Ask a doubt" row and a Stream guide card (phone only).
- Phone notes tables (≤640 px): tables with 3+ columns and a header row turn into one card per row; first cell is the card title, other cells are labelled with their column name. 3-column tables show the two answers side by side; wider tables stack. Laptops keep normal tables. Figure part tables (`.hdfig`) are left alone.

## Approaches considered
1. Edit each content file's tables by hand — rejected, 100+ tables, Social Part 1/2 too.
2. Convert tables on phones in CSS + a few lines in `loadEvn` that add column labels — chosen.
3. Separate phone layout file — rejected, duplicates the app.

## Not in scope
PUC and Degree looks (next steps), other pages' layout, stream-guide.html and science-games.html colours.
