-- ExpoVidya: unique usernames + friend requests (8 Dec 2026)
-- Adds one column to profiles, one new table, and small functions the website calls.
-- Nothing existing is removed or changed. Rollback: supabase/manual/rollback_usernames_and_friends.sql

-- 1. Unique usernames ---------------------------------------------------------
alter table public.profiles add column if not exists username text;
alter table public.profiles add constraint profiles_username_format
  check (username is null or username ~ '^[a-z0-9_]{3,20}$');
create unique index if not exists profiles_username_key on public.profiles (username);

-- Claim or change my username. Errors: invalid_username, username_taken.
create or replace function public.claim_username(p_username text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  u text := lower(btrim(coalesce(p_username, '')));
  me uuid := (select auth.uid());
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if u !~ '^[a-z0-9_]{3,20}$' then raise exception 'invalid_username' using errcode = '22023'; end if;
  if exists (select 1 from public.profiles where username = u and id <> me) then
    raise exception 'username_taken' using errcode = '23505';
  end if;
  begin
    insert into public.profiles (id, username) values (me, u)
      on conflict (id) do update set username = excluded.username, updated_at = now();
  exception when unique_violation then
    raise exception 'username_taken' using errcode = '23505';
  end;
  return u;
end;
$$;

-- Is this username free? (true also when it is already mine)
create or replace function public.username_available(p_username text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select (select auth.uid()) is not null
     and lower(btrim(coalesce(p_username, ''))) ~ '^[a-z0-9_]{3,20}$'
     and not exists (
       select 1 from public.profiles
       where username = lower(btrim(p_username)) and id <> (select auth.uid())
     );
$$;

-- 2. Friend requests ------------------------------------------------------------
create table if not exists public.friend_requests (
  id uuid primary key default gen_random_uuid(),
  from_id uuid not null references auth.users(id) on delete cascade,
  to_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  constraint friend_requests_not_self check (from_id <> to_id)
);
create unique index if not exists friend_requests_pair
  on public.friend_requests (least(from_id, to_id), greatest(from_id, to_id));
create index if not exists friend_requests_to on public.friend_requests (to_id);
create index if not exists friend_requests_from on public.friend_requests (from_id);

alter table public.friend_requests enable row level security;
-- Students can only see requests they are part of. All changes go through the functions below.
create policy "own friend requests read" on public.friend_requests
  for select to authenticated using ((select auth.uid()) in (from_id, to_id));

-- Find one student by exact username. Returns name, username and how we are linked.
create or replace function public.find_student(p_username text)
returns table (username text, name text, link text)
language sql
stable
security definer
set search_path = ''
as $$
  select p.username, p.name,
    case
      when p.id = (select auth.uid()) then 'self'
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
  limit 1;
$$;

-- Send a request. Returns: sent, accepted (they had asked me already), exists, not_found, self, limit.
create or replace function public.send_friend_request(p_username text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := (select auth.uid());
  them uuid;
  fr public.friend_requests%rowtype;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  select id into them from public.profiles where username = lower(btrim(coalesce(p_username, '')));
  if them is null then return 'not_found'; end if;
  if them = me then return 'self'; end if;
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
end;
$$;

-- Accept or decline a request sent to me. Declined requests are deleted.
create or replace function public.respond_friend_request(p_id uuid, p_accept boolean)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare me uuid := (select auth.uid());
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if p_accept then
    update public.friend_requests set status = 'accepted', responded_at = now()
     where id = p_id and to_id = me and status = 'pending';
    if found then return 'accepted'; end if;
  else
    delete from public.friend_requests where id = p_id and to_id = me and status = 'pending';
    if found then return 'declined'; end if;
  end if;
  return 'not_found';
end;
$$;

-- Remove a friend, or cancel a request I sent.
create or replace function public.remove_friend(p_username text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare me uuid := (select auth.uid()); them uuid;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  select id into them from public.profiles where username = lower(btrim(coalesce(p_username, '')));
  if them is null then return 'not_found'; end if;
  delete from public.friend_requests
   where least(from_id, to_id) = least(me, them) and greatest(from_id, to_id) = greatest(me, them);
  return case when found then 'removed' else 'not_found' end;
end;
$$;

-- My friends and my pending requests (both directions), with names and usernames.
create or replace function public.my_friends()
returns table (request_id uuid, username text, name text, link text, created_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select fr.id, p.username, p.name,
         case when fr.status = 'accepted' then 'friends'
              when fr.from_id = (select auth.uid()) then 'sent'
              else 'received' end,
         fr.created_at
  from public.friend_requests fr
  join public.profiles p
    on p.id = case when fr.from_id = (select auth.uid()) then fr.to_id else fr.from_id end
  where (select auth.uid()) in (fr.from_id, fr.to_id)
  order by fr.created_at desc
  limit 500;
$$;

-- Only signed-in students may call these.
revoke execute on function public.claim_username(text) from public, anon;
revoke execute on function public.username_available(text) from public, anon;
revoke execute on function public.find_student(text) from public, anon;
revoke execute on function public.send_friend_request(text) from public, anon;
revoke execute on function public.respond_friend_request(uuid, boolean) from public, anon;
revoke execute on function public.remove_friend(text) from public, anon;
revoke execute on function public.my_friends() from public, anon;
grant execute on function public.claim_username(text) to authenticated;
grant execute on function public.username_available(text) to authenticated;
grant execute on function public.find_student(text) to authenticated;
grant execute on function public.send_friend_request(text) to authenticated;
grant execute on function public.respond_friend_request(uuid, boolean) to authenticated;
grant execute on function public.remove_friend(text) to authenticated;
grant execute on function public.my_friends() to authenticated;
