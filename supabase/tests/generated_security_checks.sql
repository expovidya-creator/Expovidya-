-- ExpoVidya security test script. DISPOSABLE DATABASES ONLY.
create table if not exists public._ev_test_results(n int primary key, name text, passed boolean, detail text);
truncate public._ev_test_results;
insert into auth.users (instance_id,id,aud,role,email,raw_user_meta_data,last_sign_in_at,created_at,updated_at) values ('00000000-0000-0000-0000-000000000000','00000000-0000-4000-8000-000000000001','authenticated','authenticated','studentA@test.expovidya.invalid','{"name":"studentA"}',now(),now(),now());
insert into auth.users (instance_id,id,aud,role,email,raw_user_meta_data,last_sign_in_at,created_at,updated_at) values ('00000000-0000-0000-0000-000000000000','00000000-0000-4000-8000-000000000002','authenticated','authenticated','studentB@test.expovidya.invalid','{"name":"studentB"}',now(),now(),now());
insert into auth.users (instance_id,id,aud,role,email,raw_user_meta_data,last_sign_in_at,created_at,updated_at) values ('00000000-0000-0000-0000-000000000000','00000000-0000-4000-8000-000000000003','authenticated','authenticated','owner@test.expovidya.invalid','{"name":"owner"}',now(),now(),now());
insert into auth.users (instance_id,id,aud,role,email,raw_user_meta_data,last_sign_in_at,created_at,updated_at) values ('00000000-0000-0000-0000-000000000000','00000000-0000-4000-8000-000000000004','authenticated','authenticated','editor@test.expovidya.invalid','{"name":"editor"}',now(),now(),now());
insert into auth.users (instance_id,id,aud,role,email,raw_user_meta_data,last_sign_in_at,created_at,updated_at) values ('00000000-0000-0000-0000-000000000000','00000000-0000-4000-8000-000000000005','authenticated','authenticated','support@test.expovidya.invalid','{"name":"support"}',now(),now(),now());
insert into auth.users (instance_id,id,aud,role,email,raw_user_meta_data,last_sign_in_at,created_at,updated_at) values ('00000000-0000-0000-0000-000000000000','00000000-0000-4000-8000-000000000006','authenticated','authenticated','viewer@test.expovidya.invalid','{"name":"viewer"}',now(),now(),now());
insert into auth.users (instance_id,id,aud,role,email,raw_user_meta_data,last_sign_in_at,created_at,updated_at) values ('00000000-0000-0000-0000-000000000000','00000000-0000-4000-8000-000000000007','authenticated','authenticated','owner2@test.expovidya.invalid','{"name":"owner2"}',now(),now(),now());
insert into auth.sessions (id,user_id,aal,created_at,updated_at) values ('10000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000001','aal2',now(),now()),('20000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000001','aal1',now(),now());
insert into auth.sessions (id,user_id,aal,created_at,updated_at) values ('10000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000002','aal2',now(),now()),('20000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000002','aal1',now(),now());
insert into auth.sessions (id,user_id,aal,created_at,updated_at) values ('10000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000003','aal2',now(),now()),('20000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000003','aal1',now(),now());
insert into auth.sessions (id,user_id,aal,created_at,updated_at) values ('10000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000004','aal2',now(),now()),('20000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000004','aal1',now(),now());
insert into auth.sessions (id,user_id,aal,created_at,updated_at) values ('10000000-0000-4000-8000-000000000005','00000000-0000-4000-8000-000000000005','aal2',now(),now()),('20000000-0000-4000-8000-000000000005','00000000-0000-4000-8000-000000000005','aal1',now(),now());
insert into auth.sessions (id,user_id,aal,created_at,updated_at) values ('10000000-0000-4000-8000-000000000006','00000000-0000-4000-8000-000000000006','aal2',now(),now()),('20000000-0000-4000-8000-000000000006','00000000-0000-4000-8000-000000000006','aal1',now(),now());
insert into auth.sessions (id,user_id,aal,created_at,updated_at) values ('10000000-0000-4000-8000-000000000007','00000000-0000-4000-8000-000000000007','aal2',now(),now()),('20000000-0000-4000-8000-000000000007','00000000-0000-4000-8000-000000000007','aal1',now(),now());
insert into auth.mfa_factors (id,user_id,friendly_name,factor_type,status,created_at,updated_at) values (gen_random_uuid(),'00000000-0000-4000-8000-000000000003','test','totp','verified',now(),now());
insert into auth.mfa_factors (id,user_id,friendly_name,factor_type,status,created_at,updated_at) values (gen_random_uuid(),'00000000-0000-4000-8000-000000000004','test','totp','verified',now(),now());
insert into auth.mfa_factors (id,user_id,friendly_name,factor_type,status,created_at,updated_at) values (gen_random_uuid(),'00000000-0000-4000-8000-000000000005','test','totp','verified',now(),now());
insert into auth.mfa_factors (id,user_id,friendly_name,factor_type,status,created_at,updated_at) values (gen_random_uuid(),'00000000-0000-4000-8000-000000000006','test','totp','verified',now(),now());
insert into auth.mfa_factors (id,user_id,friendly_name,factor_type,status,created_at,updated_at) values (gen_random_uuid(),'00000000-0000-4000-8000-000000000007','test','totp','verified',now(),now());
insert into public.user_data(user_id,key,value) values ('00000000-0000-4000-8000-000000000001','done','[1,2]'),('00000000-0000-4000-8000-000000000002','done','[3]');

