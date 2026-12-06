# ExpoVidya security checks — catalogue (revision 3)

# Part 1 — database security checks (`supabase/tests/rls_security_test.py`)

Each check switches to the same database role and login-token claims Supabase uses for real requests. Run on the disposable Supabase project (Postgres 17): **175/175 + read-only check passed**; and on local Postgres 16: **176/176**.

176 checks: #0 bootstrap refuses a second owner, #1–#174 below, and the separate read-only check.

## MFA (2-step verification) (22)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 1 | owner | 2-step | owner with 2-step adds editor | allowed |
| 2 | owner | 2-step | owner adds support | allowed |
| 3 | owner | 2-step | owner adds viewer | allowed |
| 4 | owner | password only | PASSWORD-ONLY owner cannot add admins | refused |
| 5 | owner | password only | PASSWORD-ONLY owner cannot list students | refused |
| 6 | owner | password only | PASSWORD-ONLY owner cannot open a student | refused |
| 7 | owner | password only | PASSWORD-ONLY owner cannot see stats | refused |
| 8 | owner | password only | PASSWORD-ONLY owner cannot grant premium | refused |
| 9 | editor | password only | PASSWORD-ONLY editor cannot add content | refused |
| 10 | editor | password only | PASSWORD-ONLY editor sees no drafts | allowed → `0` |
| 11 | owner | password only | PASSWORD-ONLY owner reads no logs | allowed → `0` |
| 12 | owner | password only | PASSWORD-ONLY owner sees no admin list | allowed → `0` |
| 13 | owner | forged/ended | token says aal2 but session is password-only: refused | refused |
| 14 | owner | forged/ended | token says aal2 but session no longer exists: refused | refused |
| 15 | owner | password only | my_admin_status (password only): mfa_ok=false | allowed → `owner,false` |
| 16 | owner | 2-step | my_admin_status (2-step): mfa_ok=true | allowed → `owner,true` |
| 163 | owner | 2-step | owner deactivates editor | allowed |
| 164 | editor | 2-step | deactivated editor cannot edit | refused |
| 165 | database (setup) | - | (setup) remove support's authenticator | allowed |
| 166 | support | 2-step | support without authenticator loses access at once | refused |
| 167 | database (setup) | - | (setup) revoke viewer's sessions (sign-out everywhere) | allowed |
| 168 | viewer | 2-step | viewer with revoked session loses access at once | refused |

## Privilege escalation & Owner safety (22)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 17 | studentA | password only | student cannot make themselves admin | refused |
| 18 | editor | 2-step | editor cannot add admins | refused |
| 19 | editor | 2-step | editor cannot promote self (0 rows changed) | allowed → `0 rows` |
| 20 | support | 2-step | support cannot promote self (0 rows changed) | allowed → `0 rows` |
| 21 | viewer | 2-step | viewer cannot promote self (0 rows changed) | allowed → `0 rows` |
| 22 | editor | 2-step | editor cannot add a second owner row for self | refused |
| 23 | editor | 2-step | editor cannot deactivate the owner (0 rows) | allowed → `0 rows` |
| 24 | support | 2-step | support cannot delete the owner row (0 rows) | allowed → `0 rows` |
| 25 | database (setup) | - | deleting the last owner's login account is refused | refused |
| 26 | owner | 2-step | last owner cannot demote themselves | refused |
| 27 | editor | 2-step | editor sees only own admin row | allowed → `1` |
| 28 | owner | 2-step | owner sees whole admin list | allowed → `4` |
| 29 | anon | - | anon cannot read admin list | refused |
| 30 | anon | - | anon cannot call private helpers | refused |
| 31 | owner | 2-step | admin cannot call require_admin directly | refused |
| 32 | owner | 2-step | admin cannot call write_audit directly | refused |
| 169 | owner | 2-step | owner makes owner2 a second owner | allowed |
| 170 | owner2 | 2-step | owner2 demotes the first owner (another owner remains) | allowed |
| 171 | owner2 | 2-step | owner2, now the only owner, cannot demote self | refused |
| 172 | owner2 | 2-step | owner2 cannot deactivate self | refused |
| 173 | owner2 | 2-step | owner2 cannot delete own row | refused |
| 174 | owner | 2-step | demoted first owner has no owner powers | refused |

