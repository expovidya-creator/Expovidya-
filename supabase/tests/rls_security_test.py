#!/usr/bin/env python3
"""
ExpoVidya — database-level security tests for the admin-dashboard migrations.

Each check pretends to be one person by switching to the same database role
and login-token claims that Supabase uses for real API requests:
  visitor (anon), two students, and Owner / Editor / Support / Viewer admins,
  each with a password-only session (aal1) or a two-step session (aal2).

The script prints ONE SQL file. Run it ONLY on a disposable database:
  * locally:  python3 rls_security_test.py local      (runs it on /tmp/pgtest)
  * Supabase: python3 rls_security_test.py emit > t.sql, run t.sql on the
              DISPOSABLE project, then read public._ev_test_results.
Every check runs inside its own savepoint, so an expected refusal does not
stop the rest. Results go into public._ev_test_results.
"""
import json, subprocess, sys

MODE = sys.argv[1] if len(sys.argv) > 1 else "local"
PSQL = "-h /tmp/pgtest -p 5499 -U postgres -d evtest"

NAMES = ["studentA", "studentB", "owner", "editor", "support", "viewer", "owner2"]
U  = {k: f"00000000-0000-4000-8000-00000000000{i}" for i, k in enumerate(NAMES, 1)}
S2 = {k: f"10000000-0000-4000-8000-00000000000{i}" for i, k in enumerate(NAMES, 1)}  # 2-step sessions
S1 = {k: f"20000000-0000-4000-8000-00000000000{i}" for i, k in enumerate(NAMES, 1)}  # password-only sessions
ADMINS = ["owner", "editor", "support", "viewer", "owner2"]
EMAIL = "{}@test.expovidya.invalid"

CHECKS = []  # dicts
SECTION = ["General"]


def section(name):
    SECTION[0] = name


def check(name, expect_ok, sql, who=None, aal="aal2", value=None, claims=None, kind="normal"):
    CHECKS.append(dict(name=name, expect_ok=expect_ok, sql=sql, who=who, aal=aal, value=value,
                       claims=claims, kind=kind, category=SECTION[0]))


def claims_for(who, aal, override=None):
    if override is not None:
        return json.dumps(override)
    if who == "anon":
        return json.dumps({"role": "anon"})
    if who is None:
        return ""
    sid = S2[who] if aal == "aal2" else S1[who]
    return json.dumps({"sub": U[who], "role": "authenticated", "aal": aal, "session_id": sid})


def role_for(who):
    return None if who is None else ("anon" if who == "anon" else "authenticated")


# ------------------------------------------------------------------ test data (fake people only)
SETUP = "".join(
    f"insert into auth.users (instance_id,id,aud,role,email,raw_user_meta_data,last_sign_in_at,created_at,updated_at) values "
    f"('00000000-0000-0000-0000-000000000000','{U[k]}','authenticated','authenticated','{EMAIL.format(k)}','{{\"name\":\"{k}\"}}',now(),now(),now());\n"
    for k in NAMES)
SETUP += "".join(
    f"insert into auth.sessions (id,user_id,aal,created_at,updated_at) values ('{S2[k]}','{U[k]}','aal2',now(),now()),('{S1[k]}','{U[k]}','aal1',now(),now());\n"
    for k in NAMES)
SETUP += "".join(
    f"insert into auth.mfa_factors (id,user_id,friendly_name,factor_type,status,created_at,updated_at) values "
    f"(gen_random_uuid(),'{U[k]}','test','totp','verified',now(),now());\n" for k in ADMINS)
SETUP += (f"insert into public.user_data(user_id,key,value) values ('{U['studentA']}','done','[1,2]'),"
          f"('{U['studentB']}','done','[3]');\n")


