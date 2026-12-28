# EXO study helper: design (27 Dec 2026)

**Why.** Students want to know how they are studying, what to do next, and get doubts and exam questions answered in one place.
**Approved by the owner:** version 1, answers from ExpoVidya's own notes, no paid AI, on a test branch.

## Approaches
1. **Own notes and fixed rules (chosen).** No fees, stays in the syllabus, works for minors. It cannot chat freely.
2. Paid AI model from day one. Understands more, costs money, needs safeguards for under-18s. Can be added later behind the same screen (`exoAnswer`).

## What it does
- `#exo` page. "Ask EXO" button on Home, Subjects (and each subject page), Profile and Previous papers. Score card in Profile. Not shown to Degree students.
- **EXO Score** = 45% tests + 25% chapters done + 20% regularity + 10% practice (`EXO_W`, `exoCalc`).
  - Tests: average of the last 3 tests in each subject, then averaged over subjects with a test. English uses its last test only.
  - Chapters: done out of all 80. Regularity: study days in the last 14. Practice: finished Science, Maths and Social chapters that were also tested.
  - No test taken: no score is shown.
- **Next steps:** 3 actions, ordered by how many score points are being lost.
- **Important questions** by chapter: `content/help/important.json` (358, from our notes and English lessons). Maths has no marked list, so textbook questions are shown and labelled as such.
- **Question codes:** `exo_open_code` in Supabase. Codes and questions are never in the website files. 10 wrong tries an hour. Migration `20261227090000_exo_question_codes.sql` applied 28 Dec 2026.
- **Safety:** messages about self-harm, abuse or stress get a caring reply and Indian helplines before anything else, and are not logged.
- Chat is kept only until the page is closed. Not sent anywhere.

## Limits
Keyword matching, English only, not ChatGPT-like. Answers come only from the notes.
