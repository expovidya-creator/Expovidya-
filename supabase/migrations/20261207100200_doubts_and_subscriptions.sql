-- =====================================================================
-- ExpoVidya Admin Dashboard — Migration 3 of 4: doubts + subscriptions
-- ---------------------------------------------------------------------
-- student_doubts   : a student asks a question.
-- doubt_answers    : an admin (Support or Owner) answers it.
-- user_subscriptions: who has Premium, from when, until when, and how
--                     (Razorpay, Google Play, or a manual grant).
--
-- Payments are NOT switched on. Only the server (a future, verified
-- payment function using the secret key) can record a paid
-- subscription. Through the dashboard an Owner can only add a clearly
-- labelled manual grant ("manual_admin"), and every one is logged.
-- =====================================================================

do $$ begin
  create type public.doubt_status as enum ('pending', 'answered', 'resolved');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.subscription_status as enum ('pending', 'active', 'expired', 'cancelled', 'refunded');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.subscription_source as enum ('razorpay', 'google_play', 'manual_admin');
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

-- =====================================================================
-- doubt_answers  (kept forever as a record; hidden, never deleted)
-- =====================================================================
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

-- ---------- Doubt rules enforced by the database ----------------------
-- Students: new doubts always start as 'pending'; max 20 doubts a day
-- (stops spam); students cannot change a doubt after sending it.
create or replace function private.doubt_before_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_today int;
begin
  if (select private.is_admin()) then
    return new;
  end if;
  new.student_id := (select auth.uid());
  new.status := 'pending';
  new.resolved_at := null;
  select count(*) into v_today
  from public.student_doubts
  where student_id = new.student_id and created_at > now() - interval '1 day';
  if v_today >= 20 then
    raise exception 'ExpoVidya: daily doubt limit reached, please try again tomorrow';
  end if;
  return new;
end $$;

drop trigger if exists student_doubts_before_insert on public.student_doubts;
create trigger student_doubts_before_insert
  before insert on public.student_doubts
  for each row execute function private.doubt_before_insert();

-- When status becomes 'resolved', stamp the time.
create or replace function private.doubt_status_stamp()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'resolved' and old.status is distinct from 'resolved' then
    new.resolved_at := now();
  elsif new.status <> 'resolved' then
    new.resolved_at := null;
  end if;
  -- Admins may only change status; the student's question stays as written.
  new.question   := old.question;
  new.student_id := old.student_id;
  return new;
end $$;

drop trigger if exists student_doubts_status_stamp on public.student_doubts;
create trigger student_doubts_status_stamp
  before update on public.student_doubts
  for each row execute function private.doubt_status_stamp();

drop trigger if exists student_doubts_touch on public.student_doubts;
create trigger student_doubts_touch
  before update on public.student_doubts
  for each row execute function private.touch_updated_at();

drop trigger if exists student_doubts_audit on public.student_doubts;
create trigger student_doubts_audit
  after update or delete on public.student_doubts
  for each row execute function private.log_admin_change('id');

-- Answers: admin_id is always the real signed-in admin; posting the
-- first answer moves the doubt from 'pending' to 'answered'.
create or replace function private.answer_before_write()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    new.admin_id := (select auth.uid());
  else
    new.admin_id := old.admin_id;
    new.doubt_id := old.doubt_id;
  end if;
  return new;
end $$;

drop trigger if exists doubt_answers_before_write on public.doubt_answers;
create trigger doubt_answers_before_write
  before insert or update on public.doubt_answers
  for each row execute function private.answer_before_write();

create or replace function private.answer_after_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.student_doubts
     set status = 'answered'
   where id = new.doubt_id and status = 'pending';
  return new;
end $$;

drop trigger if exists doubt_answers_after_insert on public.doubt_answers;
create trigger doubt_answers_after_insert
  after insert on public.doubt_answers
  for each row execute function private.answer_after_insert();

drop trigger if exists doubt_answers_touch on public.doubt_answers;
create trigger doubt_answers_touch
  before update on public.doubt_answers
  for each row execute function private.touch_updated_at();

drop trigger if exists doubt_answers_audit on public.doubt_answers;
create trigger doubt_answers_audit
  after insert or update or delete on public.doubt_answers
  for each row execute function private.log_admin_change('id');

-- ---------- RLS: student_doubts ---------------------------------------
drop policy if exists "students read own doubts"   on public.student_doubts;
drop policy if exists "students ask doubts"        on public.student_doubts;
drop policy if exists "admins read doubts"         on public.student_doubts;
drop policy if exists "support updates doubts"     on public.student_doubts;

create policy "students read own doubts" on public.student_doubts
  for select to authenticated
  using ((select auth.uid()) = student_id);

create policy "students ask doubts" on public.student_doubts
  for insert to authenticated
  with check ((select auth.uid()) = student_id);

create policy "admins read doubts" on public.student_doubts
  for select to authenticated
  using ((select private.has_admin_role(array['support','viewer']::public.admin_role[])));

create policy "support updates doubts" on public.student_doubts
  for update to authenticated
  using ((select private.has_admin_role(array['support']::public.admin_role[])))
  with check ((select private.has_admin_role(array['support']::public.admin_role[])));
-- No delete policy: doubts are kept as a record (deleting a student
-- account removes their doubts automatically).

