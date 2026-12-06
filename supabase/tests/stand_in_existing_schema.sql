-- Stand-in for the LIVE project's existing schema, used ONLY on disposable test projects.
-- Since Phase 1 (6 Dec 2026) this is an exact copy of the live migration
-- supabase/migrations/20261202054846_init_profiles_and_user_data.sql (read from the live
-- project's migration history, read-only).

-- Student profiles (one row per account)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  class text default 'Class 10',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- App data per student, stored as key -> JSON (progress, tests, goals, saves...)
create table public.user_data (
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null check (char_length(key) between 1 and 60),
  value jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

alter table public.profiles enable row level security;
alter table public.user_data enable row level security;

create policy "own profile read" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "own profile update" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "own data read" on public.user_data for select to authenticated using ((select auth.uid()) = user_id);
create policy "own data insert" on public.user_data for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own data update" on public.user_data for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own data delete" on public.user_data for delete to authenticated using ((select auth.uid()) = user_id);

-- Create a profile automatically when someone signs up
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, name, class)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)), coalesce(new.raw_user_meta_data->>'class','Class 10'));
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
