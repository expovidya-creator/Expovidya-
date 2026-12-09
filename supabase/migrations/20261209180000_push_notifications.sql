-- ExpoVidya: phone notifications (Web Push) for friend messages and friend requests (9 Dec 2026)
-- Adds 1 table, 2 triggers and small functions. Nothing existing is changed.
-- Secrets are NOT in this file. They live in Supabase Vault (set once by hand, see the end of this file):
--   ev_push_hook  - shared secret between the database trigger and the push-notify Edge Function
--   ev_vapid_pub / ev_vapid_priv - the Web Push (VAPID) key pair; the public key is also in index.html
-- Edge Function: supabase/functions/push-notify (verify_jwt off, checks the hook secret itself).
-- Rollback: supabase/manual/rollback_push_notifications.sql

create extension if not exists pg_net with schema extensions;

-- 1. One row per phone/browser that turned notifications on --------------------------------
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique check (endpoint like 'https://%' and char_length(endpoint) <= 1000),
  p256dh text not null check (char_length(p256dh) <= 200),
  auth text not null check (char_length(auth) <= 100),
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_user on public.push_subscriptions (user_id);
alter table public.push_subscriptions enable row level security;
-- No policies: students reach it only through the two functions below.

-- Save this device for me (moves it to me if another account used this phone before). Keeps my 10 newest.
create or replace function public.save_push_sub(p_endpoint text, p_p256dh text, p_auth text)
returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid());
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if coalesce(p_endpoint, '') not like 'https://%' or char_length(p_endpoint) > 1000
     or coalesce(p_p256dh, '') = '' or coalesce(p_auth, '') = '' then return 'invalid'; end if;
  insert into public.push_subscriptions (user_id, endpoint, p256dh, auth)
  values (me, p_endpoint, left(p_p256dh, 200), left(p_auth, 100))
  on conflict (endpoint) do update set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, created_at = now();
  delete from public.push_subscriptions where user_id = me and id not in
    (select id from public.push_subscriptions where user_id = me order by created_at desc limit 10);
  return 'saved';
end; $$;

create or replace function public.delete_push_sub(p_endpoint text)
returns text language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  delete from public.push_subscriptions where endpoint = p_endpoint and user_id = (select auth.uid());
  return 'deleted';
end; $$;

-- 2. Keys for the Edge Function (service role only) ------------------------------------------------
create or replace function public.ev_push_config()
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'hook', (select decrypted_secret from vault.decrypted_secrets where name = 'ev_push_hook'),
    'pub',  (select decrypted_secret from vault.decrypted_secrets where name = 'ev_vapid_pub'),
    'priv', (select decrypted_secret from vault.decrypted_secrets where name = 'ev_vapid_priv'));
$$;

-- 3. Trigger: new message, new friend request, request accepted -> ask push-notify to send it -------------
create or replace function public.ev_push_event()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  to_user uuid; from_user uuid; who_name text; who_un text;
  t text; b text; u text; g text; hook text;
begin
  if tg_table_name = 'messages' then
    to_user := new.to_id; from_user := new.from_id;
  elsif tg_op = 'INSERT' and new.status = 'pending' then
    to_user := new.to_id; from_user := new.from_id;
  elsif tg_op = 'UPDATE' and new.status = 'accepted' and old.status = 'pending' then
    to_user := new.from_id; from_user := new.to_id;
  else
    return new;
  end if;
  if not exists (select 1 from public.push_subscriptions where user_id = to_user) then return new; end if;
  select coalesce(nullif(btrim(name), ''), username), username into who_name, who_un from public.profiles where id = from_user;
  who_name := coalesce(who_name, 'A friend');
  if tg_table_name = 'messages' then
    t := who_name;
    b := case when coalesce(new.body, '') = '' and new.note is not null then 'Shared notes: ' || coalesce(new.note->>'title', '')
              else left(new.body, 140) end;
    u := '#chat-' || coalesce(who_un, ''); g := 'chat-' || coalesce(who_un, '');
  elsif tg_op = 'INSERT' then
    t := 'New friend request'; b := who_name || ' (@' || coalesce(who_un, '') || ') wants to be your friend.';
    u := '#notifications'; g := 'req-' || coalesce(who_un, '');
  else
    t := 'Friend request accepted'; b := who_name || ' is now your friend. Say hi!';
    u := '#chat-' || coalesce(who_un, ''); g := 'acc-' || coalesce(who_un, '');
  end if;
  select decrypted_secret into hook from vault.decrypted_secrets where name = 'ev_push_hook';
  if hook is null then return new; end if;
  perform net.http_post(
    url := 'https://bplcotcjkgxgyzbozukb.supabase.co/functions/v1/push-notify',
    body := jsonb_build_object('to', to_user, 'title', t, 'body', b, 'url', u, 'tag', g),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-ev-hook', hook),
    timeout_milliseconds := 5000);
  return new;
exception when others then
  return new; -- a notification problem must never stop a message or request
end; $$;

drop trigger if exists ev_push_message on public.messages;
create trigger ev_push_message after insert on public.messages
  for each row execute function public.ev_push_event();
drop trigger if exists ev_push_friend on public.friend_requests;
create trigger ev_push_friend after insert or update of status on public.friend_requests
  for each row execute function public.ev_push_event();

-- 4. Who may call what ---------------------------------------------------------------------------
revoke execute on function public.save_push_sub(text, text, text) from public, anon;
revoke execute on function public.delete_push_sub(text) from public, anon;
grant execute on function public.save_push_sub(text, text, text) to authenticated;
grant execute on function public.delete_push_sub(text) to authenticated;
revoke execute on function public.ev_push_config() from public, anon, authenticated;
grant execute on function public.ev_push_config() to service_role;
revoke execute on function public.ev_push_event() from public, anon, authenticated;

-- 5. One-time secrets (run by hand in the SQL editor, never commit the values):
-- select vault.create_secret('<random>', 'ev_push_hook');
-- select vault.create_secret('<VAPID public key>', 'ev_vapid_pub');
-- select vault.create_secret('<VAPID private key>', 'ev_vapid_priv');
