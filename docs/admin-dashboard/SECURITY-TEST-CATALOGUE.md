# ExpoVidya security checks — catalogue (final)

# Part 1 — database security checks (`supabase/tests/rls_security_test.py`)

Each check switches to the same database role and login-token claims that Supabase uses for real requests.

201 checks: #0 bootstrap refuses a second owner, #1–#199 below, and the separate read-only check.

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
| 188 | owner | 2-step | owner deactivates editor | allowed |
| 189 | editor | 2-step | deactivated editor cannot edit | refused |
| 190 | database (setup) | - | (setup) remove support's authenticator | allowed |
| 191 | support | 2-step | support without authenticator loses access at once | refused |
| 192 | database (setup) | - | (setup) revoke viewer's sessions (sign-out everywhere) | allowed |
| 193 | viewer | 2-step | viewer with revoked session loses access at once | refused |

## Privilege escalation & Owner safety (26)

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
| 31 | database (setup) | - | no API role holds TRUNCATE/REFERENCES/TRIGGER on the 10 new tables | allowed → `false` |
| 32 | studentA | password only | signed-in user cannot TRUNCATE admin_roles | refused |
| 33 | owner | 2-step | even the Owner (API role) cannot TRUNCATE content | refused |
| 34 | database (setup) | - | RLS is on for all 10 new tables | allowed → `true` |
| 35 | owner | 2-step | admin cannot call require_admin directly | refused |
| 36 | owner | 2-step | admin cannot call write_audit directly | refused |
| 194 | owner | 2-step | owner makes owner2 a second owner | allowed |
| 195 | owner2 | 2-step | owner2 demotes the first owner (another owner remains) | allowed |
| 196 | owner2 | 2-step | owner2, now the only owner, cannot demote self | refused |
| 197 | owner2 | 2-step | owner2 cannot deactivate self | refused |
| 198 | owner2 | 2-step | owner2 cannot delete own row | refused |
| 199 | owner | 2-step | demoted first owner has no owner powers | refused |

## Student isolation & privacy (40)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 37 | studentA | password only | student A sees only own progress | allowed → `1` |
| 38 | studentA | password only | student A cannot read student B profile | allowed → `0` |
| 39 | studentA | password only | student A can still save progress | allowed |
| 40 | studentB | password only | student B cannot read A's progress | allowed → `0` |
| 41 | studentA | password only | ID trick: A reads B's profile by B's id (0 rows) | allowed → `0` |
| 42 | studentA | password only | ID trick: A renames B's profile (0 rows changed) | allowed → `0 rows` |
| 43 | studentA | password only | ID trick: A changes own profile id to B's (refused) | refused |
| 44 | studentA | password only | ID trick: A writes progress under B's id (refused) | refused |
| 45 | studentA | password only | ID trick: A overwrites B's progress (0 rows changed) | allowed → `0 rows` |
| 46 | studentA | password only | ID trick: A moves own progress to B's id (refused) | refused |
| 47 | studentA | password only | ID trick: A deletes B's progress (0 rows) | allowed → `0 rows` |
| 48 | database (setup) | - | B's progress unchanged after A's attempts | allowed → `[3]` |
| 49 | database (setup) | - | B's profile name unchanged after A's attempts | allowed → `studentB` |
| 50 | studentA | password only | ID trick: A calls admin_get_student(B) (refused) | refused |
| 51 | studentA | password only | ID trick: A calls admin_list_students (refused) | refused |
| 52 | owner | 2-step | owner: no direct read of student progress | allowed → `0` |
| 53 | owner | 2-step | owner: no direct read of student profiles | allowed → `0` |
| 54 | owner | 2-step | owner: no access to auth.users (emails) | refused |
| 55 | editor | 2-step | editor: no direct read of student progress | allowed → `0` |
| 56 | editor | 2-step | editor: no direct read of student profiles | allowed → `0` |
| 57 | editor | 2-step | editor: no access to auth.users (emails) | refused |
| 58 | support | 2-step | support: no direct read of student progress | allowed → `0` |
| 59 | support | 2-step | support: no direct read of student profiles | allowed → `0` |
| 60 | support | 2-step | support: no access to auth.users (emails) | refused |
| 61 | viewer | 2-step | viewer: no direct read of student progress | allowed → `0` |
| 62 | viewer | 2-step | viewer: no direct read of student profiles | allowed → `0` |
| 63 | viewer | 2-step | viewer: no access to auth.users (emails) | refused |
| 64 | editor | 2-step | editor cannot list students/emails | refused |
| 65 | editor | 2-step | editor cannot open a student | refused |
| 66 | editor | 2-step | editor sees aggregate stats only | allowed → `3` |
| 67 | support | 2-step | support cannot list students/emails | refused |
| 68 | support | 2-step | support cannot open a student | refused |
| 69 | support | 2-step | support sees aggregate stats only | allowed → `3` |
| 70 | viewer | 2-step | viewer cannot list students/emails | refused |
| 71 | viewer | 2-step | viewer cannot open a student | refused |
| 72 | viewer | 2-step | viewer sees aggregate stats only | allowed → `3` |
| 73 | owner | 2-step | owner lists students (admins excluded; owner2 is not an admin) | allowed → `3` |
| 74 | owner | 2-step | owner opens student incl. progress | allowed → `[1, 2]` |
| 75 | owner | 2-step | student list has no password column | refused |
| 76 | studentA | password only | student cannot see stats | refused |

