-- =====================================================================
-- ExpoVidya Admin Dashboard — Migration 3 of 4: doubts + subscriptions
-- Version 20261206120200
-- ---------------------------------------------------------------------
-- student_doubts / doubt_answers
--   Students: ask a doubt, read their own doubts and the answers.
--   Admins have NO direct table access. Support and Owner work through
--   the logged functions below (list, open, answer, change status). They
--   see only what is needed to answer: the question, subject/chapter,
--   and the student's display name and class. Never email or progress.
--
-- user_subscriptions
--   Students: read their own. Owner: read all, add a labelled manual
--   grant, cancel. Paid records only from the future payment server.
-- =====================================================================

do $$ begin create type public.doubt_status as enum ('pending', 'answered', 'resolved');
exception when duplicate_object then null; end $$;
do $$ begin create type public.subscription_status as enum ('pending', 'active', 'expired', 'cancelled', 'refunded');
exception when duplicate_object then null; end $$;
do $$ begin create type public.subscription_source as enum ('razorpay', 'google_play', 'manual_admin');
exception when duplicate_object then null; end $$;

-- =====================================================================
-- student_doubts
-- =====================================================================
create table if not exists public.student_doubts (
  id           uuid primary key default gen_random_uuid(),
  student_id   uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject_id   uuid references public.subjects (id) on delete set null,
  chapter_id   uuid references public.chapters (id) on delete set null,
  question     text not null check (char_length(btrim(question)) between 5 and 2000),
  language     public.content_language not null default 'en',
  status       public.doubt_status not null default 'pending',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  resolved_at  timestamptz
);
create index if not exists student_doubts_student_idx on public.student_doubts (student_id, created_at desc);
create index if not exists student_doubts_queue_idx   on public.student_doubts (status, created_at);
create index if not exists student_doubts_subject_idx on public.student_doubts (subject_id, chapter_id);
alter table public.student_doubts enable row level security;
revoke all on public.student_doubts from anon;
revoke update, delete, truncate on public.student_doubts from authenticated;

