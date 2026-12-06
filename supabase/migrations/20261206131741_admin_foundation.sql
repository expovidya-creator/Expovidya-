-- =====================================================================
-- ExpoVidya Admin Dashboard — Migration 1 of 4: admin foundation
-- Version 20261206120000 = written 6 Dec 2026, 12:00 UTC (see review §7)
-- ---------------------------------------------------------------------
-- Creates:
--   * schema `private`        : security helpers the website/app cannot call
--   * table admin_roles        : the ONLY list of admins (owner/editor/support/viewer)
--   * table admin_activity_logs: append-only audit log, written only by the database
--   * helper functions that every admin rule uses, which require:
--       1. an active row in admin_roles, AND
--       2. a Supabase session that passed MFA (aal2), checked BOTH in the
--          signed login token AND in Supabase's own session table, AND
--       3. a verified authenticator (TOTP) factor still on the account.
--
-- Does NOT touch: profiles, user_data, their 6 rules, the sign-up trigger,
-- or any student account. No admin is created here.
-- =====================================================================

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated, service_role;

do $$ begin
  create type public.admin_role as enum ('owner', 'editor', 'support', 'viewer');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------
-- admin_roles
-- ---------------------------------------------------------------------
create table if not exists public.admin_roles (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  role        public.admin_role not null,
  is_active   boolean not null default true,
  note        text check (note is null or char_length(note) <= 200),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  created_by  uuid references auth.users (id) on delete set null
);
alter table public.admin_roles enable row level security;
revoke all on public.admin_roles from anon;

-- ---------------------------------------------------------------------
-- admin_activity_logs  (append-only)
-- ---------------------------------------------------------------------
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
create index if not exists admin_activity_logs_created_idx on public.admin_activity_logs (created_at desc);
create index if not exists admin_activity_logs_actor_idx   on public.admin_activity_logs (actor_id, created_at desc);
alter table public.admin_activity_logs enable row level security;
-- Nobody may write to the log through the API. Only SECURITY DEFINER
-- functions and triggers (owned by the database owner) can insert.
revoke all on public.admin_activity_logs from anon;
revoke insert, update, delete, truncate on public.admin_activity_logs from authenticated;

-- ---------------------------------------------------------------------
-- MFA check (AAL2)
-- ---------------------------------------------------------------------
-- Supabase puts "aal":"aal1" in the login token after a password-only
-- sign-in and "aal":"aal2" after the 6-digit authenticator code is
-- verified. The token is signed by Supabase and cannot be edited by the
-- browser. As a second check we look up the session in Supabase's own
-- table (auth.sessions): signing out, or a session being revoked, ends
-- admin access immediately even if an old token is still unexpired.
-- Third, the account must still have a verified authenticator factor:
-- removing the authenticator ends admin access immediately.
create or replace function private.session_is_mfa_verified()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select auth.jwt()) ->> 'aal', '') = 'aal2'
     and exists (
       select 1 from auth.sessions s
       where s.id::text = (select auth.jwt()) ->> 'session_id'
         and s.user_id = (select auth.uid())
         and s.aal::text = 'aal2'
         and (s.not_after is null or s.not_after > now()))
     and exists (
       select 1 from auth.mfa_factors f
       where f.user_id = (select auth.uid())
         and f.status::text = 'verified')
$$;

-- Caller's admin role, or NULL when: not an admin, deactivated, or the
-- session is not MFA-verified.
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
    and (select private.session_is_mfa_verified())
$$;

-- True when the caller has one of the given roles. Owner passes all.
create or replace function private.has_admin_role(roles public.admin_role[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select r = 'owner' or r = any (roles)
                   from (select private.current_admin_role() as r) x
                   where r is not null), false)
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

-- Used by functions that hand out student data: raises an error unless
-- the caller holds one of the roles with MFA. Also refuses to run in a
-- read-only transaction, so a call can never return data without the
-- matching audit row being written.
create or replace function private.require_admin(roles public.admin_role[])
returns public.admin_role
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_role public.admin_role := private.current_admin_role();
begin
  if v_role is null then
    raise exception 'ExpoVidya: admin access requires an active admin role and two-step verification'
      using errcode = '42501';
  end if;
  if not (v_role = 'owner' or v_role = any (roles)) then
    raise exception 'ExpoVidya: your admin role is not allowed to do this' using errcode = '42501';
  end if;
  return v_role;
end $$;

-- Writes one audit row. Called by the data functions BEFORE they return
-- anything. Not callable from the browser (private schema, no grant).
create or replace function private.write_audit(
  p_role public.admin_role, p_action text, p_table text, p_record text, p_summary text)
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
begin
  insert into public.admin_activity_logs (actor_id, actor_role, action, table_name, record_id, summary)
  values ((select auth.uid()), p_role, p_action, p_table, left(p_record, 100), left(p_summary, 300));
end $$;

revoke all on all functions in schema private from public;
grant execute on function private.session_is_mfa_verified()            to authenticated;
grant execute on function private.current_admin_role()                 to authenticated;
grant execute on function private.has_admin_role(public.admin_role[])  to authenticated;
grant execute on function private.is_admin()                           to authenticated;
-- require_admin / write_audit: no grant to anyone; only used inside
-- other SECURITY DEFINER functions, which run as the database owner.

