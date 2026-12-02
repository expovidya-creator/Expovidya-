# ExpoVidya website — build status (2 Dec 2026)

Live site: https://expovidya-creator.github.io/Expovidya-/ (GitHub Pages, `gh-pages` branch)
Working copy: https://claude.ai/artifact/HTPbGXBQVex2peyNJPWsCF (one responsive page: laptop sidebar, phone top bar + bottom tabs).

## Look
- Soft cream backgrounds in light mode, charcoal + silver (matches logo), Poppins headings, Inter body
- One fixed colour per subject everywhere (Home cards, subject pages, shelf, profile, search): Science green #1F9D7A, Maths gold #D18B0B, Social Science coral #E4572E
- Dark mode switch lives in Profile → Settings (and laptop sidebar)

## Built
- Landing page, Student sign-in with "Continue with Google" (prototype), remembered login ("Continue as …")
- Home: continue learning, today's plan, progress, papers
- My subjects: 3D study-room shelf (desk + chair), endless smooth swipe with light blur/wobble, book-opening animation, swipeable info card with index, search (chapters, topics, key points, test questions) and Help button
- Subject pages: Notes, Lesson summary, Videos (placeholder), Tests (5 questions, scoring), Games (memory match per subject)
- Mini tab: 6 animated reel-style lessons with captions, narration (device voice), like/save/share, double-tap Mini to refresh
- Friends (top bar): invite, search, chat, share notes, study-together room with timer, block/report
- Notifications (top bar): friend requests, messages, updates
- Profile: Overview (stats, compact subjects, badges + certificates with tap-to-open details, stream guide card), Goals, Settings (preferences, privacy, help & support, account)
- Help, Stream guide, Previous papers list (solutions placeholder)

## Removed (2 Dec 2026)
- Parent section fully removed from the site and the code (parent portal, parent sign-in, parent view, link code). Old parent links go to Home.

## Before real launch
- Placeholder contact email and invite links on expovidya.com — confirm domain
- Real accounts/server; Terms and Privacy pages; check India's DPDP Act rules for under-18 users; chat moderation

## Prototype limits
- Data saved only in one browser on one device; no real accounts, chat, Google sign-in or reminders
- Only Chapter 1 of each subject has notes/summary; videos and solved papers are placeholders

## Suggested next steps
1. Test with 5–10 Class 10 students
2. Solved previous papers page
3. Fill chapter content (notes, summaries, tests)
4. Video lesson page, diagram practice
5. Plan for a real app (server, logins)
