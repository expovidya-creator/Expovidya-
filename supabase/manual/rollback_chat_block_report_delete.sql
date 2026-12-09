-- Undo 20261209120000_chat_block_report_delete.sql (deletes all chat messages, blocks and reports).
drop function if exists public.send_message(text, text, jsonb);
drop function if exists public.chat_messages(text);
drop function if exists public.my_chats();
drop function if exists public.delete_message(uuid);
drop function if exists public.block_user(text);
drop function if exists public.unblock_user(text);
drop function if exists public.my_blocks();
drop function if exists public.report_user(text, text, text, uuid);
drop table if exists public.user_reports;
drop table if exists public.blocks;
drop table if exists public.message_hides;
drop table if exists public.messages;
drop function if exists public.ev_uid_of(text);
drop function if exists public.ev_blocked_between(uuid, uuid);
drop function if exists public.ev_are_friends(uuid, uuid);
-- find_student and send_friend_request: re-run their definitions from
-- supabase/migrations/20261208120000_usernames_and_friends.sql to restore the older versions.