## Student isolation & privacy (29)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 33 | studentA | password only | student A sees only own progress | allowed → `1` |
| 34 | studentA | password only | student A cannot read student B profile | allowed → `0` |
| 35 | studentA | password only | student A can still save progress | allowed |
| 36 | studentB | password only | student B cannot read A's progress | allowed → `0` |
| 37 | owner | 2-step | owner: no direct read of student progress | allowed → `0` |
| 38 | owner | 2-step | owner: no direct read of student profiles | allowed → `0` |
| 39 | owner | 2-step | owner: no access to auth.users (emails) | refused |
| 40 | editor | 2-step | editor: no direct read of student progress | allowed → `0` |
| 41 | editor | 2-step | editor: no direct read of student profiles | allowed → `0` |
| 42 | editor | 2-step | editor: no access to auth.users (emails) | refused |
| 43 | support | 2-step | support: no direct read of student progress | allowed → `0` |
| 44 | support | 2-step | support: no direct read of student profiles | allowed → `0` |
| 45 | support | 2-step | support: no access to auth.users (emails) | refused |
| 46 | viewer | 2-step | viewer: no direct read of student progress | allowed → `0` |
| 47 | viewer | 2-step | viewer: no direct read of student profiles | allowed → `0` |
| 48 | viewer | 2-step | viewer: no access to auth.users (emails) | refused |
| 49 | editor | 2-step | editor cannot list students/emails | refused |
| 50 | editor | 2-step | editor cannot open a student | refused |
| 51 | editor | 2-step | editor sees aggregate stats only | allowed → `3` |
| 52 | support | 2-step | support cannot list students/emails | refused |
| 53 | support | 2-step | support cannot open a student | refused |
| 54 | support | 2-step | support sees aggregate stats only | allowed → `3` |
| 55 | viewer | 2-step | viewer cannot list students/emails | refused |
| 56 | viewer | 2-step | viewer cannot open a student | refused |
| 57 | viewer | 2-step | viewer sees aggregate stats only | allowed → `3` |
| 58 | owner | 2-step | owner lists students (admins excluded; owner2 is not an admin) | allowed → `3` |
| 59 | owner | 2-step | owner opens student incl. progress | allowed → `[1, 2]` |
| 60 | owner | 2-step | student list has no password column | refused |
| 61 | studentA | password only | student cannot see stats | refused |

## Audit logging (12)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 62 | owner | 2-step | each student-list call writes exactly 1 log row | allowed |
| 63 | owner | 2-step | opening a student writes a log row with their id | allowed |
| 64 | owner | 2-step | owner cannot insert fake log rows | refused |
| 65 | owner | 2-step | owner cannot edit log rows | refused |
| 66 | owner | 2-step | owner cannot delete log rows | refused |
| 67 | owner | 2-step | admin_log_event refuses made-up actions | refused |
| 68 | studentA | password only | student cannot call admin_log_event | refused |
| 69 | owner | password only | PASSWORD-ONLY owner cannot call admin_log_event | refused |
| 70 | editor | 2-step | editor records a dashboard sign-in | allowed |
| 71 | owner | 2-step | that log row names the real caller (editor) | allowed → `00000000-0000-4000-8000-000000000004` |
| 72 | support | 2-step | support reads only own log rows | allowed → `0` |
| 73 | studentA | password only | student cannot read logs | allowed → `0` |

