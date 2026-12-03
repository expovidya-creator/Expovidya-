# ExpoVidya

Learning made clear for Class 10 — Science, Maths and Social Science with visual lessons, small games, tests and solved previous papers.

## What this is

A working **prototype** of the ExpoVidya student web app. The whole site is one file: `index.html` (HTML, CSS and JavaScript together). Open it in any browser — no build step or install needed.

- Laptop: left sidebar · Phone: top bar + bottom tabs
- Light and dark mode (Profile → Settings)

## Features

- Landing page, sign-in / create account, "Continue with Google" (prototype), remembered login
- Home: continue learning, today's plan, progress, previous papers
- My subjects: 3D study-room shelf with swipe, book-opening animation, index card and topic search
- Subject pages: Notes, Lesson summary, Videos (placeholder), Tests (5 questions with scoring), memory-match Games
- Science (Karnataka SSLC Part 1 — chapters 1, 2, 5, 6, 11, 12): Notes = exercise questions and answers; Chapters = full chapter notes with diagrams and memory tricks (`content/science/`); 3D model tab (`chemical-reactions-3d.html`); chapter-wise PDF downloads (`downloads/science/`); works offline through `sw.js`
- Mini: short animated reel-style lessons with captions and device-voice narration
- Friends: invite, search, chat, share notes, study-together room with focus timer, block / report
- Notifications, Profile (stats, badges, certificates, goals, settings), Help, Stream guide

## Prototype limits

- All data is saved only in the browser on one device (localStorage). No real accounts, server, chat or Google sign-in yet.
- Sign-in screens are demos: passwords are not checked or stored.
- Only Chapter 1 of each subject has notes and summary; videos and solved papers are placeholders.
- `hello@expovidya.com` and invite links are placeholders.

## Live site

https://expovidya-creator.github.io/Expovidya-/ (GitHub Pages, served from the `gh-pages` branch)

## Project notes

- [Website build status](notes/website-status.md)
- [Logo guidelines](notes/logo-guidelines.md)
- [Video explainer concept](notes/video-explainer-concept.md)

## Run locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Before a real launch

Real accounts and server, Terms and Privacy pages, India's DPDP Act rules for under-18 users, and chat moderation.

© 2026 ExpoVidya
