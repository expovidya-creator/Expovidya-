-- ExpoVidya: real chat between friends + block, report and delete message (9 Dec 2026)
-- Adds 4 new tables and small functions the website calls. Changes 2 friend functions so blocked
-- students can't find or re-add each other. Nothing existing is removed.
-- Rollback: supabase/manual/rollback_chat_block_report_delete.sql

-- 1. Tables -------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  from_id uuid not null references auth.users(id) on delete cascade,
  to_id uuid not null references auth.users(id) on delete cascade,
  body text not null default '' check (char_length(body) <= 1000),
  note jsonb,                       -- shared notes card {title, href}
  created_at timestamptz not null default now(),
  deleted_at timestamptz,           -- set when the sender deletes it for everyone
  constraint messages_not_self check (from_id <> to_id)
);
create index if not exists messages_pair on public.messages
  (least(from_id, to_id), greatest(from_id, to_id), created_at desc);
create index if not exists messages_to on public.messages (to_id, created_at desc);

-- "Delete for me" on a message someone else sent
create table if not exists public.message_hides (
  user_id uuid not null references auth.users(id) on delete cascade,
  message_id uuid not null references public.messages(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, message_id)
);

create table if not exists public.blocks (
  blocker_id uuid not null references auth.users(id) on delete cascade,
  blocked_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  constraint blocks_not_self check (blocker_id <> blocked_id)
);
create index if not exists blocks_blocked on public.blocks (blocked_id);

create table if not exists public.user_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reported_id uuid not null references auth.users(id) on delete cascade,
  message_id uuid references public.messages(id) on delete set null,
  message_text text,                -- copy of the reported message, kept even if it is deleted later
  reason text not null check (reason in ('bullying','inappropriate','spam','fake','other')),
  details text check (char_length(details) <= 500),
  status text not null default 'open' check (status in ('open','reviewed','actioned','dismissed')),
  created_at timestamptz not null default now()
);
create index if not exists user_reports_open on public.user_reports (status, created_at desc);

-- Row-level security on. Students read nothing directly: every read and change goes through the functions below.
-- Reports are read by the team in the Supabase dashboard (later: the admin dashboard).
alter table public.messages enable row level security;
alter table public.message_hides enable row level security;
alter table public.blocks enable row level security;
alter table public.user_reports enable row level security;

-- 2. Helpers ----------------------------------------------------------------------------
create or replace function public.ev_uid_of(p_username text)
returns uuid language sql stable security definer set search_path = '' as $$
  select id from public.profiles where username = lower(btrim(coalesce(p_username, '')));
$$;

create or replace function public.ev_blocked_between(a uuid, b uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.blocks
    where (blocker_id = a and blocked_id = b) or (blocker_id = b and blocked_id = a));
$$;

create or replace function public.ev_are_friends(a uuid, b uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.friend_requests
    where status = 'accepted' and least(from_id, to_id) = least(a, b) and greatest(from_id, to_id) = greatest(a, b));
$$;

-- 3. Chat --------------------------------------------------------------------------------
-- Send a message to a friend. Returns: sent, not_friends, blocked, empty, limit.
create or replace function public.send_message(p_username text, p_body text, p_note jsonb default null)
returns text language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  them uuid := public.ev_uid_of(p_username);
  b text := btrim(coalesce(p_body, ''));
  n jsonb := null;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if them is null or not public.ev_are_friends(me, them) then return 'not_friends'; end if;
  if public.ev_blocked_between(me, them) then return 'blocked'; end if;
  if p_note is not null and jsonb_typeof(p_note) = 'object' then
    n := jsonb_build_object('title', left(coalesce(p_note->>'title', ''), 200), 'href', left(coalesce(p_note->>'href', ''), 100));
  end if;
  if b = '' and n is null then return 'empty'; end if;
  if (select count(*) from public.messages where from_id = me and created_at > now() - interval '1 minute') >= 30 then
    return 'limit';
  end if;
  insert into public.messages (from_id, to_id, body, note) values (me, them, left(b, 1000), n);
  return 'sent';
end; $$;

