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
  v_email text := 'REPLACE_WITH_ADMIN_EMAIL@example.com';   -- <-- change this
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
