-- Removes EXO question codes. This deletes every code and question in it.
drop function if exists public.exo_open_code(text);
drop table if exists public.exo_code_tries;
drop table if exists public.exo_code_questions;
drop table if exists public.exo_codes;
