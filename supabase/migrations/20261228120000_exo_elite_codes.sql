-- EXO question codes become Elite only (28 Dec 2026). APPLIED to production on 28 Dec 2026.
-- A code opens only for a signed-in student with an active Elite subscription, so a shared code is useless to others.
-- Elite = an active row in user_subscriptions whose plan is 'elite' or starts with 'elite_' (for example elite_yearly).
-- Students cannot write that table: only the owner or the payment server can.
-- Codes themselves are never written in this repository. Rollback: supabase/manual/rollback_exo_elite_codes.sql

create or replace function private.has_elite(p_user uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.user_subscriptions s
    where s.user_id = p_user and s.status = 'active' and s.plan ~ '^elite($|_)'
      and s.starts_at <= now() and (s.expires_at is null or s.expires_at > now()));
$$;
revoke all on function private.has_elite(uuid) from public, anon, authenticated;

create or replace function public.exo_open_code(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := (select auth.uid());
  c text := upper(regexp_replace(coalesce(p_code, ''), '\s', '', 'g'));
  t text;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  -- Checked before the code, so nobody else can find out whether a code is real.
  if not private.has_elite(me) then raise exception 'elite_only' using errcode = 'P0001'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(me::text, 0)); -- parallel guesses count one by one
  delete from public.exo_code_tries where user_id = me and at < now() - interval '1 day';
  if (select count(*) from public.exo_code_tries where user_id = me and at > now() - interval '1 hour') >= 10 then
    raise exception 'too_many_tries' using errcode = 'P0001';
  end if;
  select title into t from public.exo_codes where code = c and active and (ends_at is null or ends_at > now());
  if t is null then
    insert into public.exo_code_tries (user_id) values (me);
    return null;
  end if;
  return jsonb_build_object('title', t, 'questions', coalesce(
    (select jsonb_agg(jsonb_build_object('q', question, 'a', answer, 'm', marks) order by position, id)
     from public.exo_code_questions where code = c), '[]'::jsonb));
end;
$$;
revoke all on function public.exo_open_code(text) from public, anon;
grant execute on function public.exo_open_code(text) to authenticated;

-- The student's own codes, for their own profile. Returns null unless they are Elite now.
create or replace function public.my_elite_codes()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare me uuid := (select auth.uid());
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
  if not private.has_elite(me) then return null; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('code', code, 'title', title) order by title)
    from public.exo_codes where active and (ends_at is null or ends_at > now())), '[]'::jsonb);
end;
$$;
revoke all on function public.my_elite_codes() from public, anon;
grant execute on function public.my_elite_codes() to authenticated;