-- Messages with one friend (newest 200), oldest first.
create or replace function public.chat_messages(p_username text)
returns table (id uuid, mine boolean, body text, note jsonb, created_at timestamptz, deleted boolean)
language sql stable security definer set search_path = '' as $$
  select * from (
    select m.id, m.from_id = (select auth.uid()), case when m.deleted_at is null then m.body else '' end,
           case when m.deleted_at is null then m.note end, m.created_at, m.deleted_at is not null
    from public.messages m
    where (select auth.uid()) is not null
      and least(m.from_id, m.to_id) = least((select auth.uid()), public.ev_uid_of(p_username))
      and greatest(m.from_id, m.to_id) = greatest((select auth.uid()), public.ev_uid_of(p_username))
      and not exists (select 1 from public.message_hides h where h.user_id = (select auth.uid()) and h.message_id = m.id)
    order by m.created_at desc limit 200
  ) x order by x.created_at;
$$;

-- Latest message with each friend, for the Messages list.
create or replace function public.my_chats()
returns table (username text, name text, mine boolean, body text, has_note boolean, deleted boolean, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select distinct on (p.id) p.username, p.name, m.from_id = (select auth.uid()),
         case when m.deleted_at is null then left(m.body, 120) else '' end, m.note is not null and m.deleted_at is null,
         m.deleted_at is not null, m.created_at
  from public.messages m
  join public.profiles p on p.id = case when m.from_id = (select auth.uid()) then m.to_id else m.from_id end
  where (select auth.uid()) in (m.from_id, m.to_id)
    and not exists (select 1 from public.message_hides h where h.user_id = (select auth.uid()) and h.message_id = m.id)
    and not public.ev_blocked_between(m.from_id, m.to_id)
  order by p.id, m.created_at desc;
$$;

-- Delete a message. My own message: deleted for everyone. Someone else's: hidden for me only.
-- Returns: deleted_all, deleted_me, not_found.
create or replace function public.delete_message(p_id uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); m public.messages%rowtype;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  select * into m from public.messages where id = p_id and me in (from_id, to_id);
  if not found then return 'not_found'; end if;
  if m.from_id = me then
    update public.messages set deleted_at = coalesce(deleted_at, now()), body = '', note = null where id = p_id;
    return 'deleted_all';
  end if;
  insert into public.message_hides (user_id, message_id) values (me, p_id) on conflict do nothing;
  return 'deleted_me';
end; $$;

-- 4. Block ----------------------------------------------------------------------------------
-- Block a student: they can't message, find or add you. Also ends the friendship. Returns: blocked, not_found, self.
create or replace function public.block_user(p_username text)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); them uuid := public.ev_uid_of(p_username);
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if them is null then return 'not_found'; end if;
  if them = me then return 'self'; end if;
  insert into public.blocks (blocker_id, blocked_id) values (me, them) on conflict do nothing;
  delete from public.friend_requests
   where least(from_id, to_id) = least(me, them) and greatest(from_id, to_id) = greatest(me, them);
  return 'blocked';
end; $$;

-- Unblock. You are not friends again: send a new request if you want. Returns: unblocked, not_found.
create or replace function public.unblock_user(p_username text)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid());
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  delete from public.blocks where blocker_id = me and blocked_id = public.ev_uid_of(p_username);
  return case when found then 'unblocked' else 'not_found' end;
end; $$;

create or replace function public.my_blocks()
returns table (username text, name text, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select p.username, p.name, b.created_at from public.blocks b join public.profiles p on p.id = b.blocked_id
  where b.blocker_id = (select auth.uid()) order by b.created_at desc limit 500;
$$;

-- 5. Report -------------------------------------------------------------------------------------
-- Report a student (optionally one message). Returns: reported, not_found, self, limit.
create or replace function public.report_user(p_username text, p_reason text, p_details text default null, p_message_id uuid default null)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); them uuid := public.ev_uid_of(p_username); mt text; mid uuid;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if them is null then return 'not_found'; end if;
  if them = me then return 'self'; end if;
  if (select count(*) from public.user_reports where reporter_id = me and created_at > now() - interval '1 day') >= 20 then
    return 'limit';
  end if;
  if p_message_id is not null then
    select id, coalesce(nullif(body, ''), note->>'title') into mid, mt from public.messages
     where id = p_message_id and from_id = them and to_id = me;
  end if;
  insert into public.user_reports (reporter_id, reported_id, message_id, message_text, reason, details)
  values (me, them, mid, mt,
          case when p_reason in ('bullying','inappropriate','spam','fake','other') then p_reason else 'other' end,
          nullif(left(btrim(coalesce(p_details, '')), 500), ''));
  return 'reported';