## Content permissions (incl. Viewer = statistics only) (22)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 74 | anon | - | anon sees no draft subjects | allowed → `0` |
| 75 | viewer | 2-step | viewer sees no draft subjects (statistics only) | allowed → `0` |
| 76 | editor | 2-step | editor sees draft subjects | allowed → `5` |
| 77 | support | 2-step | support does not see drafts | allowed → `0` |
| 78 | viewer | 2-step | viewer cannot edit content (0 rows) | allowed → `0 rows` |
| 79 | support | 2-step | support cannot add chapter | refused |
| 80 | studentA | password only | student cannot add chapter | refused |
| 81 | editor | 2-step | editor publishes science | allowed |
| 82 | anon | - | anon sees published subject | allowed → `1` |
| 83 | editor | 2-step | editor adds published Kannada/English chapter | allowed |
| 84 | anon | - | Kannada stored correctly | allowed → `ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು` |
| 85 | editor | 2-step | premium file in free bucket refused | refused |
| 86 | editor | 2-step | editor adds premium material | allowed |
| 87 | editor | 2-step | editor adds DRAFT free material | allowed |
| 88 | viewer | 2-step | viewer sees no premium or draft materials | allowed → `0` |
| 89 | support | 2-step | support sees no premium or draft materials | allowed → `0` |
| 90 | studentA | password only | free student cannot read premium row | allowed → `0` |
| 91 | studentA | password only | draft row hidden from students | allowed → `0` |
| 92 | studentA | password only | locked title shown via premium_catalog | allowed → `Premium notes` |
| 93 | editor | 2-step | chapter must belong to chosen subject | refused |
| 94 | editor | 2-step | bad YouTube id refused | refused |
| 95 | editor | 2-step | subject with chapters cannot be deleted | refused |

## Storage (20)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 96 | editor | 2-step | editor uploads free file (draft) | allowed |
| 97 | editor | 2-step | editor uploads premium file | allowed |
| 98 | editor | 2-step | editor uploads an unattached free file | allowed |
| 99 | anon | - | DRAFT free file: anon cannot read | allowed → `0` |
| 100 | studentA | password only | DRAFT free file: student cannot read | allowed → `0` |
| 101 | editor | 2-step | editor publishes free material | allowed |
| 102 | anon | - | PUBLISHED free file readable by anon (and only that file) | allowed → `sci/f.pdf` |
| 103 | editor | 2-step | editor unpublishes the CHAPTER | allowed |
| 104 | anon | - | chapter unpublished: file hidden again | allowed → `0` |
| 105 | anon | - | chapter unpublished: its material hidden | allowed → `0` |
| 106 | editor | 2-step | editor republishes chapter | allowed |
| 107 | editor | 2-step | editor unpublishes the material | allowed |
| 108 | anon | - | material unpublished: file hidden | allowed → `0` |
| 109 | studentA | password only | premium bucket: student blocked | allowed → `0` |
| 110 | anon | - | premium bucket: anon blocked | allowed → `0` |
| 111 | studentA | password only | student cannot upload | refused |
| 112 | support | 2-step | support cannot upload | refused |
| 113 | viewer | 2-step | viewer cannot read premium files | allowed → `0` |
| 114 | editor | password only | PASSWORD-ONLY editor cannot upload | refused |
| 115 | editor | 2-step | editor previews premium file | allowed → `1` |