-- =====================================================================
-- ExpoVidya — create the FIRST Owner admin (run ONCE, by hand)
-- ---------------------------------------------------------------------
-- WHERE TO RUN: Supabase Dashboard → SQL Editor (you must be logged in
-- to supabase.com with your own account, which should have 2-step
-- verification turned on).
--
-- WHY THIS IS SAFE: there is no button, website page or app call that
-- can make someone an admin. Only this script, run inside the Supabase
-- dashboard, can create the first Owner. After that, only an Owner can
-- add other admins from the dashboard.
--
-- BEFORE RUNNING:
--   1. Authentication → Users → "Add user" → "Create new user".
--      Use a SEPARATE email just for admin work (not a student account).
--      Use a long, unique password. Tick "Auto Confirm User".
--   2. Replace the email below with that admin email.
-- =====================================================================

do $$
declare
  v_email text := 'owner@test.expovidya.invalid';   -- <-- change this
  v_uid   uuid;
begin
  if v_email like 'REPLACE_WITH%' then
    raise exception 'Please put your admin email in v_email first.';
  end if;

  -- Run one at a time: if this script is started twice at the same moment,
  -- the second run waits here, then sees the first Owner and stops.
  perform pg_advisory_xact_lock(hashtext('expovidya:owner-guard'));

  if exists (select 1 from public.admin_roles where role = 'owner') then
    raise exception 'An Owner already exists. Add more admins from the dashboard instead.';
  end if;

  select id into v_uid from auth.users where lower(email) = lower(v_email);
  if v_uid is null then
    raise exception 'No user with email %. Create it first under Authentication → Users.', v_email;
  end if;

  insert into public.admin_roles (user_id, role, is_active, note)
  values (v_uid, 'owner', true, 'First owner, created from Supabase SQL editor');

  insert into public.admin_activity_logs (actor_id, actor_role, action, table_name, record_id, summary)
  values (null, null, 'bootstrap_owner', 'admin_roles', v_uid::text, 'First owner created from SQL editor');

  raise notice 'Done: % is now the ExpoVidya Owner. Next: sign in to the admin dashboard and set up the authenticator app.', v_email;
end $$;

do $b$ begin begin -- =====================================================================
-- ExpoVidya — create the FIRST Owner admin (run ONCE, by hand)
-- ---------------------------------------------------------------------
-- WHERE TO RUN: Supabase Dashboard → SQL Editor (you must be logged in
-- to supabase.com with your own account, which should have 2-step
-- verification turned on).
--
-- WHY THIS IS SAFE: there is no button, website page or app call that
-- can make someone an admin. Only this script, run inside the Supabase
-- dashboard, can create the first Owner. After that, only an Owner can
-- add other admins from the dashboard.
--
-- BEFORE RUNNING:
--   1. Authentication → Users → "Add user" → "Create new user".
--      Use a SEPARATE email just for admin work (not a student account).
--      Use a long, unique password. Tick "Auto Confirm User".
--   2. Replace the email below with that admin email.
-- =====================================================================

execute $x$ do $$
declare
  v_email text := 'owner2@test.expovidya.invalid';   -- <-- change this
  v_uid   uuid;
begin
  if v_email like 'REPLACE_WITH%' then
    raise exception 'Please put your admin email in v_email first.';
  end if;

  -- Run one at a time: if this script is started twice at the same moment,
  -- the second run waits here, then sees the first Owner and stops.
  perform pg_advisory_xact_lock(hashtext('expovidya:owner-guard'));

  if exists (select 1 from public.admin_roles where role = 'owner') then
    raise exception 'An Owner already exists. Add more admins from the dashboard instead.';
  end if;

  select id into v_uid from auth.users where lower(email) = lower(v_email);
  if v_uid is null then
    raise exception 'No user with email %. Create it first under Authentication → Users.', v_email;
  end if;

  insert into public.admin_roles (user_id, role, is_active, note)
  values (v_uid, 'owner', true, 'First owner, created from Supabase SQL editor');

  insert into public.admin_activity_logs (actor_id, actor_role, action, table_name, record_id, summary)
  values (null, null, 'bootstrap_owner', 'admin_roles', v_uid::text, 'First owner created from SQL editor');

  raise notice 'Done: % is now the ExpoVidya Owner. Next: sign in to the admin dashboard and set up the authenticator app.', v_email;
