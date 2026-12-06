#!/usr/bin/env python3
"""
ExpoVidya — security (RLS) tests for the admin-dashboard migrations.

Runs ONLY against a throwaway local Postgres that has a Supabase-like stub
(never against the real project). Each test pretends to be a certain person
(logged-out visitor, student, admin with/without 2-step code) and checks
whether the database allows or blocks the action.

Usage: python3 rls_security_test.py "<psql connection args>"
"""
import json, subprocess, sys

PSQL = sys.argv[1] if len(sys.argv) > 1 else "-h /tmp/pgtest -p 5499 -U postgres -d evtest"
U = {k: f"00000000-0000-0000-0000-00000000000{i}" for i, k in enumerate(
    ["studentA", "studentB", "owner", "editor", "support", "viewer", "owner2"], start=1)}


def run(sql, who=None, aal="aal2"):
    pre = ""
    if who == "anon":
        pre = "set local role anon; set local request.jwt.claims = '{\"role\":\"anon\"}';"
    elif who:
        claims = json.dumps({"sub": U[who], "role": "authenticated", "aal": aal})
        pre = f"set local role authenticated; set local request.jwt.claims = '{claims}';"
    script = f"begin; {pre} {sql}; commit;"
    p = subprocess.run(f'psql {PSQL} -X -qtA -v ON_ERROR_STOP=1', shell=True,
                       input=script, capture_output=True, text=True)
    out = [l for l in p.stdout.strip().splitlines() if l]
    return p.returncode == 0, (out[-1] if out else ""), p.stderr.strip()


results = []
def check(name, ok_expected, sql, who=None, aal="aal2", expect_value=None):
    ok, val, err = run(sql, who, aal)
    passed = (ok == ok_expected) and (expect_value is None or val == str(expect_value))
    results.append(passed)
    print(("PASS " if passed else "FAIL ") + name + ("" if passed else f"  -> ok={ok} val={val!r} err={err[:200]}"))


# ---------- setup (as database owner, like the Supabase SQL editor) ----------
setup = " ".join(
    f"insert into auth.users (id,email,raw_user_meta_data,last_sign_in_at) values ('{uid}','{k}@test.local','{{\"name\":\"{k}\"}}', now());"
    for k, uid in U.items())
setup += f"""
insert into public.user_data(user_id,key,value) values ('{U['studentA']}','done','[1,2]'),('{U['studentB']}','done','[3]');
"""
ok, _, err = run(setup)
assert ok, err

# Bootstrap owner exactly like supabase/manual/bootstrap_owner.sql
boot = open(__file__.rsplit("/", 2)[0] + "/manual/bootstrap_owner.sql").read().replace(
    "REPLACE_WITH_ADMIN_EMAIL@example.com", "owner@test.local")
ok, _, err = run(boot); assert ok, err
check("bootstrap refuses to create a second owner", False,
      boot.replace("owner@test.local", "owner2@test.local"))

# ---------- admin role management ----------
check("owner adds editor", True,
      f"insert into admin_roles(user_id,role) values ('{U['editor']}','editor')", "owner")
check("owner adds support", True,
      f"insert into admin_roles(user_id,role) values ('{U['support']}','support')", "owner")
check("owner adds viewer", True,
      f"insert into admin_roles(user_id,role) values ('{U['viewer']}','viewer')", "owner")
check("owner WITHOUT 2-step code cannot add admins", False,
      f"insert into admin_roles(user_id,role) values ('{U['owner2']}','owner')", "owner", aal="aal1")
check("student cannot make themselves admin", False,
      f"insert into admin_roles(user_id,role) values ('{U['studentA']}','owner')", "studentA")
check("editor cannot add admins", False,
      f"insert into admin_roles(user_id,role) values ('{U['studentA']}','viewer')", "editor")
check("editor cannot promote self to owner", True,  # statement runs but changes 0 rows
      f"update admin_roles set role='owner' where user_id='{U['editor']}' returning 1", "editor", expect_value="")