## Premium content & subscriptions (21)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 116 | studentA | password only | student cannot grant self premium | refused |
| 117 | owner | 2-step | owner cannot fake a Razorpay payment | refused |
| 118 | owner | 2-step | manual grant needs expiry | refused |
| 119 | support | 2-step | support cannot grant premium | refused |
| 120 | owner | 2-step | owner grants manual premium | allowed |
| 121 | support | 2-step | support cannot read subscriptions | allowed → `0` |
| 122 | viewer | 2-step | viewer cannot read subscriptions | allowed → `0` |
| 123 | studentA | password only | premium student reads premium row | allowed → `SECRET` |
| 124 | studentA | password only | premium student: still no direct premium file access | allowed → `0` |
| 125 | studentB | password only | other student still blocked from premium | allowed → `0` |
| 126 | studentB | password only | student B cannot read A's subscription | allowed → `0` |
| 127 | studentA | password only | student cannot see raw payment data | refused |
| 128 | studentA | password only | premium student cannot flip a premium row to free (0 rows) | allowed → `0 rows` |
| 129 | studentB | password only | free student cannot flip a premium row to free (0 rows) | allowed → `0 rows` |
| 130 | editor | 2-step | a free row cannot point to the premium bucket | refused |
| 131 | editor | 2-step | (setup) free published row with the SAME file name in the free bucket | allowed |
| 132 | anon | - | same-name free row does not open the premium file | allowed → `0` |
| 133 | anon | - | guessed exact premium path: visitor gets nothing | allowed → `0` |
| 134 | studentB | password only | guessed exact premium path: free student gets nothing | allowed → `0` |
| 135 | studentB | password only | premium_catalog exposes no text or file path | refused |
| 136 | studentA | password only | student cannot extend premium (0 rows) | allowed → `0 rows` |

## Doubts (26)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 137 | studentA | password only | student asks a doubt | allowed |
| 138 | studentA | password only | doubt forced to pending | allowed → `pending` |
| 139 | studentA | password only | doubt sent 'as B' is saved as A's own | allowed → `true` |
| 140 | studentB | password only | student B cannot see A's doubts | allowed → `0` |
| 141 | anon | - | anon cannot ask | refused |
| 142 | studentA | password only | student cannot change own doubt | refused |
| 143 | owner | 2-step | owner: no direct read of doubts table | allowed → `0` |
| 144 | support | 2-step | support: no direct read of doubts table | allowed → `0` |
| 145 | editor | 2-step | editor: no direct read of doubts table | allowed → `0` |
| 146 | viewer | 2-step | viewer: no direct read of doubts table | allowed → `0` |
| 147 | editor | 2-step | editor cannot list doubts | refused |
| 148 | viewer | 2-step | viewer cannot list doubts | refused |
| 149 | support | password only | PASSWORD-ONLY support cannot list doubts | refused |
| 150 | support | 2-step | support sees student name + class only | allowed → `studentA,Class 10` |
| 151 | support | 2-step | doubt list has no email column | refused |
| 152 | support | 2-step | support answers via function | allowed → `true` |
| 153 | studentA | password only | doubt auto-marked answered | allowed → `answered` |
| 154 | studentA | password only | student sees the answer | allowed → `Oxidation and reduction together.` |
| 155 | studentB | password only | student B cannot see the answer | allowed → `0` |
| 156 | support | 2-step | support cannot write answers directly | refused |
| 157 | editor | 2-step | editor cannot answer | refused |
| 158 | support | 2-step | support resolves | allowed |
| 159 | studentA | password only | resolved time stamped | allowed → `true` |
| 160 | support | 2-step | support hides answer | allowed |
| 161 | studentA | password only | hidden answer not shown to student | allowed → `0` |
| 162 | support | 2-step | support's doubt work was logged | allowed → `true` |


---

# Part 2 — 91 real end-to-end checks (all 91 passed) (`supabase/tests/e2e/index.ts`)

Run inside the disposable project with real accounts, real password sign-in, real authenticator (TOTP) codes, the real REST API and the real Storage API. Numbering follows the order in the file.

## Privilege escalation & Owner safety (5)

- E1. (setup) e2e owner created like bootstrap
- E15. owner adds editor
- E16. owner adds support
- E17. owner adds viewer
- E76. owner cannot fake a Razorpay payment

## MFA (2-step verification) (21)