## Audit logging (12)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 77 | owner | 2-step | each student-list call writes exactly 1 log row | allowed |
| 78 | owner | 2-step | opening a student writes a log row with their id | allowed |
| 79 | owner | 2-step | owner cannot insert fake log rows | refused |
| 80 | owner | 2-step | owner cannot edit log rows | refused |
| 81 | owner | 2-step | owner cannot delete log rows | refused |
| 82 | owner | 2-step | admin_log_event refuses made-up actions | refused |
| 83 | studentA | password only | student cannot call admin_log_event | refused |
| 84 | owner | password only | PASSWORD-ONLY owner cannot call admin_log_event | refused |
| 85 | editor | 2-step | editor records a dashboard sign-in | allowed |
| 86 | owner | 2-step | that log row names the real caller (editor) | allowed → `00000000-0000-4000-8000-000000000004` |
| 87 | support | 2-step | support reads only own log rows | allowed → `0` |
| 88 | studentA | password only | student cannot read logs | allowed → `0` |

## Content permissions (incl. Viewer = statistics only) (22)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 89 | anon | - | anon sees no draft subjects | allowed → `0` |
| 90 | viewer | 2-step | viewer sees no draft subjects (statistics only) | allowed → `0` |
| 91 | editor | 2-step | editor sees draft subjects | allowed → `5` |
| 92 | support | 2-step | support does not see drafts | allowed → `0` |
| 93 | viewer | 2-step | viewer cannot edit content (0 rows) | allowed → `0 rows` |
| 94 | support | 2-step | support cannot add chapter | refused |
| 95 | studentA | password only | student cannot add chapter | refused |
| 96 | editor | 2-step | editor publishes science | allowed |
| 97 | anon | - | anon sees published subject | allowed → `1` |
| 98 | editor | 2-step | editor adds published Kannada/English chapter | allowed |
| 99 | anon | - | Kannada stored correctly | allowed → `ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು` |
| 100 | editor | 2-step | premium file in free bucket refused | refused |
| 101 | editor | 2-step | editor adds premium material | allowed |
| 102 | editor | 2-step | editor adds DRAFT free material | allowed |
| 103 | viewer | 2-step | viewer sees no premium or draft materials | allowed → `0` |
| 104 | support | 2-step | support sees no premium or draft materials | allowed → `0` |
| 105 | studentA | password only | free student cannot read premium row | allowed → `0` |
| 106 | studentA | password only | draft row hidden from students | allowed → `0` |
| 107 | studentA | password only | locked title shown via premium_catalog | allowed → `Premium notes` |
| 108 | editor | 2-step | chapter must belong to chosen subject | refused |
| 109 | editor | 2-step | bad YouTube id refused | refused |
| 110 | editor | 2-step | subject with chapters cannot be deleted | refused |

## Storage (20)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 111 | editor | 2-step | editor uploads free file (draft) | allowed |
| 112 | editor | 2-step | editor uploads premium file | allowed |
| 113 | editor | 2-step | editor uploads an unattached free file | allowed |
| 114 | anon | - | DRAFT free file: anon cannot read | allowed → `0` |
| 115 | studentA | password only | DRAFT free file: student cannot read | allowed → `0` |
| 116 | editor | 2-step | editor publishes free material | allowed |
| 117 | anon | - | PUBLISHED free file readable by anon (and only that file) | allowed → `sci/f.pdf` |
| 118 | editor | 2-step | editor unpublishes the CHAPTER | allowed |
| 119 | anon | - | chapter unpublished: file hidden again | allowed → `0` |
| 120 | anon | - | chapter unpublished: its material hidden | allowed → `0` |
| 121 | editor | 2-step | editor republishes chapter | allowed |
| 122 | editor | 2-step | editor unpublishes the material | allowed |
| 123 | anon | - | material unpublished: file hidden | allowed → `0` |
| 124 | studentA | password only | premium bucket: student blocked | allowed → `0` |
| 125 | anon | - | premium bucket: anon blocked | allowed → `0` |
| 126 | studentA | password only | student cannot upload | refused |
| 127 | support | 2-step | support cannot upload | refused |
| 128 | viewer | 2-step | viewer cannot read premium files | allowed → `0` |
| 129 | editor | password only | PASSWORD-ONLY editor cannot upload | refused |
| 130 | editor | 2-step | editor previews premium file | allowed → `1` |

