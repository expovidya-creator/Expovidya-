#!/usr/bin/env python3
"""Builds docs/admin-dashboard/SECURITY-TEST-CATALOGUE.md from the test files."""
import re, subprocess, sys, os
from collections import OrderedDict
here = os.path.dirname(os.path.abspath(__file__))
db = subprocess.run([sys.executable, os.path.join(here, "rls_security_test.py"), "catalogue"], capture_output=True, text=True).stdout
ts = open(os.path.join(here, "e2e", "index.ts")).read()
names = []
for n in re.findall(r'(?:rec|expectOk|expectFail)\(\s*[`"](.+?)[`"]\s*,', ts):
    if n.startswith("UNEXPECTED ERROR"): continue
    if "${r}" in n or "${role}" in n:
        names += [n.replace("${r}", r).replace("${role}", r) for r in ("editor", "support", "viewer")]
    else:
        names.append(n.replace("${lingering}", "200"))
def cat(n):
    if re.search(r"ID trick|student [AB]|B's|profile|progress|list students|open student|stats", n): return "Student isolation & privacy"
    if re.search(r"aal|AAL|2-step|6-digit|authenticator|sign-out|forged|token|password only|mfa", n, re.I): return "MFA (2-step verification)"
    if re.search(r"file|upload|bucket|signed|URL|premium|Razorpay", n, re.I): return "Storage & premium"
    if re.search(r"audit|read-only|log", n, re.I): return "Audit logging"
    if re.search(r"doubt|answer", n, re.I): return "Doubts"
    if re.search(r"owner|admin", n, re.I): return "Privilege escalation & Owner safety"
    return "Content"
g = OrderedDict()
for i, n in enumerate(names, 1): g.setdefault(cat(n), []).append((i, n))
out = [db.replace("# ExpoVidya security checks — catalogue",
       "# ExpoVidya security checks — catalogue (revision 4)\n\n# Part 1 — database security checks (`supabase/tests/rls_security_test.py`)\n\n"
       "Each check switches to the same database role and login-token claims that Supabase uses for real requests.", 1)]
out += ["", "---", "", f"# Part 2 — {len(names)} real end-to-end checks (`supabase/tests/e2e/index.ts`)", "",
        "Real accounts, real password sign-in, real authenticator (TOTP) codes, real REST API, real Storage API, on the disposable project.", ""]
for k, v in g.items():
    out += [f"## {k} ({len(v)})", ""] + [f"- E{i}. {n}" for i, n in v] + [""]
out += ["---", "", "# Part 3 — 3 concurrency checks (`supabase/tests/concurrency_test.sh`)", "",
        "- C1. Two people run the Owner bootstrap at the same moment → the second waits, then is refused; exactly 1 Owner.",
        "- C2. Two Owners demote themselves at the same moment → the second waits, then is refused; 1 Owner remains.",
        "- C3. Two Owners demote each other at the same moment → at least 1 Owner remains.",
        "- Control run: with the lock removed, C2 and C3 ended with 0 Owners.", ""]
open(os.path.join(here, "..", "..", "docs", "admin-dashboard", "SECURITY-TEST-CATALOGUE.md"), "w").write("\n".join(out))
print(len(names), {k: len(v) for k, v in g.items()})