- E2. owner after password only is aal1
- E3. AAL1 owner: list students refused
- E4. AAL1 owner: overview stats refused
- E5. AAL1 owner: add admin refused
- E6. AAL1 owner: sees no logs
- E7. my_admin_status shows mfa_ok=false
- E8. forged aal2 token rejected by Supabase
- E9. owner after 6-digit code is aal2
- E10. AAL2 owner: list students works (emails visible)
- E18. AAL1 editor: cannot add subject
- E19. AAL1 editor: cannot upload
- E44. AAL2 editor uploads free file
- E45. AAL2 editor uploads premium file
- E69. premium file: guessed path with student token refused
- E85. support removes own authenticator
- E86. support with authenticator removed: refused at once (same token)
- E87. viewer after sign-out: old token refused
- E88. garbage/expired token refused by Supabase
- E89. owner removes own authenticator
- E90. owner with authenticator removed: refused
- E91. owner signing in again with password only: refused

## Audit logging (4)

- E11. student list call wrote exactly 1 audit row
- E12. API GET (read-only) of student list refused
- E13. owner cannot insert audit rows
- E14. owner cannot delete audit rows

## Student isolation & privacy (23)

- E20. editor: list students refused
- E21. support: list students refused
- E22. viewer: list students refused
- E23. editor: open student refused
- E24. support: open student refused
- E25. viewer: open student refused
- E26. editor: aggregate stats allowed
- E27. support: aggregate stats allowed
- E28. viewer: aggregate stats allowed
- E32. editor: no direct read of progress
- E33. support: no direct read of progress
- E34. viewer: no direct read of progress
- E35. student A saves progress
- E36. student B saves progress
- E37. student A sees only own progress
- E39. student cannot write B's progress
- E40. student cannot call admin functions
- E41. student cannot make self admin
- E42. owner opens student A incl. progress
- E77. student A asks a doubt
- E78. student B cannot see A's doubt
- E83. student A sees answer
- E84. student B sees no answer

## Storage & premium files (31)

- E29. editor: no direct read of profiles
- E30. support: no direct read of profiles
- E31. viewer: no direct read of profiles
- E38. student A cannot see B's profile
- E46. support cannot upload
- E47. student cannot upload
- E48. uploaded file is not in a public bucket
- E49. public URL of a DRAFT file does not work
- E50. DRAFT free file: visitor download refused
- E51. DRAFT free file: student download refused
- E52. DRAFT free file: viewer download refused
- E53. PUBLISHED free file: visitor download works
- E54. PUBLISHED free file: student download works
- E55. public URL still does not work (bucket private)
- E56. visitor can create a short signed link while published
- E58. UNPUBLISHED: new signed link refused
- E59. (documented) signed link made BEFORE unpublishing still works until it expires: HTTP 200
- E60. chapter unpublished: its file is refused
- E61. premium file: visitor refused
- E62. premium file: student refused
- E63. premium file: Premium student still refused directly (needs future 5-min link)
- E64. premium file: viewer refused
- E65. premium file: Premium student cannot create a signed link
- E66. premium file: visitor cannot create a signed link
- E67. premium bucket listing: Premium student sees nothing
- E68. premium file: public URL with guessed path refused
- E70. student cannot flip a premium row to free (0 rows)
- E71. student cannot point a row at the premium file
- E72. viewer sees no draft or premium content
- E74. viewer cannot upload
- E75. premium file: editor can preview

## Content (3)

- E43. Kannada chapter title round-trip
- E57. UNPUBLISHED: visitor download refused again
- E73. viewer sees no draft subjects

## Doubts (4)

- E79. support: no direct doubts table access
- E80. support sees doubt with name, no email
- E81. viewer cannot list doubts
- E82. support answers

---

# Part 3 — 3 concurrency checks (`supabase/tests/concurrency_test.sh`, two real sessions at once)

- C1. Two people run the Owner bootstrap at the same moment → the second waits, then is refused; exactly 1 Owner.
- C2. Two Owners demote themselves at the same moment → the second waits, then is refused; 1 Owner remains.
- C3. Two Owners demote each other at the same moment → at least 1 Owner remains.
- Control: with the lock removed, C2 and C3 ended with **0 Owners**, which shows the lock is what protects you.
