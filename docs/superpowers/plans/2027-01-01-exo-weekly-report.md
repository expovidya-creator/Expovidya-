# EXO weekly report: plan

**Spec:** docs/superpowers/specs/2027-01-01-exo-weekly-report-design.md

- [x] Timer: `study-time.js` exposes `evTime.start({key,push,playing})`, `evTime.flush()`, `evTime.read()` → `{d:{yyyymmdd:{"subject|page":sec}},h:{yyyymmdd:[morning,afternoon,evening,night]}}`
- [x] `index.html`: `timeKey`, `weekData(now)`, `exoReportHtml()`, question matching, button, privacy line; device record survives `cloudLoad`
- [x] `red-pen.html`, `maths/lesson.html`: timer when opened on their own
- [x] `tools/check_report.py`: idle, hidden, two devices, hand-worked week, new student, question matching, screen widths
- [x] `sw.js`: cache the new file, new version
