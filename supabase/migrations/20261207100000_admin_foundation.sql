-- =====================================================================
-- ExpoVidya Admin Dashboard — Migration 1 of 4: admin foundation
-- ---------------------------------------------------------------------
-- What this does (plain language):
--   * Creates a hidden "private" area for security helper functions
--     (the website and app cannot call these directly).
--   * Creates the admin_roles table: the ONLY list of who is an admin.
--   * Creates the admin_activity_logs table: a permanent record of
--     admin changes, written automatically by the database.
--   * Creates helper functions used by every security rule (RLS).
--
-- What this does NOT do:
--   * It does not change or delete the existing tables `profiles` and
--     `user_data`, their rules, or the sign-up trigger.
--   * It does not make anybody an admin. That is a separate, manual
--     step (supabase/manual/bootstrap_owner.sql).
-- =====================================================================

-- ---------- 1. Private schema for security helpers -------------------
-- Supabase only exposes the `public` schema to the website/app API.
-- Functions in `private` can be used inside security rules but cannot
-- be called from a browser.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated, anon, service_role;

-- ---------- 2. Types ---------------------------------------------------
do $$ begin
  create type public.admin_role as enum ('owner', 'editor', 'support', 'viewer');
exception when duplicate_object then null; end $$;

-- ---------- 3. admin_roles --------------------------------------------
-- One row per admin. A user who is NOT in this table is NOT an admin,
-- no matter what the browser says.
create table if not exists public.admin_roles (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  role        public.admin_role not null,
  is_active   boolean not null default true,
  note        text check (note is null or char_length(note) <= 200),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  created_by  uuid references auth.users (id) on delete set null
);
comment on table public.admin_roles is
  'Who is an ExpoVidya admin and with which role. Only owners can change it. Never writable by students.';

alter table public.admin_roles enable row level security;
-- Anonymous visitors get no access at all.
revoke all on public.admin_roles from anon;

-- ---------- 4. admin_activity_logs ------------------------------------
-- Append-only. Rows are written by database triggers, never by the
-- browser. Nobody (not even an owner, through the app) can edit or
-- delete a log row.
create table if not exists public.admin_activity_logs (
  id          bigint generated always as identity primary key,
  actor_id    uuid references auth.users (id) on delete set null,
  actor_role  public.admin_role,
  action      text not null check (char_length(action) between 1 and 60),
  table_name  text,
  record_id   text,
  summary     text check (summary is null or char_length(summary) <= 300),
  old_data    jsonb,
  new_data    jsonb,
  created_at  timestamptz not null default now()
);
comment on table public.admin_activity_logs is
  'Permanent audit trail of admin actions. Insert only via triggers / security-definer functions.';

create index if not exists admin_activity_logs_created_idx on public.admin_activity_logs (created_at desc);
create index if not exists admin_activity_logs_actor_idx   on public.admin_activity_logs (actor_id, created_at desc);

alter table public.admin_activity_logs enable row level security;
revoke all on public.admin_activity_logs from anon;
revoke insert, update, delete, truncate on public.admin_activity_logs from authenticated;

-- ---------- 5. Helper functions (private) ------------------------------
-- Returns the caller's admin role, or NULL if they are not an active
-- admin, OR if they have not passed two-step verification (MFA) in
-- this session. aal2 = "signed in with password AND authenticator code".
create or replace function private.current_admin_role()
returns public.admin_role
language sql
stable
security definer
set search_path = ''
as $$
  select ar.role
  from public.admin_roles ar
  where ar.user_id = (select auth.uid())
    and ar.is_active
    and coalesce((select auth.jwt()) ->> 'aal', 'aal1') = 'aal2'
$$;

-- True if the caller is an active, MFA-verified admin with one of the
-- given roles. Owners pass every check.
create or replace function private.has_admin_role(roles public.admin_role[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select r = 'owner' or r = any (roles) from (select private.current_admin_role() as r) x where r is not null),
    false)
$$;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.current_admin_role() is not null
$$;

revoke all on function private.current_admin_role()            from public;
revoke all on function private.has_admin_role(public.admin_role[]) from public;
revoke all on function private.is_admin()                        from public;
grant execute on function private.current_admin_role()            to authenticated;
grant execute on function private.has_admin_role(public.admin_role[]) to authenticated;
grant execute on function private.is_admin()                        to authenticated;

-- Public, read-only helper for the dashboard screen: "what is MY role?"
-- Returns only the caller's own role. Also tells the screen whether MFA
-- is still needed, so it can show the "enter your 6-digit code" step.
create or replace function public.my_admin_status()
returns table (role public.admin_role, is_active boolean, mfa_ok boolean)
language sql
stable
security definer
set search_path = ''
as $$
  select ar.role, ar.is_active,
         coalesce((select auth.jwt()) ->> 'aal', 'aal1') = 'aal2'
  from public.admin_roles ar
  where ar.user_id = (select auth.uid())