check("last owner cannot demote themselves", False,
      f"update admin_roles set role='viewer' where user_id='{U['owner']}'", "owner")
check("student sees no admin list", True, "select count(*) from admin_roles", "studentA", expect_value=0)
check("anon cannot read admin list", False, "select count(*) from admin_roles", "anon")
check("my_admin_status for owner", True, "select role from my_admin_status()", "owner", expect_value="owner")
check("my_admin_status shows MFA missing", True, "select mfa_ok from my_admin_status()", "owner", aal="aal1", expect_value="f")
check("private helpers not callable by anon", False, "select private.is_admin()", "anon")

# ---------- existing student data stays private ----------
check("student A sees only own progress", True, "select count(*) from user_data", "studentA", expect_value=1)
check("student A cannot read student B profile", True,
      f"select count(*) from profiles where id='{U['studentB']}'", "studentA", expect_value=0)
check("student A can still save progress", True,
      f"insert into user_data(user_id,key,value) values ('{U['studentA']}','plan','{{}}')", "studentA")
check("support admin reads all progress", True, "select count(*) from user_data", "support", expect_value=3)
check("editor admin cannot read student progress", True, "select count(*) from user_data", "editor", expect_value=0)
check("admins cannot edit student progress", True,
      f"update user_data set value='[]' where user_id='{U['studentB']}' returning 1", "owner", expect_value="")

# ---------- content ----------
check("anon sees no draft subjects", True, "select count(*) from subjects", "anon", expect_value=0)
check("viewer sees draft subjects", True, "select count(*) from subjects", "viewer", expect_value=5)
check("editor publishes subject", True, "update subjects set status='published' where slug='science'", "editor")
check("anon sees published subject", True, "select count(*) from subjects", "anon", expect_value=1)
check("viewer cannot edit content", True,
      "update subjects set name_en='X' where slug='science' returning 1", "viewer", expect_value="")
check("support cannot add chapter", False,
      "insert into chapters(subject_id,title_en) select id,'Ch' from subjects where slug='science'", "support")
check("student cannot add chapter", False,
      "insert into chapters(subject_id,title_en) select id,'Ch' from subjects where slug='science'", "studentA")
check("anon cannot add chapter", False,
      "insert into chapters(subject_id,title_en) select id,'Ch' from subjects where slug='science'", "anon")
check("editor adds Kannada+English chapter", True,
      "insert into chapters(subject_id,chapter_number,title_en,title_kn,status) select id,1,'Chemical Reactions','ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು','published' from subjects where slug='science'", "editor")
check("Kannada title stored correctly", True, "select title_kn from chapters", "anon", expect_value="ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು")
check("premium material must use private bucket", False,
      "insert into study_materials(subject_id,material_type,title_en,is_premium,file_bucket,file_path) select id,'pdf_notes','P',true,'content-public','a.pdf' from subjects where slug='science'", "editor")
check("editor adds premium PDF", True,
      "insert into study_materials(subject_id,material_type,title_en,body_en,is_premium,status,file_bucket,file_path) select id,'pdf_notes','Premium notes','SECRET',true,'published','content-premium','sci/p.pdf' from subjects where slug='science'", "editor")
check("editor adds free PDF", True,
      "insert into study_materials(subject_id,material_type,title_en,status,file_bucket,file_path) select id,'pdf_notes','Free notes','published','content-public','sci/f.pdf' from subjects where slug='science'", "editor")
check("free student cannot read premium row", True,
      "select count(*) from study_materials where is_premium", "studentA", expect_value=0)
check("free student sees free row", True, "select count(*) from study_materials", "studentA", expect_value=1)
check("free student sees locked title only", True,
      "select title_en from premium_catalog() where kind='material'", "studentA", expect_value="Premium notes")
check("chapter must belong to chosen subject", False,
      "insert into study_materials(subject_id,chapter_id,material_type,title_en) select (select id from subjects where slug='kannada'),(select id from chapters limit 1),'other','x'", "editor")