def build_checks():
    # ---------- MFA (AAL2) ----------
    section("MFA (2-step verification)")
    check("owner with 2-step adds editor", True, f"insert into admin_roles(user_id,role) values ('{U['editor']}','editor')", "owner")
    check("owner adds support", True, f"insert into admin_roles(user_id,role) values ('{U['support']}','support')", "owner")
    check("owner adds viewer", True, f"insert into admin_roles(user_id,role) values ('{U['viewer']}','viewer')", "owner")
    check("PASSWORD-ONLY owner cannot add admins", False, f"insert into admin_roles(user_id,role) values ('{U['owner2']}','owner')", "owner", "aal1")
    check("PASSWORD-ONLY owner cannot list students", False, "select count(*) from admin_list_students()", "owner", "aal1")
    check("PASSWORD-ONLY owner cannot open a student", False, f"select count(*) from admin_get_student('{U['studentA']}')", "owner", "aal1")
    check("PASSWORD-ONLY owner cannot see stats", False, "select count(*) from admin_overview_stats()", "owner", "aal1")
    check("PASSWORD-ONLY owner cannot grant premium", False,
          f"insert into user_subscriptions(user_id,source,status,expires_at) values ('{U['studentA']}','manual_admin','active',now()+interval '30 days')", "owner", "aal1")
    check("PASSWORD-ONLY editor cannot add content", False, "insert into chapters(subject_id,title_en) values ((select id from subjects where slug='science'),'x')", "editor", "aal1")
    check("PASSWORD-ONLY editor sees no drafts", True, "select count(*) from subjects", "editor", "aal1", 0)
    check("PASSWORD-ONLY owner reads no logs", True, "select count(*) from admin_activity_logs", "owner", "aal1", 0)
    check("PASSWORD-ONLY owner sees no admin list", True, "select count(*) from admin_roles", "owner", "aal1", 0)
    check("token says aal2 but session is password-only: refused", False, "select count(*) from admin_list_students()", "owner",
          claims={"sub": U["owner"], "role": "authenticated", "aal": "aal2", "session_id": S1["owner"]})
    check("token says aal2 but session no longer exists: refused", False, "select count(*) from admin_list_students()", "owner",
          claims={"sub": U["owner"], "role": "authenticated", "aal": "aal2", "session_id": "30000000-0000-4000-8000-000000000000"})
    check("my_admin_status (password only): mfa_ok=false", True, "select role||','||mfa_ok from my_admin_status()", "owner", "aal1", "owner,false")
    check("my_admin_status (2-step): mfa_ok=true", True, "select role||','||mfa_ok from my_admin_status()", "owner", "aal2", "owner,true")
    # ---------- role management ----------
    section("Privilege escalation & Owner safety")
    check("student cannot make themselves admin", False, f"insert into admin_roles(user_id,role) values ('{U['studentA']}','owner')", "studentA", "aal1")
    check("editor cannot add admins", False, f"insert into admin_roles(user_id,role) values ('{U['studentA']}','viewer')", "editor")
    check("editor cannot promote self (0 rows changed)", True, f"update admin_roles set role='owner' where user_id='{U['editor']}' returning 1", "editor", "aal2", "")
    check("support cannot promote self (0 rows changed)", True, f"update admin_roles set role='owner' where user_id='{U['support']}' returning 1", "support", "aal2", "")
    check("viewer cannot promote self (0 rows changed)", True, f"update admin_roles set role='owner' where user_id='{U['viewer']}' returning 1", "viewer", "aal2", "")
    check("editor cannot add a second owner row for self", False, f"insert into admin_roles(user_id,role) values ('{U['owner2']}','owner')", "editor")
    check("editor cannot deactivate the owner (0 rows)", True, f"update admin_roles set is_active=false where user_id='{U['owner']}' returning 1", "editor", "aal2", "")
    check("support cannot delete the owner row (0 rows)", True, f"delete from admin_roles where user_id='{U['owner']}' returning 1", "support", "aal2", "")
    check("deleting the last owner's login account is refused", False, f"delete from auth.users where id='{U['owner']}'", None)
    check("last owner cannot demote themselves", False, f"update admin_roles set role='viewer' where user_id='{U['owner']}'", "owner")
    check("editor sees only own admin row", True, "select count(*) from admin_roles", "editor", "aal2", 1)
    check("owner sees whole admin list", True, "select count(*) from admin_roles", "owner", "aal2", 4)
    check("anon cannot read admin list", False, "select count(*) from admin_roles", "anon")
    check("anon cannot call private helpers", False, "select private.current_admin_role()::text", "anon")
    check("no API role holds TRUNCATE/REFERENCES/TRIGGER on the 10 new tables", True,
          "select bool_or(has_table_privilege(r, t, p))::text from unnest(array['anon','authenticated']) r, unnest(array['public.admin_roles','public.admin_activity_logs','public.subjects','public.chapters','public.study_materials','public.question_papers','public.video_lessons','public.student_doubts','public.doubt_answers','public.user_subscriptions']) t, unnest(array['TRUNCATE','REFERENCES','TRIGGER']) p", None, "aal2", "false")
    check("signed-in user cannot TRUNCATE admin_roles", False, "truncate public.admin_roles", "studentA", "aal1")
    check("even the Owner (API role) cannot TRUNCATE content", False, "truncate public.subjects cascade", "owner")
    check("RLS is on for all 10 new tables", True,
          "select bool_and(relrowsecurity)::text from pg_class where oid in (select unnest(array['public.admin_roles','public.admin_activity_logs','public.subjects','public.chapters','public.study_materials','public.question_papers','public.video_lessons','public.student_doubts','public.doubt_answers','public.user_subscriptions'])::regclass)", None, "aal2", "true")
    check("admin cannot call require_admin directly", False, "select private.require_admin(array['owner']::admin_role[])::text", "owner")
    check("admin cannot call write_audit directly", False, "select private.write_audit('owner','fake',null,null,null)::text", "owner")
    # ---------- student privacy ----------
    section("Student isolation & privacy")
    check("student A sees only own progress", True, "select count(*) from user_data", "studentA", "aal1", 1)
    check("student A cannot read student B profile", True, f"select count(*) from profiles where id='{U['studentB']}'", "studentA", "aal1", 0)
    check("student A can still save progress", True, f"insert into user_data(user_id,key,value) values ('{U['studentA']}','plan','{{}}')", "studentA", "aal1")
    check("student B cannot read A's progress", True, f"select count(*) from user_data where user_id='{U['studentA']}'", "studentB", "aal1", 0)
    # --- ID manipulation: student A deliberately uses student B's ID ---
    check("ID trick: A reads B's profile by B's id (0 rows)", True, f"select count(*) from profiles where id='{U['studentB']}'", "studentA", "aal1", 0)
    check("ID trick: A renames B's profile (0 rows changed)", True, f"update profiles set name='hacked' where id='{U['studentB']}' returning 1", "studentA", "aal1", "")
    check("ID trick: A changes own profile id to B's (refused)", False, f"update profiles set id='{U['studentB']}' where id='{U['studentA']}'", "studentA", "aal1")
    check("ID trick: A writes progress under B's id (refused)", False, f"insert into user_data(user_id,key,value) values ('{U['studentB']}','done','[9]')", "studentA", "aal1")
    check("ID trick: A overwrites B's progress (0 rows changed)", True, f"update user_data set value='[9]' where user_id='{U['studentB']}' returning 1", "studentA", "aal1", "")
    check("ID trick: A moves own progress to B's id (refused)", False, f"update user_data set user_id='{U['studentB']}' where user_id='{U['studentA']}'", "studentA", "aal1")
    check("ID trick: A deletes B's progress (0 rows)", True, f"delete from user_data where user_id='{U['studentB']}' returning 1", "studentA", "aal1", "")
    check("B's progress unchanged after A's attempts", True, f"select value::text from user_data where user_id='{U['studentB']}' and key='done'", None, "aal2", "[3]")
    check("B's profile name unchanged after A's attempts", True, f"select name from profiles where id='{U['studentB']}'", None, "aal2", "studentB")
    check("ID trick: A calls admin_get_student(B) (refused)", False, f"select count(*) from admin_get_student('{U['studentB']}')", "studentA", "aal1")
    check("ID trick: A calls admin_list_students (refused)", False, "select count(*) from admin_list_students()", "studentA", "aal1")
    for r in ["owner", "editor", "support", "viewer"]:
        check(f"{r}: no direct read of student progress", True, "select count(*) from user_data", r, "aal2", 0)
        check(f"{r}: no direct read of student profiles", True, f"select count(*) from profiles where id <> '{U[r]}'", r, "aal2", 0)
        check(f"{r}: no access to auth.users (emails)", False, "select count(*) from auth.users", r)
    for r in ["editor", "support", "viewer"]:
        check(f"{r} cannot list students/emails", False, "select count(*) from admin_list_students()", r)
        check(f"{r} cannot open a student", False, f"select count(*) from admin_get_student('{U['studentA']}')", r)
        check(f"{r} sees aggregate stats only", True, "select total_students from admin_overview_stats()", r, "aal2", 3)
    check("owner lists students (admins excluded; owner2 is not an admin)", True, "select count(*) from admin_list_students()", "owner", "aal2", 3)
    check("owner opens student incl. progress", True, f"select progress->>'done' from admin_get_student('{U['studentA']}')", "owner", "aal2", "[1, 2]")
    check("student list has no password column", False, "select encrypted_password from admin_list_students()", "owner")
    check("student cannot see stats", False, "select count(*) from admin_overview_stats()", "studentA", "aal1")
    # ---------- audit of student-data views ----------
    section("Audit logging")
    check("each student-list call writes exactly 1 log row", True, "select count(*) from admin_list_students()", "owner", kind="log_plus_one")
    check("opening a student writes a log row with their id", True,
          f"select count(*) from admin_get_student('{U['studentB']}')", "owner", kind="log_detail")
    check("owner cannot insert fake log rows", False, "insert into admin_activity_logs(action) values ('fake')", "owner")
    check("owner cannot edit log rows", False, "update admin_activity_logs set action='x'", "owner")
    check("owner cannot delete log rows", False, "delete from admin_activity_logs", "owner")
    check("admin_log_event refuses made-up actions", False, "select admin_log_event('view_student_list')::text", "owner")
    check("student cannot call admin_log_event", False, "select admin_log_event('dashboard_login')::text", "studentA", "aal1")
    check("PASSWORD-ONLY owner cannot call admin_log_event", False, "select admin_log_event('dashboard_login')::text", "owner", "aal1")
    check("editor records a dashboard sign-in", True, "select admin_log_event('dashboard_login')::text", "editor")
    check("that log row names the real caller (editor)", True, "select actor_id::text from admin_activity_logs where action='dashboard_login' order by id desc limit 1", "owner", "aal2", U["editor"])
    check("support reads only own log rows", True, f"select count(*) from admin_activity_logs where actor_id <> '{U['support']}'", "support", "aal2", 0)
    check("student cannot read logs", True, "select count(*) from admin_activity_logs", "studentA", "aal1", 0)
    # ---------- content ----------
    section("Content permissions (incl. Viewer = statistics only)")
    check("anon sees no draft subjects", True, "select count(*) from subjects", "anon", value=0)
    check("viewer sees no draft subjects (statistics only)", True, "select count(*) from subjects", "viewer", "aal2", 0)
    check("editor sees draft subjects", True, "select count(*) from subjects", "editor", "aal2", 5)
    check("support does not see drafts", True, "select count(*) from subjects", "support", "aal2", 0)
    check("viewer cannot edit content (0 rows)", True, "update subjects set name_en='X' returning 1", "viewer", "aal2", "")
    check("support cannot add chapter", False, "insert into chapters(subject_id,title_en) values ((select id from subjects where slug='science'),'Ch')", "support")
    check("student cannot add chapter", False, "insert into chapters(subject_id,title_en) values ((select id from subjects limit 1),'Ch')", "studentA", "aal1")
    check("editor publishes science", True, "update subjects set status='published' where slug='science'", "editor")
    check("anon sees published subject", True, "select count(*) from subjects", "anon", value=1)
    check("editor adds published Kannada/English chapter", True,
          "insert into chapters(subject_id,chapter_number,title_en,title_kn,status) values ((select id from subjects where slug='science'),1,'Chemical Reactions','ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು','published')", "editor")
    check("Kannada stored correctly", True, "select title_kn from chapters", "anon", value="ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು")
    check("premium file in free bucket refused", False,
          "insert into study_materials(subject_id,material_type,title_en,is_premium,file_bucket,file_path) values ((select id from subjects where slug='science'),'pdf_notes','P',true,'content-free','a.pdf')", "editor")
    check("editor adds premium material", True,
          "insert into study_materials(subject_id,material_type,title_en,body_en,is_premium,status,file_bucket,file_path) values ((select id from subjects where slug='science'),'pdf_notes','Premium notes','SECRET',true,'published','content-premium','sci/p.pdf')", "editor")
    check("editor adds DRAFT free material", True,
          "insert into study_materials(subject_id,chapter_id,material_type,title_en,status,file_bucket,file_path) values ((select id from subjects where slug='science'),(select id from chapters limit 1),'pdf_notes','Free notes','draft','content-free','sci/f.pdf')", "editor")
    check("viewer sees no premium or draft materials", True, "select count(*) from study_materials", "viewer", "aal2", 0)
    check("support sees no premium or draft materials", True, "select count(*) from study_materials", "support", "aal2", 0)
    check("free student cannot read premium row", True, "select count(*) from study_materials where is_premium", "studentA", "aal1", 0)
    check("draft row hidden from students", True, "select count(*) from study_materials", "studentA", "aal1", 0)
    check("locked title shown via premium_catalog", True, "select title_en from premium_catalog() where kind='material'", "studentA", "aal1", "Premium notes")
    check("chapter must belong to chosen subject", False,
          "insert into study_materials(subject_id,chapter_id,material_type,title_en) values ((select id from subjects where slug='kannada'),(select id from chapters limit 1),'other','x')", "editor")
    check("bad YouTube id refused", False,
          "insert into video_lessons(subject_id,title_en,video_url,youtube_id) values ((select id from subjects where slug='science'),'v','https://youtu.be/x','bad')", "editor")
    check("subject with chapters cannot be deleted", False, "delete from subjects where slug='science'", "editor")
    # ---------- storage (row-level rules on storage.objects) ----------
    section("Storage")
    check("editor uploads free file (draft)", True, "insert into storage.objects(bucket_id,name) values ('content-free','sci/f.pdf')", "editor")
    check("editor uploads premium file", True, "insert into storage.objects(bucket_id,name) values ('content-premium','sci/p.pdf')", "editor")
    check("editor uploads an unattached free file", True, "insert into storage.objects(bucket_id,name) values ('content-free','sci/unused.pdf')", "editor")
    check("DRAFT free file: anon cannot read", True, "select count(*) from storage.objects where bucket_id='content-free'", "anon", value=0)
    check("DRAFT free file: student cannot read", True, "select count(*) from storage.objects where bucket_id='content-free'", "studentA", "aal1", 0)
    check("editor publishes free material", True, "update study_materials set status='published' where title_en='Free notes'", "editor")
    check("PUBLISHED free file readable by anon (and only that file)", True,
          "select string_agg(name,',') from storage.objects where bucket_id='content-free'", "anon", value="sci/f.pdf")
    check("editor unpublishes the CHAPTER", True, "update chapters set status='draft'", "editor")
    check("chapter unpublished: file hidden again", True, "select count(*) from storage.objects where bucket_id='content-free'", "anon", value=0)
    check("chapter unpublished: its material hidden", True, "select count(*) from study_materials where not is_premium", "anon", value=0)
    check("editor republishes chapter", True, "update chapters set status='published'", "editor")
    check("editor unpublishes the material", True, "update study_materials set status='draft' where title_en='Free notes'", "editor")
    check("material unpublished: file hidden", True, "select count(*) from storage.objects where bucket_id='content-free'", "anon", value=0)
    check("premium bucket: student blocked", True, "select count(*) from storage.objects where bucket_id='content-premium'", "studentA", "aal1", 0)
    check("premium bucket: anon blocked", True, "select count(*) from storage.objects where bucket_id='content-premium'", "anon", value=0)
    check("student cannot upload", False, "insert into storage.objects(bucket_id,name) values ('content-free','x.pdf')", "studentA", "aal1")
    check("support cannot upload", False, "insert into storage.objects(bucket_id,name) values ('content-free','x.pdf')", "support")
    check("viewer cannot read premium files", True, "select count(*) from storage.objects where bucket_id='content-premium'", "viewer", "aal2", 0)
    check("PASSWORD-ONLY editor cannot upload", False, "insert into storage.objects(bucket_id,name) values ('content-free','y.pdf')", "editor", "aal1")
    check("editor previews premium file", True, "select count(*) from storage.objects where bucket_id='content-premium'", "editor", "aal2", 1)
    # ---------- subscriptions ----------
    section("Premium content & subscriptions")
    check("student cannot grant self premium", False,
          f"insert into user_subscriptions(user_id,source,status,expires_at) values ('{U['studentA']}','manual_admin','active',now()+interval '30 days')", "studentA", "aal1")
    check("owner cannot fake a Razorpay payment", False,
          f"insert into user_subscriptions(user_id,source,status,expires_at,provider_ref) values ('{U['studentA']}','razorpay','active',now()+interval '30 days','pay_fake')", "owner")
    check("manual grant needs expiry", False, f"insert into user_subscriptions(user_id,source,status) values ('{U['studentA']}','manual_admin','active')", "owner")
    check("support cannot grant premium", False,
          f"insert into user_subscriptions(user_id,source,status,expires_at) values ('{U['studentA']}','manual_admin','active',now()+interval '30 days')", "support")
    check("owner grants manual premium", True,
          f"insert into user_subscriptions(user_id,source,status,expires_at,note) values ('{U['studentA']}','manual_admin','active',now()+interval '30 days','test')", "owner")
    check("support cannot read subscriptions", True, "select count(*) from user_subscriptions", "support", "aal2", 0)
    check("viewer cannot read subscriptions", True, "select count(*) from user_subscriptions", "viewer", "aal2", 0)
    check("premium student reads premium row", True, "select body_en from study_materials where is_premium", "studentA", "aal1", "SECRET")
    check("premium student: still no direct premium file access", True, "select count(*) from storage.objects where bucket_id='content-premium'", "studentA", "aal1", 0)
    check("other student still blocked from premium", True, "select count(*) from study_materials where is_premium", "studentB", "aal1", 0)
    check("student B cannot read A's subscription", True, "select count(*) from user_subscriptions", "studentB", "aal1", 0)
    check("ID trick: B reads A's subscription by A's id (0 rows)", True, f"select count(*) from user_subscriptions where user_id='{U['studentA']}'", "studentB", "aal1", 0)
    check("ID trick: B copies A's premium to self (refused)", False,
          f"insert into user_subscriptions(user_id,source,status,expires_at) values ('{U['studentB']}','manual_admin','active',now()+interval '1 year')", "studentB", "aal1")
    check("ID trick: B moves A's subscription to self (refused: column locked)", False, f"update user_subscriptions set user_id='{U['studentB']}' where user_id='{U['studentA']}' returning 1", "studentB", "aal1")
    check("student cannot see raw payment data", False, "select provider_payload::text from user_subscriptions", "studentA", "aal1")
    check("premium student cannot flip a premium row to free (0 rows)", True, "update study_materials set is_premium=false where is_premium returning 1", "studentA", "aal1", "")
    check("free student cannot flip a premium row to free (0 rows)", True, "update study_materials set is_premium=false returning 1", "studentB", "aal1", "")
    check("a free row cannot point to the premium bucket", False,
          "insert into study_materials(subject_id,material_type,title_en,status,file_bucket,file_path) values ((select id from subjects where slug='science'),'pdf_notes','trick','published','content-premium','sci/p.pdf')", "editor")
    check("(setup) free published row with the SAME file name in the free bucket", True,
          "insert into study_materials(subject_id,material_type,title_en,status,file_bucket,file_path) values ((select id from subjects where slug='science'),'pdf_notes','same name','published','content-free','sci/p.pdf')", "editor")
    check("same-name free row does not open the premium file", True, "select count(*) from storage.objects where bucket_id='content-premium'", "anon", value=0)
    check("guessed exact premium path: visitor gets nothing", True, "select count(*) from storage.objects where bucket_id='content-premium' and name='sci/p.pdf'", "anon", value=0)
    check("guessed exact premium path: free student gets nothing", True, "select count(*) from storage.objects where bucket_id='content-premium' and name='sci/p.pdf'", "studentB", "aal1", 0)
    check("premium_catalog exposes no text or file path", False, "select body_en from premium_catalog()", "studentB", "aal1")
    check("student cannot extend premium (0 rows)", True, "update user_subscriptions set expires_at=now()+interval '9 years' returning 1", "studentA", "aal1", "")
    # ---------- doubts ----------
    section("Doubts")
    check("student asks a doubt", True, "insert into student_doubts(question,status) values ('What is a redox reaction?','resolved')", "studentA", "aal1")
    check("doubt forced to pending", True, "select status::text from student_doubts", "studentA", "aal1", "pending")
    check("doubt sent 'as B' is saved as A's own", True,
          f"insert into student_doubts(student_id,question) values ('{U['studentB']}','Fake question here') returning (student_id='{U['studentA']}')::text", "studentA", "aal1", "true")
    check("student B cannot see A's doubts", True, "select count(*) from student_doubts", "studentB", "aal1", 0)
    check("(setup) student B asks own doubt", True, "insert into student_doubts(question) values ('B private question here')", "studentB", "aal1")
    check("ID trick: A reads B's doubt by its id (0 rows)", True,
          "select count(*) from student_doubts where id=(select id from student_doubts where question like 'B private%')", "studentA", "aal1", 0)
    check("ID trick: A opens B's doubt via admin_get_doubt (refused)", False,
          "select count(*) from admin_get_doubt((select id from student_doubts where question like 'What%'))", "studentA", "aal1")
    check("ID trick: A lists doubts via admin_list_doubts (refused)", False, "select count(*) from admin_list_doubts()", "studentA", "aal1")
    check("ID trick: A answers own doubt via admin function (refused)", False,
          "select admin_answer_doubt((select id from student_doubts limit 1),'self answer')::text", "studentA", "aal1")
    check("anon cannot ask", False, "insert into student_doubts(question) values ('Hello there')", "anon")
    check("student cannot change own doubt", False, "update student_doubts set status='resolved'", "studentA", "aal1")
    for r in ["owner", "support", "editor", "viewer"]:
        check(f"{r}: no direct read of doubts table", True, "select count(*) from student_doubts", r, "aal2", 0)
    check("editor cannot list doubts", False, "select count(*) from admin_list_doubts()", "editor")
    check("viewer cannot list doubts", False, "select count(*) from admin_list_doubts()", "viewer")
    check("PASSWORD-ONLY support cannot list doubts", False, "select count(*) from admin_list_doubts()", "support", "aal1")
    check("support sees student name + class only", True,
          "select student_name||','||coalesce(student_class,'') from admin_list_doubts() where question like 'What%'", "support", "aal2", "studentA,Class 10")
    check("doubt list has no email column", False, "select email from admin_list_doubts()", "support")
    check("support answers via function", True,
          "select (admin_answer_doubt((select id from admin_list_doubts() where question like 'What%'), 'Oxidation and reduction together.') is not null)::text", "support", "aal2", "true")
    check("doubt auto-marked answered", True, "select status::text from student_doubts where question like 'What%'", "studentA", "aal1", "answered")
    check("student sees the answer", True, "select answer from doubt_answers", "studentA", "aal1", "Oxidation and reduction together.")
    check("student B cannot see the answer", True, "select count(*) from doubt_answers", "studentB", "aal1", 0)
    check("ID trick: B reads answers by A's doubt id (0 rows)", True,
          "select count(*) from doubt_answers where doubt_id in (select id from student_doubts)", "studentB", "aal1", 0)
    check("B still sees only own doubt", True, "select question from student_doubts", "studentB", "aal1", "B private question here")
    check("support cannot write answers directly", False,
          "insert into doubt_answers(doubt_id,answer) values ((select id from admin_list_doubts() limit 1),'x')", "support")
    check("editor cannot answer", False, "select admin_answer_doubt('00000000-0000-4000-8000-000000000000','x')::text", "editor")
    check("support resolves", True, "select admin_set_doubt_status((select id from admin_list_doubts() where question like 'What%'),'resolved')::text", "support")
    check("resolved time stamped", True, "select (resolved_at is not null)::text from student_doubts where question like 'What%'", "studentA", "aal1", "true")
    check("support hides answer", True, "select admin_set_answer_visible((select (a->>'id')::uuid from admin_get_doubt((select id from admin_list_doubts() where question like 'What%')) g, jsonb_array_elements(g.answers) a limit 1), false)::text", "support")
    check("hidden answer not shown to student", True, "select count(*) from doubt_answers", "studentA", "aal1", 0)
    check("support's doubt work was logged", True,
          f"select (count(*)>=4)::text from admin_activity_logs where actor_id='{U['support']}'", "support", "aal2", "true")
    # ---------- deactivation, authenticator removal, sign-out ----------
    section("MFA (2-step verification)")
    check("owner deactivates editor", True, f"update admin_roles set is_active=false where user_id='{U['editor']}'", "owner")
    check("deactivated editor cannot edit", False, "insert into chapters(subject_id,title_en) values ((select id from subjects where slug='science'),'Ch2')", "editor")
    check("(setup) remove support's authenticator", True, f"delete from auth.mfa_factors where user_id='{U['support']}'", None)
    check("support without authenticator loses access at once", False, "select count(*) from admin_list_doubts()", "support")
    check("(setup) revoke viewer's sessions (sign-out everywhere)", True, f"delete from auth.sessions where user_id='{U['viewer']}'", None)
    check("viewer with revoked session loses access at once", False, "select count(*) from admin_overview_stats()", "viewer")
    section("Privilege escalation & Owner safety")
    check("owner makes owner2 a second owner", True, f"insert into admin_roles(user_id,role) values ('{U['owner2']}','owner')", "owner")
    check("owner2 demotes the first owner (another owner remains)", True, f"update admin_roles set role='viewer' where user_id='{U['owner']}'", "owner2")
    check("owner2, now the only owner, cannot demote self", False, f"update admin_roles set role='viewer' where user_id='{U['owner2']}'", "owner2")
    check("owner2 cannot deactivate self", False, f"update admin_roles set is_active=false where user_id='{U['owner2']}'", "owner2")
    check("owner2 cannot delete own row", False, f"delete from admin_roles where user_id='{U['owner2']}'", "owner2")
    check("demoted first owner has no owner powers", False, f"insert into admin_roles(user_id,role) values ('{U['studentB']}','viewer')", "owner")