-- Screen helper: "what is MY admin status?" (own row only).
create or replace function public.my_admin_status()
returns table (role public.admin_role, is_active boolean, mfa_ok boolean)
language sql
stable
security definer
set search_path = ''
as $$
  select ar.role, ar.is_active, (select private.session_is_mfa_verified())
  from public.admin_roles ar
  where ar.user_id = (select auth.uid())
$$;
revoke all on function public.my_admin_status() from public, anon;
grant execute on function public.my_admin_status() to authenticated;

-- ---------------------------------------------------------------------
-- Shared triggers
-- ---------------------------------------------------------------------
create or replace function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- Logs every INSERT / UPDATE / DELETE made by an admin on a watched table.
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
  select ar.role into v_role from public.admin_roles ar where ar.user_id = (select auth.uid());
  if v_role is null then
    return coalesce(new, old);
  end if;
  v_id := case when tg_op = 'DELETE' then to_jsonb(old) ->> tg_argv[0] else to_jsonb(new) ->> tg_argv[0] end;
  insert into public.admin_activity_logs (actor_id, actor_role, action, table_name, record_id, old_data, new_data)
  values ((select auth.uid()), v_role, lower(tg_op), tg_table_name, v_id,
          case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) end,
          case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) end);
  return coalesce(new, old);
end $$;

-- Keeps at least one active Owner at all times. The advisory lock makes
-- concurrent owner changes run one at a time, so two owners demoting each
-- other at the same moment cannot both succeed: the second one waits,
-- then sees the first change and is refused. The same lock is used by
-- bootstrap_owner.sql. Also fires when an Owner's login account is
-- deleted (the cascade delete of their admin_roles row is refused).
create or replace function private.protect_last_owner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(hashtext('expovidya:owner-guard'));
  if (tg_op = 'DELETE' and old.role = 'owner' and old.is_active)
     or (tg_op = 'UPDATE' and old.role = 'owner' and old.is_active
         and (new.role <> 'owner' or not new.is_active)) then
    if not exists (select 1 from public.admin_roles
                   where role = 'owner' and is_active and user_id <> old.user_id) then
      raise exception 'ExpoVidya: cannot remove or demote the last active owner';
    end if;
  end if;
  return coalesce(new, old);
end $$;

drop trigger if exists admin_roles_protect_last_owner on public.admin_roles;
create trigger admin_roles_protect_last_owner before update or delete on public.admin_roles
  for each row execute function private.protect_last_owner();
drop trigger if exists admin_roles_touch on public.admin_roles;
create trigger admin_roles_touch before update on public.admin_roles
  for each row execute function private.touch_updated_at();
drop trigger if exists admin_roles_audit on public.admin_roles;
create trigger admin_roles_audit after insert or update or delete on public.admin_roles
  for each row execute function private.log_admin_change('user_id');

-- ---------------------------------------------------------------------
-- RLS: admin_roles — owner manages; every user can see only their own row
-- ---------------------------------------------------------------------
drop policy if exists "admins read admin list" on public.admin_roles;
drop policy if exists "owner reads admin list" on public.admin_roles;
drop policy if exists "read own admin row"     on public.admin_roles;
drop policy if exists "owner adds admins"      on public.admin_roles;
drop policy if exists "owner edits admins"     on public.admin_roles;
drop policy if exists "owner removes admins"   on public.admin_roles;

create policy "owner reads admin list" on public.admin_roles for select to authenticated
  using ((select private.has_admin_role(array['owner']::public.admin_role[])));
create policy "read own admin row" on public.admin_roles for select to authenticated
  using (user_id = (select auth.uid()) and (select private.session_is_mfa_verified()));
create policy "owner adds admins" on public.admin_roles for insert to authenticated
  with check ((select private.has_admin_role(array['owner']::public.admin_role[])));
create policy "owner edits admins" on public.admin_roles for update to authenticated
  using ((select private.has_admin_role(array['owner']::public.admin_role[])))
  with check ((select private.has_admin_role(array['owner']::public.admin_role[])));
create policy "owner removes admins" on public.admin_roles for delete to authenticated
  using ((select private.has_admin_role(array['owner']::public.admin_role[])));

-- ---------------------------------------------------------------------
-- RLS: admin_activity_logs — owner reads all; other admins read only
-- their own actions (old/new data can contain student IDs).
-- ---------------------------------------------------------------------
drop policy if exists "admins read activity"     on public.admin_activity_logs;
drop policy if exists "owner reads all activity" on public.admin_activity_logs;
drop policy if exists "admins read own activity" on public.admin_activity_logs;

create policy "owner reads all activity" on public.admin_activity_logs for select to authenticated
  using ((select private.has_admin_role(array['owner']::public.admin_role[])));
create policy "admins read own activity" on public.admin_activity_logs for select to authenticated
  using (actor_id = (select auth.uid()) and (select private.is_admin()));

-- NOTE: unlike the previous draft, this migration adds NO rule to the
-- existing tables profiles and user_data. No admin role can read student
-- profiles or progress directly. The Owner reads them only through the
-- logged functions in migration 4.