## Premium content & subscriptions (24)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 131 | studentA | password only | student cannot grant self premium | refused |
| 132 | owner | 2-step | owner cannot fake a Razorpay payment | refused |
| 133 | owner | 2-step | manual grant needs expiry | refused |
| 134 | support | 2-step | support cannot grant premium | refused |
| 135 | owner | 2-step | owner grants manual premium | allowed |
| 136 | support | 2-step | support cannot read subscriptions | allowed → `0` |
| 137 | viewer | 2-step | viewer cannot read subscriptions | allowed → `0` |
| 138 | studentA | password only | premium student reads premium row | allowed → `SECRET` |
| 139 | studentA | password only | premium student: still no direct premium file access | allowed → `0` |
| 140 | studentB | password only | other student still blocked from premium | allowed → `0` |
| 141 | studentB | password only | student B cannot read A's subscription | allowed → `0` |
| 142 | studentB | password only | ID trick: B reads A's subscription by A's id (0 rows) | allowed → `0` |
| 143 | studentB | password only | ID trick: B copies A's premium to self (refused) | refused |
| 144 | studentB | password only | ID trick: B moves A's subscription to self (refused: column locked) | refused |
| 145 | studentA | password only | student cannot see raw payment data | refused |
| 146 | studentA | password only | premium student cannot flip a premium row to free (0 rows) | allowed → `0 rows` |
| 147 | studentB | password only | free student cannot flip a premium row to free (0 rows) | allowed → `0 rows` |
| 148 | editor | 2-step | a free row cannot point to the premium bucket | refused |
| 149 | editor | 2-step | (setup) free published row with the SAME file name in the free bucket | allowed |
| 150 | anon | - | same-name free row does not open the premium file | allowed → `0` |
| 151 | anon | - | guessed exact premium path: visitor gets nothing | allowed → `0` |
| 152 | studentB | password only | guessed exact premium path: free student gets nothing | allowed → `0` |
| 153 | studentB | password only | premium_catalog exposes no text or file path | refused |
| 154 | studentA | password only | student cannot extend premium (0 rows) | allowed → `0 rows` |

## Doubts (33)

| # | Who | Session | Check | Expected |
|---|---|---|---|---|
| 155 | studentA | password only | student asks a doubt | allowed |
| 156 | studentA | password only | doubt forced to pending | allowed → `pending` |
| 157 | studentA | password only | doubt sent 'as B' is saved as A's own | allowed → `true` |
| 158 | studentB | password only | student B cannot see A's doubts | allowed → `0` |
| 159 | studentB | password only | (setup) student B asks own doubt | allowed |
| 160 | studentA | password only | ID trick: A reads B's doubt by its id (0 rows) | allowed → `0` |
| 161 | studentA | password only | ID trick: A opens B's doubt via admin_get_doubt (refused) | refused |
| 162 | studentA | password only | ID trick: A lists doubts via admin_list_doubts (refused) | refused |
| 163 | studentA | password only | ID trick: A answers own doubt via admin function (refused) | refused |
| 164 | anon | - | anon cannot ask | refused |
| 165 | studentA | password only | student cannot change own doubt | refused |
| 166 | owner | 2-step | owner: no direct read of doubts table | allowed → `0` |
| 167 | support | 2-step | support: no direct read of doubts table | allowed → `0` |
| 168 | editor | 2-step | editor: no direct read of doubts table | allowed → `0` |
| 169 | viewer | 2-step | viewer: no direct read of doubts table | allowed → `0` |
| 170 | editor | 2-step | editor cannot list doubts | refused |
| 171 | viewer | 2-step | viewer cannot list doubts | refused |
| 172 | support | password only | PASSWORD-ONLY support cannot list doubts | refused |
| 173 | support | 2-step | support sees student name + class only | allowed → `studentA,Class 10` |
| 174 | support | 2-step | doubt list has no email column | refused |
| 175 | support | 2-step | support answers via function | allowed → `true` |
| 176 | studentA | password only | doubt auto-marked answered | allowed → `answered` |
| 177 | studentA | password only | student sees the answer | allowed → `Oxidation and reduction together.` |
| 178 | studentB | password only | student B cannot see the answer | allowed → `0` |
| 179 | studentB | password only | ID trick: B reads answers by A's doubt id (0 rows) | allowed → `0` |
| 180 | studentB | password only | B still sees only own doubt | allowed → `B private question here` |
| 181 | support | 2-step | support cannot write answers directly | refused |
| 182 | editor | 2-step | editor cannot answer | refused |
| 183 | support | 2-step | support resolves | allowed |
| 184 | studentA | password only | resolved time stamped | allowed → `true` |
| 185 | support | 2-step | support hides answer | allowed |
| 186 | studentA | password only | hidden answer not shown to student | allowed → `0` |
| 187 | support | 2-step | support's doubt work was logged | allowed → `true` |



