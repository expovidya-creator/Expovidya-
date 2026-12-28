-- Removes the Elite check: any signed-in student with a code can open it again.
drop function if exists public.my_elite_codes();
create or replace function public.exo_open_code(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := (select auth.uid());
  c text := upper(btrim(coalesce(p_code, '')));
  t text;
begin
  if me is null then raise exception 'not_signed_in' using errcode = '42501'; end if;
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
drop function if exists private.has_elite(uuid);
