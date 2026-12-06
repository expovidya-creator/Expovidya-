-- Stand-in for the LIVE project's existing schema (migration
-- init_profiles_and_user_data), rebuilt from the Stage 1 inspection
-- (tables, columns, 6 RLS rules, sign-up trigger). Used ONLY on the
-- disposable test project, so the admin migrations are tested on top of
-- the same structure students use today.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text,
  class text default 'Class 10',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now());
create table if not exists public.user_data (
  user_id uuid references auth.users (id) on delete cascade,
  key text check (char_length(key) >= 1 and char_length(key) <= 60),
  value jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, key));
alter table public.profiles enable row level security;
alter table public.user_data enable row level security;
create policy "own profile read"   on public.profiles  for select using ((select auth.uid()) = id);
create policy "own profile update" on public.profiles  for update using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "own data read"      on public.user_data for select using ((select auth.uid()) = user_id);
create policy "own data insert"    on public.user_data for insert with check ((select auth.uid()) = user_id);
create policy "own data update"    on public.user_data for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own data delete"    on public.user_data for delete using ((select auth.uid()) = user_id);
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name) values (new.id, new.raw_user_meta_data ->> 'name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
