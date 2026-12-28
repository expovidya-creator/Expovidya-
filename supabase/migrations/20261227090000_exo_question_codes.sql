-- EXO question codes (27 Dec 2026). APPLIED to production on 28 Dec 2026 with the owner's approval.
-- Three private tables the website cannot read, and one function that opens a set only for the right code.
-- Nothing existing is changed. Rollback: supabase/manual/rollback_exo_question_codes.sql

create table if not exists public.exo_codes (
  code text primary key check (code ~ '^[A-Z0-9]+(-[A-Z0-9]+)*$' and length(code) between 4 and 24),
  title text not null check (length(title) between 1 and 120),
  active boolean not null default true,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.exo_code_questions (
  id bigint generated always as identity primary key,
  code text not null references public.exo_codes(code) on update cascade on delete cascade,
  position int not null default 1,
  marks int check (marks between 1 and 10),
  question text not null check (length(question) between 1 and 1000),
  answer text check (length(answer) <= 4000)
);
create index if not exists exo_code_questions_code_idx on public.exo_code_questions (code, position, id);
-- Wrong tries only, to stop guessing. Rows older than one day are removed as the function runs.
create table if not exists public.exo_code_tries (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  at timestamptz not null default now()
);
create index if not exists exo_code_tries_user_idx on public.exo_code_tries (user_id, at);

alter table public.exo_codes enable row level security;
alter table public.exo_code_questions enable row level security;
alter table public.exo_code_tries enable row level security;
revoke all on public.exo_codes, public.exo_code_questions, public.exo_code_tries from anon, authenticated;

-- Returns {title, questions:[{q,a,m}]}, or null for an unknown, switched-off or ended code.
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