check("bad YouTube id rejected", False,
      "insert into video_lessons(subject_id,title_en,video_url,youtube_id) select id,'v','https://youtu.be/x','bad' from subjects where slug='science'", "editor")
check("editor adds video", True,
      "insert into video_lessons(subject_id,title_en,video_url,youtube_id,status) select id,'v','https://youtu.be/6GDB9EQFy5k','6GDB9EQFy5k','published' from subjects where slug='science'", "editor")
check("editor adds question paper", True,
      "insert into question_papers(subject_id,paper_type,exam_year,paper_code,version,title_en,status,paper_bucket,paper_path) select id,'previous_year',2025,'83-E','A','SSLC 2025 Science','published','content-public','papers/2025/sci.pdf' from subjects where slug='science'", "editor")
check("subject with chapters cannot be deleted", False, "delete from subjects where slug='science'", "editor")

# ---------- premium / subscriptions ----------
check("student cannot grant self premium", False,
      f"insert into user_subscriptions(user_id,source,status,expires_at) values ('{U['studentA']}','manual_admin','active',now()+interval '30 days')", "studentA")
check("owner cannot fake a Razorpay payment", False,
      f"insert into user_subscriptions(user_id,source,status,expires_at,provider_ref) values ('{U['studentA']}','razorpay','active',now()+interval '30 days','pay_fake')", "owner")
check("manual grant needs expiry", False,
      f"insert into user_subscriptions(user_id,source,status) values ('{U['studentA']}','manual_admin','active')", "owner")
check("support cannot grant premium", False,
      f"insert into user_subscriptions(user_id,source,status,expires_at) values ('{U['studentA']}','manual_admin','active',now()+interval '30 days')", "support")
check("owner grants manual premium", True,
      f"insert into user_subscriptions(user_id,source,status,expires_at,note) values ('{U['studentA']}','manual_admin','active',now()+interval '30 days','test')", "owner")
check("premium student now reads premium row", True,
      "select body_en from study_materials where is_premium", "studentA", expect_value="SECRET")
check("other student still blocked", True,
      "select count(*) from study_materials where is_premium", "studentB", expect_value=0)
check("student reads own subscription", True, "select count(*) from user_subscriptions", "studentA", expect_value=1)
check("student cannot read others' subscriptions", True, "select count(*) from user_subscriptions", "studentB", expect_value=0)
check("student cannot see raw payment data", False, "select provider_payload from user_subscriptions", "studentA")
check("student cannot extend own premium", True,
      "update user_subscriptions set expires_at=now()+interval '9 years' returning 1", "studentA", expect_value="")
ok, _, err = run(f"insert into user_subscriptions(user_id,source,status,expires_at,provider_ref) values ('{U['studentB']}','razorpay','active',now()+interval '1 year','pay_real')")
check("owner cannot extend a paid subscription", False,
      "update user_subscriptions set expires_at=now()+interval '9 years' where source='razorpay'", "owner")
check("owner can mark paid subscription refunded", True,
      "update user_subscriptions set status='refunded' where source='razorpay'", "owner")

# ---------- doubts ----------
check("student asks a doubt", True,
      "insert into student_doubts(question,status) select 'What is a redox reaction?','resolved'", "studentA")
check("doubt forced to pending", True, "select status from student_doubts", "studentA", expect_value="pending")
check("doubt sent 'as student B' is saved as student A's own", True,
      f"insert into student_doubts(student_id,question) values ('{U['studentB']}','Fake question here') returning (student_id = '{U['studentA']}')::text", "studentA", expect_value="true")
run("delete from student_doubts where question='Fake question here'")
check("student B cannot see A's doubt", True, "select count(*) from student_doubts", "studentB", expect_value=0)
check("anon cannot ask doubts", False, "insert into student_doubts(question) values ('Hello there')", "anon")
_, DOUBT, _ = run("select id from student_doubts limit 1")
check("editor cannot answer doubts", False,
      f"insert into doubt_answers(doubt_id,answer) values ('{DOUBT}','x')", "editor")
