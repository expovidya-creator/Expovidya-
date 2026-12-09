-- Undo 20261209180000_push_notifications.sql (the push-notify Edge Function can be deleted in the dashboard)
drop trigger if exists ev_push_message on public.messages;
drop trigger if exists ev_push_friend on public.friend_requests;
drop function if exists public.ev_push_event();
drop function if exists public.ev_push_config();
drop function if exists public.save_push_sub(text, text, text);
drop function if exists public.delete_push_sub(text);
drop table if exists public.push_subscriptions;
delete from vault.secrets where name in ('ev_push_hook', 'ev_vapid_pub', 'ev_vapid_priv');