def bootstrap_sql():
    boot = open(__file__.rsplit("/", 2)[0] + "/manual/bootstrap_owner.sql").read()
    return boot.replace("REPLACE_WITH_ADMIN_EMAIL@example.com", EMAIL.format("owner"))


def dq(s, tag="q"):
    assert f"${tag}$" not in s
    return f"${tag}${s}${tag}$"


def emit():
    build_checks()
    out = ["-- ExpoVidya security test script. DISPOSABLE DATABASES ONLY.",
           "create table if not exists public._ev_test_results(n int primary key, name text, passed boolean, detail text);",
           "truncate public._ev_test_results;",
           SETUP,
           bootstrap_sql(),
           # second owner must be refused
           "do $b$ begin begin " + bootstrap_sql().replace(EMAIL.format("owner"), EMAIL.format("owner2")).replace("do $$", "execute $x$ do $$").rstrip().rstrip(";") + "; $x$;"
           " insert into public._ev_test_results values (0,'bootstrap refuses a second owner',false,'second owner was created');"
           " exception when others then insert into public._ev_test_results values (0,'bootstrap refuses a second owner',true,sqlerrm); end; end $b$;"]
    for n, c in enumerate(CHECKS, 1):
        claims = claims_for(c["who"], c["aal"], c["claims"])
        role = role_for(c["who"])
        sql = c["sql"]
        returns = sql.lstrip().lower().startswith("select") or " returning " in sql.lower()
        run = f"execute {dq(sql)} into got;" if returns else f"execute {dq(sql)};"
        expect = "null" if c["value"] is None else dq(str(c["value"]), "v")
        switch = (f"perform set_config('request.jwt.claims', {dq(claims, 'c')}, true); execute 'set local role {role}';"
                  if role else "perform set_config('request.jwt.claims', '', true);")
        if c["kind"] == "log_plus_one":
            verdict = "passed := ok = true and after = before + 1; detail := format('before=%s after=%s', before, after);"
        elif c["kind"] == "log_detail":
            verdict = (f"passed := ok and exists (select 1 from public.admin_activity_logs where action='view_student_detail' "
                       f"and record_id='{U['studentB']}'); detail := 'detail log present=' || passed;")
        else:
            verdict = (f"passed := (ok = {str(c['expect_ok']).lower()}) and ({expect} is null or coalesce(got,'') = {expect});"
                       " detail := format('ok=%s got=%s err=%s', ok, got, err);")
        out.append(f"""do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    {switch}
    {run}
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  {verdict}
  insert into public._ev_test_results values ({n}, {dq(c['name'], 'n')}, passed, left(detail, 300));
end $t$;""")
    return "\n".join(out)