end $$; $x$; insert into public._ev_test_results values (0,'bootstrap refuses a second owner',false,'second owner was created'); exception when others then insert into public._ev_test_results values (0,'bootstrap refuses a second owner',true,sqlerrm); end; end $b$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_roles(user_id,role) values ('00000000-0000-4000-8000-000000000004','editor')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (1, $n$owner with 2-step adds editor$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_roles(user_id,role) values ('00000000-0000-4000-8000-000000000005','support')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (2, $n$owner adds support$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_roles(user_id,role) values ('00000000-0000-4000-8000-000000000006','viewer')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (3, $n$owner adds viewer$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_roles(user_id,role) values ('00000000-0000-4000-8000-000000000007','owner')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (4, $n$PASSWORD-ONLY owner cannot add admins$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (5, $n$PASSWORD-ONLY owner cannot list students$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_get_student('00000000-0000-4000-8000-000000000001')$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (6, $n$PASSWORD-ONLY owner cannot open a student$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_overview_stats()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (7, $n$PASSWORD-ONLY owner cannot see stats$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into user_subscriptions(user_id,source,status,expires_at) values ('00000000-0000-4000-8000-000000000001','manual_admin','active',now()+interval '30 days')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (8, $n$PASSWORD-ONLY owner cannot grant premium$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into chapters(subject_id,title_en) values ((select id from subjects where slug='science'),'x')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (9, $n$PASSWORD-ONLY editor cannot add content$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from subjects$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (10, $n$PASSWORD-ONLY editor sees no drafts$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_activity_logs$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (11, $n$PASSWORD-ONLY owner reads no logs$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_roles$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (12, $n$PASSWORD-ONLY owner sees no admin list$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (13, $n$token says aal2 but session is password-only: refused$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "30000000-0000-4000-8000-000000000000"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (14, $n$token says aal2 but session no longer exists: refused$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select role||','||mfa_ok from my_admin_status()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$owner,false$v$ is null or coalesce(got,'') = $v$owner,false$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (15, $n$my_admin_status (password only): mfa_ok=false$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select role||','||mfa_ok from my_admin_status()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$owner,true$v$ is null or coalesce(got,'') = $v$owner,true$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (16, $n$my_admin_status (2-step): mfa_ok=true$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_roles(user_id,role) values ('00000000-0000-4000-8000-000000000001','owner')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (17, $n$student cannot make themselves admin$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_roles(user_id,role) values ('00000000-0000-4000-8000-000000000001','viewer')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (18, $n$editor cannot add admins$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_roles set role='owner' where user_id='00000000-0000-4000-8000-000000000004' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (19, $n$editor cannot promote self (0 rows changed)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_roles set role='owner' where user_id='00000000-0000-4000-8000-000000000005' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (20, $n$support cannot promote self (0 rows changed)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_roles set role='owner' where user_id='00000000-0000-4000-8000-000000000006' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (21, $n$viewer cannot promote self (0 rows changed)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_roles(user_id,role) values ('00000000-0000-4000-8000-000000000007','owner')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (22, $n$editor cannot add a second owner row for self$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_roles set is_active=false where user_id='00000000-0000-4000-8000-000000000003' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (23, $n$editor cannot deactivate the owner (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$delete from admin_roles where user_id='00000000-0000-4000-8000-000000000003' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (24, $n$support cannot delete the owner row (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', '', true);
    execute $q$delete from auth.users where id='00000000-0000-4000-8000-000000000003'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (25, $n$deleting the last owner's login account is refused$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_roles set role='viewer' where user_id='00000000-0000-4000-8000-000000000003'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (26, $n$last owner cannot demote themselves$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_roles$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$1$v$ is null or coalesce(got,'') = $v$1$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (27, $n$editor sees only own admin row$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_roles$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$4$v$ is null or coalesce(got,'') = $v$4$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (28, $n$owner sees whole admin list$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from admin_roles$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (29, $n$anon cannot read admin list$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select private.current_admin_role()::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (30, $n$anon cannot call private helpers$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', '', true);
    execute $q$select bool_or(has_table_privilege(r, t, p))::text from unnest(array['anon','authenticated']) r, unnest(array['public.admin_roles','public.admin_activity_logs','public.subjects','public.chapters','public.study_materials','public.question_papers','public.video_lessons','public.student_doubts','public.doubt_answers','public.user_subscriptions']) t, unnest(array['TRUNCATE','REFERENCES','TRIGGER']) p$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$false$v$ is null or coalesce(got,'') = $v$false$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (31, $n$no API role holds TRUNCATE/REFERENCES/TRIGGER on the 10 new tables$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$truncate public.admin_roles$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (32, $n$signed-in user cannot TRUNCATE admin_roles$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$truncate public.subjects cascade$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (33, $n$even the Owner (API role) cannot TRUNCATE content$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', '', true);
    execute $q$select bool_and(relrowsecurity)::text from pg_class where oid in (select unnest(array['public.admin_roles','public.admin_activity_logs','public.subjects','public.chapters','public.study_materials','public.question_papers','public.video_lessons','public.student_doubts','public.doubt_answers','public.user_subscriptions'])::regclass)$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$true$v$ is null or coalesce(got,'') = $v$true$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (34, $n$RLS is on for all 10 new tables$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select private.require_admin(array['owner']::admin_role[])::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (35, $n$admin cannot call require_admin directly$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select private.write_audit('owner','fake',null,null,null)::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (36, $n$admin cannot call write_audit directly$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_data$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$1$v$ is null or coalesce(got,'') = $v$1$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (37, $n$student A sees only own progress$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from profiles where id='00000000-0000-4000-8000-000000000002'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (38, $n$student A cannot read student B profile$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into user_data(user_id,key,value) values ('00000000-0000-4000-8000-000000000001','plan','{}')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (39, $n$student A can still save progress$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_data where user_id='00000000-0000-4000-8000-000000000001'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (40, $n$student B cannot read A's progress$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from profiles where id='00000000-0000-4000-8000-000000000002'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (41, $n$ID trick: A reads B's profile by B's id (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$update profiles set name='hacked' where id='00000000-0000-4000-8000-000000000002' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (42, $n$ID trick: A renames B's profile (0 rows changed)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$update profiles set id='00000000-0000-4000-8000-000000000002' where id='00000000-0000-4000-8000-000000000001'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (43, $n$ID trick: A changes own profile id to B's (refused)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into user_data(user_id,key,value) values ('00000000-0000-4000-8000-000000000002','done','[9]')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (44, $n$ID trick: A writes progress under B's id (refused)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$update user_data set value='[9]' where user_id='00000000-0000-4000-8000-000000000002' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (45, $n$ID trick: A overwrites B's progress (0 rows changed)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$update user_data set user_id='00000000-0000-4000-8000-000000000002' where user_id='00000000-0000-4000-8000-000000000001'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (46, $n$ID trick: A moves own progress to B's id (refused)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$delete from user_data where user_id='00000000-0000-4000-8000-000000000002' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (47, $n$ID trick: A deletes B's progress (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', '', true);
    execute $q$select value::text from user_data where user_id='00000000-0000-4000-8000-000000000002' and key='done'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$[3]$v$ is null or coalesce(got,'') = $v$[3]$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (48, $n$B's progress unchanged after A's attempts$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', '', true);
    execute $q$select name from profiles where id='00000000-0000-4000-8000-000000000002'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$studentB$v$ is null or coalesce(got,'') = $v$studentB$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (49, $n$B's profile name unchanged after A's attempts$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_get_student('00000000-0000-4000-8000-000000000002')$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (50, $n$ID trick: A calls admin_get_student(B) (refused)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (51, $n$ID trick: A calls admin_list_students (refused)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_data$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (52, $n$owner: no direct read of student progress$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from profiles where id <> '00000000-0000-4000-8000-000000000003'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (53, $n$owner: no direct read of student profiles$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from auth.users$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (54, $n$owner: no access to auth.users (emails)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_data$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (55, $n$editor: no direct read of student progress$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from profiles where id <> '00000000-0000-4000-8000-000000000004'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (56, $n$editor: no direct read of student profiles$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from auth.users$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (57, $n$editor: no access to auth.users (emails)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_data$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (58, $n$support: no direct read of student progress$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from profiles where id <> '00000000-0000-4000-8000-000000000005'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (59, $n$support: no direct read of student profiles$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from auth.users$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (60, $n$support: no access to auth.users (emails)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_data$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (61, $n$viewer: no direct read of student progress$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from profiles where id <> '00000000-0000-4000-8000-000000000006'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (62, $n$viewer: no direct read of student profiles$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from auth.users$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (63, $n$viewer: no access to auth.users (emails)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (64, $n$editor cannot list students/emails$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_get_student('00000000-0000-4000-8000-000000000001')$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (65, $n$editor cannot open a student$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select total_students from admin_overview_stats()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$3$v$ is null or coalesce(got,'') = $v$3$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (66, $n$editor sees aggregate stats only$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (67, $n$support cannot list students/emails$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_get_student('00000000-0000-4000-8000-000000000001')$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (68, $n$support cannot open a student$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select total_students from admin_overview_stats()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$3$v$ is null or coalesce(got,'') = $v$3$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (69, $n$support sees aggregate stats only$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (70, $n$viewer cannot list students/emails$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_get_student('00000000-0000-4000-8000-000000000001')$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (71, $n$viewer cannot open a student$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select total_students from admin_overview_stats()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$3$v$ is null or coalesce(got,'') = $v$3$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (72, $n$viewer sees aggregate stats only$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$3$v$ is null or coalesce(got,'') = $v$3$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (73, $n$owner lists students (admins excluded; owner2 is not an admin)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select progress->>'done' from admin_get_student('00000000-0000-4000-8000-000000000001')$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$[1, 2]$v$ is null or coalesce(got,'') = $v$[1, 2]$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (74, $n$owner opens student incl. progress$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select encrypted_password from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (75, $n$student list has no password column$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_overview_stats()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (76, $n$student cannot see stats$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_students()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := ok = true and after = before + 1; detail := format('before=%s after=%s', before, after);
  insert into public._ev_test_results values (77, $n$each student-list call writes exactly 1 log row$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_get_student('00000000-0000-4000-8000-000000000002')$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := ok and exists (select 1 from public.admin_activity_logs where action='view_student_detail' and record_id='00000000-0000-4000-8000-000000000002'); detail := 'detail log present=' || passed;
  insert into public._ev_test_results values (78, $n$opening a student writes a log row with their id$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_activity_logs(action) values ('fake')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (79, $n$owner cannot insert fake log rows$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_activity_logs set action='x'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (80, $n$owner cannot edit log rows$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$delete from admin_activity_logs$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (81, $n$owner cannot delete log rows$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select admin_log_event('view_student_list')::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (82, $n$admin_log_event refuses made-up actions$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select admin_log_event('dashboard_login')::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (83, $n$student cannot call admin_log_event$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select admin_log_event('dashboard_login')::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (84, $n$PASSWORD-ONLY owner cannot call admin_log_event$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select admin_log_event('dashboard_login')::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (85, $n$editor records a dashboard sign-in$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select actor_id::text from admin_activity_logs where action='dashboard_login' order by id desc limit 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$00000000-0000-4000-8000-000000000004$v$ is null or coalesce(got,'') = $v$00000000-0000-4000-8000-000000000004$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (86, $n$that log row names the real caller (editor)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_activity_logs where actor_id <> '00000000-0000-4000-8000-000000000005'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (87, $n$support reads only own log rows$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_activity_logs$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (88, $n$student cannot read logs$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from subjects$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (89, $n$anon sees no draft subjects$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from subjects$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (90, $n$viewer sees no draft subjects (statistics only)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from subjects$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$5$v$ is null or coalesce(got,'') = $v$5$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (91, $n$editor sees draft subjects$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from subjects$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (92, $n$support does not see drafts$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$update subjects set name_en='X' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (93, $n$viewer cannot edit content (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into chapters(subject_id,title_en) values ((select id from subjects where slug='science'),'Ch')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (94, $n$support cannot add chapter$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into chapters(subject_id,title_en) values ((select id from subjects limit 1),'Ch')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (95, $n$student cannot add chapter$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$update subjects set status='published' where slug='science'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (96, $n$editor publishes science$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from subjects$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$1$v$ is null or coalesce(got,'') = $v$1$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (97, $n$anon sees published subject$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into chapters(subject_id,chapter_number,title_en,title_kn,status) values ((select id from subjects where slug='science'),1,'Chemical Reactions','ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು','published')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (98, $n$editor adds published Kannada/English chapter$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select title_kn from chapters$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು$v$ is null or coalesce(got,'') = $v$ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (99, $n$Kannada stored correctly$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into study_materials(subject_id,material_type,title_en,is_premium,file_bucket,file_path) values ((select id from subjects where slug='science'),'pdf_notes','P',true,'content-free','a.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (100, $n$premium file in free bucket refused$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into study_materials(subject_id,material_type,title_en,body_en,is_premium,status,file_bucket,file_path) values ((select id from subjects where slug='science'),'pdf_notes','Premium notes','SECRET',true,'published','content-premium','sci/p.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (101, $n$editor adds premium material$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into study_materials(subject_id,chapter_id,material_type,title_en,status,file_bucket,file_path) values ((select id from subjects where slug='science'),(select id from chapters limit 1),'pdf_notes','Free notes','draft','content-free','sci/f.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (102, $n$editor adds DRAFT free material$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from study_materials$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (103, $n$viewer sees no premium or draft materials$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from study_materials$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (104, $n$support sees no premium or draft materials$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from study_materials where is_premium$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (105, $n$free student cannot read premium row$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from study_materials$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (106, $n$draft row hidden from students$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select title_en from premium_catalog() where kind='material'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$Premium notes$v$ is null or coalesce(got,'') = $v$Premium notes$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (107, $n$locked title shown via premium_catalog$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into study_materials(subject_id,chapter_id,material_type,title_en) values ((select id from subjects where slug='kannada'),(select id from chapters limit 1),'other','x')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (108, $n$chapter must belong to chosen subject$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into video_lessons(subject_id,title_en,video_url,youtube_id) values ((select id from subjects where slug='science'),'v','https://youtu.be/x','bad')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (109, $n$bad YouTube id refused$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$delete from subjects where slug='science'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (110, $n$subject with chapters cannot be deleted$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into storage.objects(bucket_id,name) values ('content-free','sci/f.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (111, $n$editor uploads free file (draft)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into storage.objects(bucket_id,name) values ('content-premium','sci/p.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (112, $n$editor uploads premium file$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into storage.objects(bucket_id,name) values ('content-free','sci/unused.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (113, $n$editor uploads an unattached free file$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from storage.objects where bucket_id='content-free'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (114, $n$DRAFT free file: anon cannot read$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from storage.objects where bucket_id='content-free'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (115, $n$DRAFT free file: student cannot read$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$update study_materials set status='published' where title_en='Free notes'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (116, $n$editor publishes free material$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select string_agg(name,',') from storage.objects where bucket_id='content-free'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$sci/f.pdf$v$ is null or coalesce(got,'') = $v$sci/f.pdf$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (117, $n$PUBLISHED free file readable by anon (and only that file)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$update chapters set status='draft'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (118, $n$editor unpublishes the CHAPTER$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from storage.objects where bucket_id='content-free'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (119, $n$chapter unpublished: file hidden again$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from study_materials where not is_premium$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (120, $n$chapter unpublished: its material hidden$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$update chapters set status='published'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (121, $n$editor republishes chapter$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$update study_materials set status='draft' where title_en='Free notes'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (122, $n$editor unpublishes the material$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from storage.objects where bucket_id='content-free'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (123, $n$material unpublished: file hidden$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from storage.objects where bucket_id='content-premium'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (124, $n$premium bucket: student blocked$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from storage.objects where bucket_id='content-premium'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (125, $n$premium bucket: anon blocked$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into storage.objects(bucket_id,name) values ('content-free','x.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (126, $n$student cannot upload$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into storage.objects(bucket_id,name) values ('content-free','x.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (127, $n$support cannot upload$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from storage.objects where bucket_id='content-premium'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (128, $n$viewer cannot read premium files$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into storage.objects(bucket_id,name) values ('content-free','y.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (129, $n$PASSWORD-ONLY editor cannot upload$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from storage.objects where bucket_id='content-premium'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$1$v$ is null or coalesce(got,'') = $v$1$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (130, $n$editor previews premium file$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into user_subscriptions(user_id,source,status,expires_at) values ('00000000-0000-4000-8000-000000000001','manual_admin','active',now()+interval '30 days')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (131, $n$student cannot grant self premium$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into user_subscriptions(user_id,source,status,expires_at,provider_ref) values ('00000000-0000-4000-8000-000000000001','razorpay','active',now()+interval '30 days','pay_fake')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (132, $n$owner cannot fake a Razorpay payment$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into user_subscriptions(user_id,source,status) values ('00000000-0000-4000-8000-000000000001','manual_admin','active')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (133, $n$manual grant needs expiry$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into user_subscriptions(user_id,source,status,expires_at) values ('00000000-0000-4000-8000-000000000001','manual_admin','active',now()+interval '30 days')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (134, $n$support cannot grant premium$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into user_subscriptions(user_id,source,status,expires_at,note) values ('00000000-0000-4000-8000-000000000001','manual_admin','active',now()+interval '30 days','test')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (135, $n$owner grants manual premium$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_subscriptions$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (136, $n$support cannot read subscriptions$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_subscriptions$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (137, $n$viewer cannot read subscriptions$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select body_en from study_materials where is_premium$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$SECRET$v$ is null or coalesce(got,'') = $v$SECRET$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (138, $n$premium student reads premium row$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from storage.objects where bucket_id='content-premium'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (139, $n$premium student: still no direct premium file access$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from study_materials where is_premium$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (140, $n$other student still blocked from premium$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_subscriptions$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (141, $n$student B cannot read A's subscription$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from user_subscriptions where user_id='00000000-0000-4000-8000-000000000001'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (142, $n$ID trick: B reads A's subscription by A's id (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into user_subscriptions(user_id,source,status,expires_at) values ('00000000-0000-4000-8000-000000000002','manual_admin','active',now()+interval '1 year')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (143, $n$ID trick: B copies A's premium to self (refused)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$update user_subscriptions set user_id='00000000-0000-4000-8000-000000000002' where user_id='00000000-0000-4000-8000-000000000001' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (144, $n$ID trick: B moves A's subscription to self (refused: column locked)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select provider_payload::text from user_subscriptions$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (145, $n$student cannot see raw payment data$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$update study_materials set is_premium=false where is_premium returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (146, $n$premium student cannot flip a premium row to free (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$update study_materials set is_premium=false returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (147, $n$free student cannot flip a premium row to free (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into study_materials(subject_id,material_type,title_en,status,file_bucket,file_path) values ((select id from subjects where slug='science'),'pdf_notes','trick','published','content-premium','sci/p.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (148, $n$a free row cannot point to the premium bucket$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into study_materials(subject_id,material_type,title_en,status,file_bucket,file_path) values ((select id from subjects where slug='science'),'pdf_notes','same name','published','content-free','sci/p.pdf')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (149, $n$(setup) free published row with the SAME file name in the free bucket$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from storage.objects where bucket_id='content-premium'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (150, $n$same-name free row does not open the premium file$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$select count(*) from storage.objects where bucket_id='content-premium' and name='sci/p.pdf'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (151, $n$guessed exact premium path: visitor gets nothing$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from storage.objects where bucket_id='content-premium' and name='sci/p.pdf'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (152, $n$guessed exact premium path: free student gets nothing$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select body_en from premium_catalog()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (153, $n$premium_catalog exposes no text or file path$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$update user_subscriptions set expires_at=now()+interval '9 years' returning 1$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$$v$ is null or coalesce(got,'') = $v$$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (154, $n$student cannot extend premium (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into student_doubts(question,status) values ('What is a redox reaction?','resolved')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (155, $n$student asks a doubt$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select status::text from student_doubts$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$pending$v$ is null or coalesce(got,'') = $v$pending$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (156, $n$doubt forced to pending$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into student_doubts(student_id,question) values ('00000000-0000-4000-8000-000000000002','Fake question here') returning (student_id='00000000-0000-4000-8000-000000000001')::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$true$v$ is null or coalesce(got,'') = $v$true$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (157, $n$doubt sent 'as B' is saved as A's own$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from student_doubts$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (158, $n$student B cannot see A's doubts$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into student_doubts(question) values ('B private question here')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (159, $n$(setup) student B asks own doubt$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from student_doubts where id=(select id from student_doubts where question like 'B private%')$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (160, $n$ID trick: A reads B's doubt by its id (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_get_doubt((select id from student_doubts where question like 'What%'))$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (161, $n$ID trick: A opens B's doubt via admin_get_doubt (refused)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_doubts()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (162, $n$ID trick: A lists doubts via admin_list_doubts (refused)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select admin_answer_doubt((select id from student_doubts limit 1),'self answer')::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (163, $n$ID trick: A answers own doubt via admin function (refused)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"role": "anon"}$c$, true); execute 'set local role anon';
    execute $q$insert into student_doubts(question) values ('Hello there')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (164, $n$anon cannot ask$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$update student_doubts set status='resolved'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (165, $n$student cannot change own doubt$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from student_doubts$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (166, $n$owner: no direct read of doubts table$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from student_doubts$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (167, $n$support: no direct read of doubts table$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from student_doubts$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (168, $n$editor: no direct read of doubts table$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from student_doubts$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (169, $n$viewer: no direct read of doubts table$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_doubts()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (170, $n$editor cannot list doubts$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_doubts()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (171, $n$viewer cannot list doubts$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_doubts()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (172, $n$PASSWORD-ONLY support cannot list doubts$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select student_name||','||coalesce(student_class,'') from admin_list_doubts() where question like 'What%'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$studentA,Class 10$v$ is null or coalesce(got,'') = $v$studentA,Class 10$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (173, $n$support sees student name + class only$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select email from admin_list_doubts()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (174, $n$doubt list has no email column$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select (admin_answer_doubt((select id from admin_list_doubts() where question like 'What%'), 'Oxidation and reduction together.') is not null)::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$true$v$ is null or coalesce(got,'') = $v$true$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (175, $n$support answers via function$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select status::text from student_doubts where question like 'What%'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$answered$v$ is null or coalesce(got,'') = $v$answered$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (176, $n$doubt auto-marked answered$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select answer from doubt_answers$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$Oxidation and reduction together.$v$ is null or coalesce(got,'') = $v$Oxidation and reduction together.$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (177, $n$student sees the answer$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from doubt_answers$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (178, $n$student B cannot see the answer$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from doubt_answers where doubt_id in (select id from student_doubts)$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (179, $n$ID trick: B reads answers by A's doubt id (0 rows)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000002", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000002"}$c$, true); execute 'set local role authenticated';
    execute $q$select question from student_doubts$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$B private question here$v$ is null or coalesce(got,'') = $v$B private question here$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (180, $n$B still sees only own doubt$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into doubt_answers(doubt_id,answer) values ((select id from admin_list_doubts() limit 1),'x')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (181, $n$support cannot write answers directly$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$select admin_answer_doubt('00000000-0000-4000-8000-000000000000','x')::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (182, $n$editor cannot answer$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select admin_set_doubt_status((select id from admin_list_doubts() where question like 'What%'),'resolved')::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (183, $n$support resolves$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select (resolved_at is not null)::text from student_doubts where question like 'What%'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$true$v$ is null or coalesce(got,'') = $v$true$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (184, $n$resolved time stamped$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select admin_set_answer_visible((select (a->>'id')::uuid from admin_get_doubt((select id from admin_list_doubts() where question like 'What%')) g, jsonb_array_elements(g.answers) a limit 1), false)::text$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (185, $n$support hides answer$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000001", "role": "authenticated", "aal": "aal1", "session_id": "20000000-0000-4000-8000-000000000001"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from doubt_answers$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$0$v$ is null or coalesce(got,'') = $v$0$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (186, $n$hidden answer not shown to student$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select (count(*)>=4)::text from admin_activity_logs where actor_id='00000000-0000-4000-8000-000000000005'$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and ($v$true$v$ is null or coalesce(got,'') = $v$true$v$); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (187, $n$support's doubt work was logged$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_roles set is_active=false where user_id='00000000-0000-4000-8000-000000000004'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (188, $n$owner deactivates editor$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000004", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000004"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into chapters(subject_id,title_en) values ((select id from subjects where slug='science'),'Ch2')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (189, $n$deactivated editor cannot edit$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', '', true);
    execute $q$delete from auth.mfa_factors where user_id='00000000-0000-4000-8000-000000000005'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (190, $n$(setup) remove support's authenticator$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000005", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000005"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_list_doubts()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (191, $n$support without authenticator loses access at once$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', '', true);
    execute $q$delete from auth.sessions where user_id='00000000-0000-4000-8000-000000000006'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (192, $n$(setup) revoke viewer's sessions (sign-out everywhere)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000006", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000006"}$c$, true); execute 'set local role authenticated';
    execute $q$select count(*) from admin_overview_stats()$q$ into got;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (193, $n$viewer with revoked session loses access at once$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_roles(user_id,role) values ('00000000-0000-4000-8000-000000000007','owner')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (194, $n$owner makes owner2 a second owner$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000007", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000007"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_roles set role='viewer' where user_id='00000000-0000-4000-8000-000000000003'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = true) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (195, $n$owner2 demotes the first owner (another owner remains)$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000007", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000007"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_roles set role='viewer' where user_id='00000000-0000-4000-8000-000000000007'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (196, $n$owner2, now the only owner, cannot demote self$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000007", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000007"}$c$, true); execute 'set local role authenticated';
    execute $q$update admin_roles set is_active=false where user_id='00000000-0000-4000-8000-000000000007'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (197, $n$owner2 cannot deactivate self$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000007", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000007"}$c$, true); execute 'set local role authenticated';
    execute $q$delete from admin_roles where user_id='00000000-0000-4000-8000-000000000007'$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (198, $n$owner2 cannot delete own row$n$, passed, left(detail, 300));
end $t$;
do $t$
declare got text; ok boolean := true; err text; passed boolean; detail text; before bigint; after bigint;
begin
  select count(*) into before from public.admin_activity_logs where action = 'view_student_list';
  begin
    perform set_config('request.jwt.claims', $c${"sub": "00000000-0000-4000-8000-000000000003", "role": "authenticated", "aal": "aal2", "session_id": "10000000-0000-4000-8000-000000000003"}$c$, true); execute 'set local role authenticated';
    execute $q$insert into admin_roles(user_id,role) values ('00000000-0000-4000-8000-000000000002','viewer')$q$;
    execute 'reset role';
  exception when others then
    ok := false; err := sqlerrm;
  end;
  execute 'reset role';
  perform set_config('request.jwt.claims', '', true);
  select count(*) into after from public.admin_activity_logs where action = 'view_student_list';
  passed := (ok = false) and (null is null or coalesce(got,'') = null); detail := format('ok=%s got=%s err=%s', ok, got, err);
  insert into public._ev_test_results values (199, $n$demoted first owner has no owner powers$n$, passed, left(detail, 300));
end $t$;