---

# Part 2 — 103 real end-to-end checks (`supabase/tests/e2e/index.ts`)

Real accounts, real password sign-in, real authenticator (TOTP) codes, real REST API, real Storage API, on the disposable project.

## Privilege escalation & Owner safety (6)

- E1. (setup) e2e owner created like bootstrap
- E15. owner adds editor
- E16. owner adds support
- E17. owner adds viewer
- E40. student cannot call admin functions
- E41. student cannot make self admin

## MFA (2-step verification) (18)

- E2. owner after password only is aal1
- E5. AAL1 owner: add admin refused
- E6. AAL1 owner: sees no logs
- E7. my_admin_status shows mfa_ok=false
- E8. forged aal2 token rejected by Supabase
- E9. owner after 6-digit code is aal2
- E18. AAL1 editor: cannot add subject
- E19. AAL1 editor: cannot upload
- E44. AAL2 editor uploads free file
- E45. AAL2 editor uploads premium file
- E69. premium file: guessed path with student token refused
- E97. support removes own authenticator
- E98. support with authenticator removed: refused at once (same token)
- E99. viewer after sign-out: old token refused
- E100. garbage/expired token refused by Supabase
- E101. owner removes own authenticator
- E102. owner with authenticator removed: refused
- E103. owner signing in again with password only: refused

## Student isolation & privacy (40)

- E3. AAL1 owner: list students refused
- E4. AAL1 owner: overview stats refused
- E10. AAL2 owner: list students works (emails visible)
- E20. editor: list students refused
- E21. support: list students refused
- E22. viewer: list students refused
- E23. editor: open student refused
- E24. support: open student refused
- E25. viewer: open student refused
- E26. editor: aggregate stats allowed
- E27. support: aggregate stats allowed
- E28. viewer: aggregate stats allowed
- E29. editor: no direct read of profiles
- E30. support: no direct read of profiles
- E31. viewer: no direct read of profiles
- E32. editor: no direct read of progress
- E33. support: no direct read of progress
- E34. viewer: no direct read of progress
- E35. student A saves progress
- E36. student B saves progress
- E37. student A sees only own progress
- E38. student A cannot see B's profile
- E39. student cannot write B's progress
- E42. owner opens student A incl. progress
- E77. student A asks a doubt
- E78. student B cannot see A's doubt
- E83. student A sees answer
- E84. student B sees no answer
- E85. student B asks own doubt
- E86. ID trick (API): A reads B's doubt by id
- E87. ID trick (API): A reads answers by B's doubt id
- E88. ID trick (API): A opens B's doubt via admin_get_doubt
- E89. ID trick (API): A renames B's profile (0 rows)
- E90. ID trick (API): A overwrites B's progress (0 rows)
- E91. ID trick (API): A deletes B's progress (0 rows)
- E92. ID trick (API): A upserts progress with B's id
- E93. ID trick (API): B reads A's subscription by A's id
- E94. ID trick (API): A guesses a premium file path
- E95. B's progress unchanged after A's attempts
- E96. B's profile unchanged after A's attempts

## Audit logging (4)

- E11. student list call wrote exactly 1 audit row
- E12. API GET (read-only) of student list refused
- E13. owner cannot insert audit rows
- E14. owner cannot delete audit rows

## Content (3)

- E43. Kannada chapter title round-trip
- E57. UNPUBLISHED: visitor download refused again
- E73. viewer sees no draft subjects

## Storage & premium (28)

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
- E76. owner cannot fake a Razorpay payment

## Doubts (4)

- E79. support: no direct doubts table access
- E80. support sees doubt with name, no email
- E81. viewer cannot list doubts
- E82. support answers

---

# Part 3 — 3 concurrency checks (`supabase/tests/concurrency_test.sh`)

- C1. Two people run the Owner bootstrap at the same moment → the second waits, then is refused; exactly 1 Owner.
- C2. Two Owners demote themselves at the same moment → the second waits, then is refused; 1 Owner remains.
- C3. Two Owners demote each other at the same moment → at least 1 Owner remains.
- Control run: with the lock removed, C2 and C3 ended with 0 Owners.

## Same scenarios on the disposable Supabase project (`supabase/tests/e2e_concurrency/index.ts`): 8 / 8

1. C1 simultaneous bootstrap → 1 Owner
2. WITH LOCK C2 → 1 Owner
3. WITH LOCK C3 → 1 Owner
4. CONTROL (lock removed) C2 → 0 Owners
5. CONTROL (lock removed) C3 → 0 Owners
6. Real migration restored (lock present)
7. AFTER RESTORE C2 → 1 Owner
8. AFTER RESTORE C3 → 1 Owner