READONLY_CHECK = (
    "start transaction read only; set local role authenticated; "
    f"set local request.jwt.claims = '{claims_for('owner2', 'aal2')}'; "
    "select count(*) from admin_list_students(); commit;")

def catalogue():
    build_checks()
    from collections import OrderedDict
    groups = OrderedDict()
    for n, c in enumerate(CHECKS, 1):
        groups.setdefault(c["category"], []).append((n, c))
    lines = ["# ExpoVidya security checks — catalogue", "",
             f"{len(CHECKS) + 2} checks: #0 bootstrap refuses a second owner, #1–#{len(CHECKS)} below, and the separate read-only check.", ""]
    for g, items in groups.items():
        lines += [f"## {g} ({len(items)})", "", "| # | Who | Session | Check | Expected |", "|---|---|---|---|---|"]
        for n, c in items:
            who = c["who"] or "database (setup)"
            sess = "-" if c["who"] in (None, "anon") or c["claims"] else ("2-step" if c["aal"] == "aal2" else "password only")
            if c["claims"]: sess = "forged/ended"
            exp = ("allowed" if c["expect_ok"] else "refused") + ("" if c["value"] is None else f" → `{c['value'] if c['value'] != '' else '0 rows'}`")
            lines.append(f"| {n} | {who} | {sess} | {c['name']} | {exp} |")
        lines.append("")
    return "\n".join(lines)


