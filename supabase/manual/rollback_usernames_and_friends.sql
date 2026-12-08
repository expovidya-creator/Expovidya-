-- Undo 20261208120000_usernames_and_friends.sql (deletes all friend requests and usernames).
drop function if exists public.my_friends();
drop function if exists public.remove_friend(text);
drop function if exists public.respond_friend_request(uuid, boolean);
drop function if exists public.send_friend_request(text);
drop function if exists public.find_student(text);
drop function if exists public.username_available(text);
drop function if exists public.claim_username(text);
drop table if exists public.friend_requests;
drop index if exists public.profiles_username_key;
alter table public.profiles drop constraint if exists profiles_username_format;
alter table public.profiles drop column if exists username;