create table if not exists public.doubt_answers (
  id          uuid primary key default gen_random_uuid(),
  doubt_id    uuid not null references public.student_doubts (id) on delete cascade,
  admin_id    uuid default auth.uid() references auth.users (id) on delete set null,
  answer      text not null check (char_length(btrim(answer)) between 1 and 5000),
  is_visible  boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists doubt_answers_doubt_idx on public.doubt_answers (doubt_id, created_at);
alter table public.doubt_answers enable row level security;
revoke all on public.doubt_answers from anon;
revoke insert, update, delete, truncate on public.doubt_answers from authenticated;

-- Students' new doubts: always their own, always 'pending', max 20/day.
create or replace function private.doubt_before_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is not null then
    new.student_id := (select auth.uid());
  end if;
  new.status := 'pending';
  new.resolved_at := null;
  if (select count(*) from public.student_doubts
      where student_id = new.student_id and created_at > now() - interval '1 day') >= 20 then
    raise exception 'ExpoVidya: daily doubt limit reached, please try again tomorrow';
  end if;
  return new;
end $$;
drop trigger if exists student_doubts_before_insert on public.student_doubts;
create trigger student_doubts_before_insert before insert on public.student_doubts
  for each row execute function private.doubt_before_insert();

-- On update (only possible through admin functions): question and owner
-- never change; resolved_at follows status.
create or replace function private.doubt_status_stamp()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.question   := old.question;
  new.student_id := old.student_id;
  if new.status = 'resolved' and old.status is distinct from 'resolved' then
    new.resolved_at := now();
  elsif new.status <> 'resolved' then
    new.resolved_at := null;
  end if;
  return new;
end $$;
drop trigger if exists student_doubts_status_stamp on public.student_doubts;
create trigger student_doubts_status_stamp before update on public.student_doubts
  for each row execute function private.doubt_status_stamp();
drop trigger if exists student_doubts_touch on public.student_doubts;
create trigger student_doubts_touch before update on public.student_doubts
  for each row execute function private.touch_updated_at();
drop trigger if exists student_doubts_audit on public.student_doubts;
create trigger student_doubts_audit after update or delete on public.student_doubts
  for each row execute function private.log_admin_change('id');

drop trigger if exists doubt_answers_touch on public.doubt_answers;
create trigger doubt_answers_touch before update on public.doubt_answers
  for each row execute function private.touch_updated_at();
drop trigger if exists doubt_answers_audit on public.doubt_answers;
create trigger doubt_answers_audit after insert or update or delete on public.doubt_answers
  for each row execute function private.log_admin_change('id');

-- RLS: students only. (Earlier draft's admin policies are removed.)
drop policy if exists "students read own doubts"            on public.student_doubts;
drop policy if exists "students ask doubts"                 on public.student_doubts;
drop policy if exists "admins read doubts"                  on public.student_doubts;
drop policy if exists "support updates doubts"              on public.student_doubts;
drop policy if exists "students read answers to own doubts" on public.doubt_answers;
drop policy if exists "admins read answers"                 on public.doubt_answers;
drop policy if exists "support writes answers"              on public.doubt_answers;
drop policy if exists "support edits answers"               on public.doubt_answers;

create policy "students read own doubts" on public.student_doubts for select to authenticated
  using ((select auth.uid()) = student_id);
create policy "students ask doubts" on public.student_doubts for insert to authenticated
  with check ((select auth.uid()) = student_id);
create policy "students read answers to own doubts" on public.doubt_answers for select to authenticated
  using (is_visible and exists (select 1 from public.student_doubts d
                                where d.id = doubt_id and d.student_id = (select auth.uid())));

-- =====================================================================
-- Doubt functions for Support / Owner (each call is logged first)
-- =====================================================================
create or replace function public.admin_list_doubts(
  p_status  public.doubt_status default null,
  p_subject uuid default null,
  p_chapter uuid default null,
  p_limit   int  default 50,
  p_offset  int  default 0)
returns table (id uuid, subject_id uuid, chapter_id uuid, question text, language public.content_language,
               status public.doubt_status, created_at timestamptz, resolved_at timestamptz,
               student_name text, student_class text, answer_count bigint, total_count bigint)
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare v_role public.admin_role := private.require_admin(array['support']::public.admin_role[]);
begin
  perform private.write_audit(v_role, 'view_doubt_list', 'student_doubts', null,
    format('status=%s subject=%s chapter=%s offset=%s', p_status, p_subject, p_chapter, p_offset));
  return query
  select d.id, d.subject_id, d.chapter_id, d.question, d.language, d.status, d.created_at, d.resolved_at,
         p.name, p.class,
         (select count(*) from public.doubt_answers a where a.doubt_id = d.id),
         count(*) over ()
  from public.student_doubts d
  left join public.profiles p on p.id = d.student_id
  where (p_status is null or d.status = p_status)
    and (p_subject is null or d.subject_id = p_subject)
    and (p_chapter is null or d.chapter_id = p_chapter)
  order by (d.status = 'pending') desc, d.created_at
  limit least(greatest(coalesce(p_limit, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0);
end $$;

create or replace function public.admin_get_doubt(p_doubt_id uuid)
returns table (id uuid, subject_id uuid, chapter_id uuid, question text, language public.content_language,
               status public.doubt_status, created_at timestamptz, resolved_at timestamptz,
               student_name text, student_class text, answers jsonb)
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare v_role public.admin_role := private.require_admin(array['support']::public.admin_role[]);
begin
  perform private.write_audit(v_role, 'view_doubt', 'student_doubts', p_doubt_id::text, null);
  return query
  select d.id, d.subject_id, d.chapter_id, d.question, d.language, d.status, d.created_at, d.resolved_at,
         p.name, p.class,
         coalesce((select jsonb_agg(jsonb_build_object('id', a.id, 'answer', a.answer, 'is_visible', a.is_visible,
                                                       'admin_id', a.admin_id, 'created_at', a.created_at)
                                    order by a.created_at)
                   from public.doubt_answers a where a.doubt_id = d.id), '[]'::jsonb)
  from public.student_doubts d
  left join public.profiles p on p.id = d.student_id
  where d.id = p_doubt_id;
end $$;

create or replace function public.admin_answer_doubt(p_doubt_id uuid, p_answer text)
returns uuid
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_role public.admin_role := private.require_admin(array['support']::public.admin_role[]);
  v_id uuid;
begin
  if p_answer is null or char_length(btrim(p_answer)) not between 1 and 5000 then
    raise exception 'ExpoVidya: answer must be 1 to 5000 characters';
  end if;
  if not exists (select 1 from public.student_doubts where id = p_doubt_id) then
    raise exception 'ExpoVidya: doubt not found';
  end if;
  insert into public.doubt_answers (doubt_id, admin_id, answer)
  values (p_doubt_id, (select auth.uid()), btrim(p_answer))
  returning id into v_id;                                   -- logged by trigger
  update public.student_doubts set status = 'answered'
   where id = p_doubt_id and status = 'pending';            -- logged by trigger
  return v_id;
end $$;

create or replace function public.admin_set_doubt_status(p_doubt_id uuid, p_status public.doubt_status)
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare v_role public.admin_role := private.require_admin(array['support']::public.admin_role[]);
begin
  update public.student_doubts set status = p_status where id = p_doubt_id;   -- logged by trigger
  if not found then raise exception 'ExpoVidya: doubt not found'; end if;
end $$;

create or replace function public.admin_set_answer_visible(p_answer_id uuid, p_visible boolean)
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare v_role public.admin_role := private.require_admin(array['support']::public.admin_role[]);
begin
  update public.doubt_answers set is_visible = p_visible where id = p_answer_id;  -- logged by trigger
  if not found then raise exception 'ExpoVidya: answer not found'; end if;
end $$;

-- =====================================================================
-- user_subscriptions
-- =====================================================================
create table if not exists public.user_subscriptions (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users (id) on delete cascade,
  plan             text not null default 'premium' check (plan ~ '^[a-z0-9_-]{2,40}$'),
  status           public.subscription_status not null default 'pending',
  source           public.subscription_source not null,
  starts_at        timestamptz not null default now(),
  expires_at       timestamptz,
  provider_ref     text check (provider_ref is null or char_length(provider_ref) <= 200),
  provider_payload jsonb,
  granted_by       uuid references auth.users (id) on delete set null,
  note             text check (note is null or char_length(note) <= 300),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint user_subscriptions_dates check (expires_at is null or expires_at > starts_at),
  constraint user_subscriptions_provider_ref unique (source, provider_ref)
);
create index if not exists user_subscriptions_user_idx   on public.user_subscriptions (user_id, status, expires_at);
create index if not exists user_subscriptions_expiry_idx on public.user_subscriptions (status, expires_at);
alter table public.user_subscriptions enable row level security;
revoke all on public.user_subscriptions from anon;

create or replace function private.subscription_before_write()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Server (service role) and the SQL editor are not limited here.
  if coalesce((select auth.jwt()) ->> 'role', '') = 'service_role' or (select auth.uid()) is null then
    return new;
  end if;
  if tg_op = 'INSERT' then
    if new.source <> 'manual_admin' then
      raise exception 'ExpoVidya: only verified payment functions can record paid subscriptions';
    end if;
    if new.expires_at is null then
      raise exception 'ExpoVidya: a manual Premium grant needs an expiry date';
    end if;
    new.granted_by := (select auth.uid());
    new.provider_payload := null;
    new.provider_ref := null;
  else
    if old.source <> 'manual_admin' then
      if new.source is distinct from old.source or new.provider_ref is distinct from old.provider_ref
         or new.provider_payload is distinct from old.provider_payload or new.starts_at is distinct from old.starts_at
         or new.expires_at is distinct from old.expires_at or new.user_id is distinct from old.user_id
         or new.status not in ('cancelled', 'refunded', old.status) then
        raise exception 'ExpoVidya: paid subscriptions can only be changed by the payment server';
      end if;
    elsif new.source <> 'manual_admin' then
      raise exception 'ExpoVidya: cannot turn a manual grant into a paid subscription';
    end if;
    new.granted_by := old.granted_by;
  end if;
  return new;
end $$;
drop trigger if exists user_subscriptions_before_write on public.user_subscriptions;
create trigger user_subscriptions_before_write before insert or update on public.user_subscriptions
  for each row execute function private.subscription_before_write();
drop trigger if exists user_subscriptions_touch on public.user_subscriptions;
create trigger user_subscriptions_touch before update on public.user_subscriptions
  for each row execute function private.touch_updated_at();
drop trigger if exists user_subscriptions_audit on public.user_subscriptions;
create trigger user_subscriptions_audit after insert or update or delete on public.user_subscriptions
  for each row execute function private.log_admin_change('id');

drop policy if exists "students read own subscription" on public.user_subscriptions;
drop policy if exists "admins read subscriptions"      on public.user_subscriptions;
drop policy if exists "owner reads subscriptions"      on public.user_subscriptions;
drop policy if exists "owner grants premium"           on public.user_subscriptions;
drop policy if exists "owner edits subscriptions"      on public.user_subscriptions;

create policy "students read own subscription" on public.user_subscriptions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "owner reads subscriptions" on public.user_subscriptions for select to authenticated
  using ((select private.has_admin_role(array['owner']::public.admin_role[])));
create policy "owner grants premium" on public.user_subscriptions for insert to authenticated
  with check ((select private.has_admin_role(array['owner']::public.admin_role[])));
create policy "owner edits subscriptions" on public.user_subscriptions for update to authenticated
  using ((select private.has_admin_role(array['owner']::public.admin_role[])))
  with check ((select private.has_admin_role(array['owner']::public.admin_role[])));

-- Column-level access: nobody reads raw payment payloads through the API.
revoke select, insert, update, delete, truncate on public.user_subscriptions from authenticated;
grant select (id, user_id, plan, status, source, starts_at, expires_at, provider_ref,
              granted_by, note, created_at, updated_at) on public.user_subscriptions to authenticated;
grant insert (user_id, plan, status, source, starts_at, expires_at, note) on public.user_subscriptions to authenticated;
grant update (status, expires_at, note) on public.user_subscriptions to authenticated;

-- Function permissions
do $$
declare f text;
begin
  foreach f in array array[
    'public.admin_list_doubts(public.doubt_status, uuid, uuid, int, int)',
    'public.admin_get_doubt(uuid)',
    'public.admin_answer_doubt(uuid, text)',
    'public.admin_set_doubt_status(uuid, public.doubt_status)',
    'public.admin_set_answer_visible(uuid, boolean)'] loop
    execute format('revoke all on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;
revoke all on function private.doubt_before_insert(), private.doubt_status_stamp(),
                       private.subscription_before_write() from public, anon, authenticated;