if __name__ == "__main__":
    if MODE == "catalogue":
        print(catalogue())
    elif MODE == "emit":
        print(emit())
    elif MODE == "readonly":
        print(READONLY_CHECK)
    elif MODE == "local":
        script = emit()
        p = subprocess.run(f"psql {PSQL} -X -q -v ON_ERROR_STOP=1", shell=True, input=script, capture_output=True, text=True)
        if p.returncode != 0:
            print(p.stderr[-2000:]); sys.exit(2)
        p = subprocess.run(f"psql {PSQL} -X -qtA -F'|' -c \"select n,passed,name,detail from public._ev_test_results order by n\"",
                           shell=True, capture_output=True, text=True)
        rows = [r.split("|", 3) for r in p.stdout.strip().splitlines()]
        for n, passed, name, detail in rows:
            print(("PASS " if passed == "t" else "FAIL ") + name + ("" if passed == "t" else "  -> " + detail))
        r = subprocess.run(f"psql {PSQL} -X -qtA -v ON_ERROR_STOP=1", shell=True, input=READONLY_CHECK, capture_output=True, text=True)
        ro_ok = r.returncode != 0 and "read-only" in r.stderr
        print(("PASS " if ro_ok else "FAIL ") + "read-only request cannot fetch the student list (log write refused)")
        total = len(rows) + 1
        good = sum(1 for x in rows if x[1] == "t") + ro_ok
        print(f"\n{good}/{total} checks passed")
        sys.exit(0 if good == total else 1)