$$;
revoke all on function public.my_admin_status() from public, anon;
grant execute on function public.my_admin_status() to authenticated;

-- ---------- 6. Shared trigger functions --------------------------------
-- Keeps updated_at correct automatically.
create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- Writes an audit row for every admin change. Changes made by students
-- (for example a student posting a doubt) are not logged here.
create or replace function private.log_admin_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role public.admin_role;
  v_id   text;
begin
  select ar.role into v_role
  from public.admin_roles ar
  where ar.user_id = (select auth.uid());

  if v_role is null then
    return coalesce(new, old);
  end if;

  if tg_op = 'DELETE' then
    v_id := to_jsonb(old) ->> (tg_argv[0]);
  else
    v_id := to_jsonb(new) ->> (tg_argv[0]);
  end if;

  insert into public.admin_activity_logs
    (actor_id, actor_role, action, table_name, record_id, old_data, new_data)
  values (
    (select auth.uid()), v_role, lower(tg_op), tg_table_name, v_id,
    case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) end,
    case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) end
  );
  return coalesce(new, old);
end $$;

-- ---------- 7. Rules on admin_roles itself -----------------------------
-- Stop the last owner from being removed or demoted (prevents lock-out).
create or replace function private.protect_last_owner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_remaining int;
begin
  if (tg_op = 'DELETE' and old.role = 'owner' and old.is_active)
     or (tg_op = 'UPDATE' and old.role = 'owner' and old.is_active
         and (new.role <> 'owner' or not new.is_active)) then
    select count(*) into v_remaining
    from public.admin_roles
    where role = 'owner' and is_active and user_id <> old.user_id;
    if v_remaining = 0 then
      raise exception 'ExpoVidya: cannot remove or demote the last active owner';
    end if;
  end if;
  return coalesce(new, old);
end $$;

drop trigger if exists admin_roles_protect_last_owner on public.admin_roles;
create trigger admin_roles_protect_last_owner
  before update or delete on public.admin_roles
  for each row execute function private.protect_last_owner();

drop trigger if exists admin_roles_touch on public.admin_roles;
create trigger admin_roles_touch
  before update on public.admin_roles
  for each row execute function private.touch_updated_at();

drop trigger if exists admin_roles_audit on public.admin_roles;
create trigger admin_roles_audit
  after insert or update or delete on public.admin_roles
  for each row execute function private.log_admin_change('user_id');

-- RLS policies: admin_roles
drop policy if exists "admins read admin list"   on public.admin_roles;
drop policy if exists "owner adds admins"        on public.admin_roles;
drop policy if exists "owner edits admins"       on public.admin_roles;
drop policy if exists "owner removes admins"     on public.admin_roles;

-- Any verified admin can see the admin list (names come from profiles).
create policy "admins read admin list" on public.admin_roles
  for select to authenticated
  using ((select private.is_admin()));

-- Only owners can add, change or remove admins.
create policy "owner adds admins" on public.admin_roles
  for insert to authenticated
  with check ((select private.has_admin_role(array['owner']::public.admin_role[])));

create policy "owner edits admins" on public.admin_roles
  for update to authenticated
  using ((select private.has_admin_role(array['owner']::public.admin_role[])))
  with check ((select private.has_admin_role(array['owner']::public.admin_role[])));

create policy "owner removes admins" on public.admin_roles
  for delete to authenticated
  using ((select private.has_admin_role(array['owner']::public.admin_role[])));

-- RLS policies: admin_activity_logs (read only, for admins)
drop policy if exists "admins read activity" on public.admin_activity_logs;
create policy "admins read activity" on public.admin_activity_logs
  for select to authenticated
  using ((select private.is_admin()));

-- ---------- 8. Extra READ access for admins on existing tables ---------
-- These ADD a rule; they do not change the students' own rules.
-- Postgres combines rules with OR, so students keep exactly the access
-- they have today, and can still see only their own rows.
drop policy if exists "admins read profiles"  on public.profiles;
create policy "admins read profiles" on public.profiles
  for select to authenticated
  using ((select private.has_admin_role(array['support','viewer']::public.admin_role[])));

drop policy if exists "admins read progress" on public.user_data;
create policy "admins read progress" on public.user_data
  for select to authenticated
  using ((select private.has_admin_role(array['support','viewer']::public.admin_role[])));

-- Note: editors (content only) do not see student data. Owners see all.
-- No admin can edit or delete student progress through the app.
