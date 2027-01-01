# EXO weekly report and study timer: design (1 Jan 2027)

**Why.** Students ask "how am I studying?". They should see where their time goes, how each subject is moving, and what to fix.
**Approved by the owner** on 1 Jan 2027, including publishing.

## Approaches
1. **Own data and fixed rules (chosen).** Free, private, same as the rest of EXO.
2. Paid AI writes the report. Freer wording, but costs money and sends students' data outside the app.

## What it does
- **Timer (`study-time.js`).** Seconds per subject and page, per day, last 60 days. Stops when the app is hidden or nothing is touched for 3 minutes. Continues while a lesson video or audio plays. Also runs on Red Pen and the full-screen maths lesson. Not for Degree students.
- One saved record per device (`time-<device>` in `user_data`), so two phones never overwrite each other. The report adds them up.
- **Report** in EXO chat for "weekly report", "how am I studying", "my marks", "how much time did I spend". "My EXO score" still opens the score.
  1. Short summary.
  2. Subject table: chapters read (%), last week against this week, time spent. Test marks sit under the subject name.
  3. Time on each page, and a day-by-day timeline.
  4. What to improve: what, why, tip.
- "This week" is the last 7 days including today. "Last week" is the 7 days before.
- Studying = subject pages, papers, Red Pen, EXO, study room, Help. Mini, Friends, Home and Profile are shown separately.

## Limits
Time counts only from the day this went live. Profile and Goals still show the older estimate.