end; $$;

-- 6. Friend functions now respect blocks ---------------------------------------------------------
-- Someone who blocked me can't be found by me; someone I blocked shows as 'blocked'.
create or replace function public.find_student(p_username text)
returns table (username text, name text, link text)
language sql stable security definer set search_path = '' as $$
  select p.username, p.name,
    case
      when p.id = (select auth.uid()) then 'self'
      when exists (select 1 from public.blocks b where b.blocker_id = (select auth.uid()) and b.blocked_id = p.id) then 'blocked'
      when fr.status = 'accepted' then 'friends'
      when fr.status = 'pending' and fr.from_id = (select auth.uid()) then 'sent'
      when fr.status = 'pending' then 'received'
      else 'none'
    end
  from public.profiles p
  left join public.friend_requests fr
    on least(fr.from_id, fr.to_id) = least(p.id, (select auth.uid()))
   and greatest(fr.from_id, fr.to_id) = greatest(p.id, (select auth.uid()))
  where (select auth.uid()) is not null
    and p.username = lower(btrim(coalesce(p_username, '')))
    and not exists (select 1 from public.blocks b where b.blocker_id = p.id and b.blocked_id = (select auth.uid()))
  limit 1;
$$;

-- Same as before, plus: 'blocked' if I blocked them, 'not_found' if they blocked me.
create or replace function public.send_friend_request(p_username text)
returns text language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  them uuid;
  fr public.friend_requests%rowtype;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  select id into them from public.profiles where username = lower(btrim(coalesce(p_username, '')));
  if them is null then return 'not_found'; end if;
  if them = me then return 'self'; end if;
  if exists (select 1 from public.blocks where blocker_id = them and blocked_id = me) then return 'not_found'; end if;
  if exists (select 1 from public.blocks where blocker_id = me and blocked_id = them) then return 'blocked'; end if;
  select * into fr from public.friend_requests
   where least(from_id, to_id) = least(me, them) and greatest(from_id, to_id) = greatest(me, them);
  if found then
    if fr.status = 'pending' and fr.to_id = me then
      update public.friend_requests set status = 'accepted', responded_at = now() where id = fr.id;
      return 'accepted';
    end if;
    return 'exists';
  end if;
  if (select count(*) from public.friend_requests
       where from_id = me and created_at > now() - interval '1 day') >= 30 then
    return 'limit';
  end if;
  insert into public.friend_requests (from_id, to_id) values (me, them);
  return 'sent';
end; $$;

-- 7. Only signed-in students may call these -------------------------------------------------------
revoke execute on function public.ev_uid_of(text) from public, anon, authenticated;
revoke execute on function public.ev_blocked_between(uuid, uuid) from public, anon, authenticated;
revoke execute on function public.ev_are_friends(uuid, uuid) from public, anon, authenticated;
revoke execute on function public.send_message(text, text, jsonb) from public, anon;
revoke execute on function public.chat_messages(text) from public, anon;
revoke execute on function public.my_chats() from public, anon;
revoke execute on function public.delete_message(uuid) from public, anon;
revoke execute on function public.block_user(text) from public, anon;
revoke execute on function public.unblock_user(text) from public, anon;
revoke execute on function public.my_blocks() from public, anon;
revoke execute on function public.report_user(text, text, text, uuid) from public, anon;
grant execute on function public.send_message(text, text, jsonb) to authenticated;
grant execute on function public.chat_messages(text) to authenticated;
grant execute on function public.my_chats() to authenticated;
grant execute on function public.delete_message(uuid) to authenticated;
grant execute on function public.block_user(text) to authenticated;
grant execute on function public.unblock_user(text) to authenticated;
grant execute on function public.my_blocks() to authenticated;
grant execute on function public.report_user(text, text, text, uuid) to authenticated;