-- ---------- RLS: doubt_answers ----------------------------------------
drop policy if exists "students read answers to own doubts" on public.doubt_answers;
drop policy if exists "admins read answers"                 on public.doubt_answers;
drop policy if exists "support writes answers"              on public.doubt_answers;
drop policy if exists "support edits answers"               on public.doubt_answers;

create policy "students read answers to own doubts" on public.doubt_answers
  for select to authenticated
  using (
    is_visible
    and exists (select 1 from public.student_doubts d
                where d.id = doubt_id and d.student_id = (select auth.uid())));

create policy "admins read answers" on public.doubt_answers
  for select to authenticated
  using ((select private.has_admin_role(array['support','viewer']::public.admin_role[])));

create policy "support writes answers" on public.doubt_answers
  for insert to authenticated
  with check ((select private.has_admin_role(array['support']::public.admin_role[])));

create policy "support edits answers" on public.doubt_answers
  for update to authenticated
  using ((select private.has_admin_role(array['support']::public.admin_role[])))
  with check ((select private.has_admin_role(array['support']::public.admin_role[])));
-- No delete policy: to withdraw an answer, set is_visible = false.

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
  provider_ref     text check (provider_ref is null or char_length(provider_ref) <= 200),  -- Razorpay payment id / Play order id
  provider_payload jsonb,       -- raw verified data from the payment provider (server only)
  granted_by       uuid references auth.users (id) on delete set null,
  note             text check (note is null or char_length(note) <= 300),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint user_subscriptions_dates check (expires_at is null or expires_at > starts_at),
  constraint user_subscriptions_provider_ref unique (source, provider_ref)
);
create index if not exists user_subscriptions_user_idx    on public.user_subscriptions (user_id, status, expires_at);
create index if not exists user_subscriptions_expiry_idx  on public.user_subscriptions (status, expires_at);

alter table public.user_subscriptions enable row level security;
revoke all on public.user_subscriptions from anon;

-- Manual grants from the dashboard: must be labelled manual_admin,
-- must have an expiry date, and record who granted them.
create or replace function private.subscription_before_write()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- The server (service role, used by future payment functions) is not
  -- limited by these checks. Everybody else is.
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
  else
    if old.source <> 'manual_admin' then
      -- Paid records: an owner may only cancel/refund-mark them, nothing else.
      if new.source is distinct from old.source
         or new.provider_ref is distinct from old.provider_ref
         or new.provider_payload is distinct from old.provider_payload
         or new.starts_at is distinct from old.starts_at
         or new.expires_at is distinct from old.expires_at
         or new.user_id is distinct from old.user_id
         or new.status not in ('cancelled', 'refunded', old.status) then
        raise exception 'ExpoVidya: paid subscriptions can only be changed by the payment server';
      end if;
    else
      if new.source <> 'manual_admin' then
        raise exception 'ExpoVidya: cannot turn a manual grant into a paid subscription';
      end if;
    end if;
    new.granted_by := old.granted_by;
  end if;
  return new;
end $$;

drop trigger if exists user_subscriptions_before_write on public.user_subscriptions;
create trigger user_subscriptions_before_write
  before insert or update on public.user_subscriptions
  for each row execute function private.subscription_before_write();

drop trigger if exists user_subscriptions_touch on public.user_subscriptions;
create trigger user_subscriptions_touch
  before update on public.user_subscriptions
  for each row execute function private.touch_updated_at();

drop trigger if exists user_subscriptions_audit on public.user_subscriptions;
create trigger user_subscriptions_audit
  after insert or update or delete on public.user_subscriptions
  for each row execute function private.log_admin_change('id');

-- ---------- RLS: user_subscriptions -----------------------------------
drop policy if exists "students read own subscription" on public.user_subscriptions;
drop policy if exists "admins read subscriptions"      on public.user_subscriptions;
drop policy if exists "owner grants premium"           on public.user_subscriptions;
drop policy if exists "owner edits subscriptions"      on public.user_subscriptions;

create policy "students read own subscription" on public.user_subscriptions
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "admins read subscriptions" on public.user_subscriptions
  for select to authenticated
  using ((select private.has_admin_role(array['support','viewer']::public.admin_role[])));

create policy "owner grants premium" on public.user_subscriptions
  for insert to authenticated
  with check ((select private.has_admin_role(array['owner']::public.admin_role[])));

create policy "owner edits subscriptions" on public.user_subscriptions
  for update to authenticated
  using ((select private.has_admin_role(array['owner']::public.admin_role[])))
  with check ((select private.has_admin_role(array['owner']::public.admin_role[])));
-- No delete policy: subscription history is never deleted from the app.

-- Students may not see raw payment provider data, even their own.
revoke select (provider_payload) on public.user_subscriptions from authenticated;
-- (Column-level revoke only works if table-level SELECT is narrowed, so:)
revoke select on public.user_subscriptions from authenticated;
grant select (id, user_id, plan, status, source, starts_at, expires_at, provider_ref,
              granted_by, note, created_at, updated_at)
  on public.user_subscriptions to authenticated;
grant insert (user_id, plan, status, source, starts_at, expires_at, note)
  on public.user_subscriptions to authenticated;
grant update (status, expires_at, note)
  on public.user_subscriptions to authenticated;
revoke delete, truncate on public.user_subscriptions from authenticated;