check("student cannot answer own doubt", False,
      f"insert into doubt_answers(doubt_id,answer) values ('{DOUBT}','x')", "studentA")
check("support answers doubt", True,
      "insert into doubt_answers(doubt_id,answer) select id,'Oxidation and reduction together.' from student_doubts", "support")
check("doubt auto-marked answered", True, "select status from student_doubts", "studentA", expect_value="answered")
check("student sees the answer", True, "select answer from doubt_answers", "studentA", expect_value="Oxidation and reduction together.")
check("student B cannot see the answer", True, "select count(*) from doubt_answers", "studentB", expect_value=0)
check("student cannot change doubt status", True,
      "update student_doubts set status='resolved' returning 1", "studentA", expect_value="")
check("support resolves doubt", True, "update student_doubts set status='resolved'", "support")
check("support cannot rewrite the question", True, "select question from student_doubts", "support",
      expect_value="What is a redox reaction?")
run("update student_doubts set question='changed'", "support")
check("question unchanged after attempt", True, "select question from student_doubts", "support",
      expect_value="What is a redox reaction?")
check("answers cannot be deleted", True, "delete from doubt_answers returning 1", "owner", expect_value="")

# ---------- storage ----------
check("editor uploads premium file", True,
      "insert into storage.objects(bucket_id,name) values ('content-premium','sci/p.pdf')", "editor")
check("student cannot read premium bucket", True,
      "select count(*) from storage.objects where bucket_id='content-premium'", "studentA", expect_value=0)
check("premium student still has no direct bucket access", True,
      "select count(*) from storage.objects where bucket_id='content-premium'", "studentA", expect_value=0)
check("student cannot upload files", False,
      "insert into storage.objects(bucket_id,name) values ('content-public','x.pdf')", "studentA")
check("support cannot upload files", False,
      "insert into storage.objects(bucket_id,name) values ('content-public','x.pdf')", "support")
check("viewer can preview premium file", True,
      "select count(*) from storage.objects where bucket_id='content-premium'", "viewer", expect_value=1)

# ---------- admin functions ----------
check("student cannot list students", False, "select count(*) from admin_list_students()", "studentA")
check("editor cannot list students", False, "select count(*) from admin_list_students()", "editor")
check("support lists students (admins excluded)", True, "select count(*) from admin_list_students()", "support", expect_value=3)
check("student list has no password column", False, "select encrypted_password from admin_list_students()", "support")
check("search by name works", True, "select email from admin_list_students('studentB')", "support", expect_value="studentB@test.local")
check("overview stats for viewer", True, "select total_students||'/'||total_papers||'/'||doubts_total from admin_overview_stats()", "viewer", expect_value="3/1/1")
check("student cannot see overview stats", False, "select * from admin_overview_stats()", "studentA")
check("viewing students is logged", True, "select admin_log_view('view_students')", "support")

# ---------- audit log ----------
check("admin changes were logged", True,
      "select (count(*) > 10)::text from admin_activity_logs", "owner", expect_value="true")
check("student doubts not logged as admin actions", True,
      "select count(*) from admin_activity_logs where table_name='student_doubts' and action='insert'", "owner", expect_value=0)
check("owner cannot delete audit logs", False, "delete from admin_activity_logs", "owner")
check("owner cannot edit audit logs", False, "update admin_activity_logs set action='x'", "owner")
check("student cannot read audit logs", True, "select count(*) from admin_activity_logs", "studentA", expect_value=0)

# ---------- deactivated admin ----------
check("owner deactivates editor", True, f"update admin_roles set is_active=false where user_id='{U['editor']}'", "owner")
check("deactivated editor can no longer edit", False,
      "insert into chapters(subject_id,title_en) select id,'Ch2' from subjects where slug='science'", "editor")

print(f"\n{sum(results)}/{len(results)} checks passed")
sys.exit(0 if all(results) else 1)
