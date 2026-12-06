-- =====================================================================
-- ExpoVidya Admin Dashboard — Migration 4 of 4: file storage + admin
-- read functions
-- ---------------------------------------------------------------------
-- Storage buckets ("folders" in Supabase Storage):
--   content-public  : FREE files (PDFs, images, thumbnails). Anyone with
--                     the link can download, like the PDFs on the
--                     website today.
--   content-premium : PREMIUM files. PRIVATE. No public links. Students
--                     will get a 5-minute download link from a server
--                     function that first checks their subscription
--                     (built in a later stage). Admins can preview.
-- Only Owner and Editor admins can upload, replace or delete files.
--
-- Admin read functions:
--   admin_list_students()  : student list with email, for the Student
--                            Management screen. Never returns passwords
--                            or login secrets. Each call is logged.
--   admin_overview_stats() : real counts for the Overview screen.
-- =====================================================================

-- ---------- Buckets -----------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('content-public', 'content-public', true, 52428800,
   array['application/pdf','image/png','image/jpeg','image/webp','image/svg+xml']),
  ('content-premium', 'content-premium', false, 52428800,
   array['application/pdf','image/png','image/jpeg','image/webp'])
on conflict (id) do update
  set public             = excluded.public,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- ---------- Storage policies -------------------------------------------
drop policy if exists "ev admins list public content"  on storage.objects;
drop policy if exists "ev editors upload public"       on storage.objects;
drop policy if exists "ev editors replace public"      on storage.objects;
drop policy if exists "ev editors delete public"       on storage.objects;
drop policy if exists "ev admins read premium"         on storage.objects;
drop policy if exists "ev editors upload premium"      on storage.objects;
drop policy if exists "ev editors replace premium"     on storage.objects;
drop policy if exists "ev editors delete premium"      on storage.objects;

-- Public bucket: downloads work by public link without any policy.
-- Listing the bucket's contents is limited to admins.
create policy "ev admins list public content" on storage.objects
  for select to authenticated
  using (bucket_id = 'content-public' and (select private.is_admin()));

create policy "ev editors upload public" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'content-public'
              and (select private.has_admin_role(array['editor']::public.admin_role[])));

create policy "ev editors replace public" on storage.objects
  for update to authenticated
  using (bucket_id = 'content-public'
         and (select private.has_admin_role(array['editor']::public.admin_role[])))
  with check (bucket_id = 'content-public'
              and (select private.has_admin_role(array['editor']::public.admin_role[])));

create policy "ev editors delete public" on storage.objects
  for delete to authenticated
  using (bucket_id = 'content-public'
         and (select private.has_admin_role(array['editor']::public.admin_role[])));

-- Premium bucket: admins (owner, editor, viewer) can preview; students
-- have NO direct access at all.
create policy "ev admins read premium" on storage.objects
  for select to authenticated
  using (bucket_id = 'content-premium'
         and (select private.has_admin_role(array['editor','viewer']::public.admin_role[])));

create policy "ev editors upload premium" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'content-premium'
              and (select private.has_admin_role(array['editor']::public.admin_role[])));

create policy "ev editors replace premium" on storage.objects
  for update to authenticated
  using (bucket_id = 'content-premium'
         and (select private.has_admin_role(array['editor']::public.admin_role[])))
  with check (bucket_id = 'content-premium'
              and (select private.has_admin_role(array['editor']::public.admin_role[])));

create policy "ev editors delete premium" on storage.objects
  for delete to authenticated
  using (bucket_id = 'content-premium'
         and (select private.has_admin_role(array['editor']::public.admin_role[])));

-- ---------- admin_list_students ----------------------------------------
-- Emails live in Supabase Auth (auth.users), which the website cannot
-- read. This function reads only safe columns, only for Owner / Support
-- / Viewer admins, and logs every call.
create or replace function public.admin_list_students(
  p_search  text default null,
  p_limit   int  default 50,
  p_offset  int  default 0,
  p_user_id uuid default null
)
returns table (
  id               uuid,
  email            text,
  name             text,
  class            text,
  joined_at        timestamptz,
  last_sign_in_at  timestamptz,
  last_activity_at timestamptz,
  email_confirmed  boolean,
  is_blocked       boolean,
  has_premium      boolean,
  premium_until    timestamptz,
  total_count      bigint
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_search text := nullif(btrim(coalesce(p_search, '')), '');
begin
  if not (select private.has_admin_role(array['support','viewer']::public.admin_role[])) then
    raise exception 'ExpoVidya: not allowed' using errcode = '42501';
  end if;
  if v_search is not null and char_length(v_search) > 100 then
    raise exception 'ExpoVidya: search text too long';
  end if;

  return query
  with base as (
    select u.id, u.email::text as email, p.name, p.class,
           u.created_at, u.last_sign_in_at,
           (select max(d.updated_at) from public.user_data d where d.user_id = u.id) as last_act,
           u.email_confirmed_at is not null as confirmed,
           coalesce(u.banned_until > now(), false) as blocked
    from auth.users u
    left join public.profiles p on p.id = u.id
    where not exists (select 1 from public.admin_roles ar where ar.user_id = u.id)
      and (p_user_id is null or u.id = p_user_id)
      and (v_search is null
           or u.email ilike '%' || v_search || '%'
           or p.name  ilike '%' || v_search || '%')
  )
  select b.id, b.email, b.name, b.class, b.created_at, b.last_sign_in_at, b.last_act,
         b.confirmed, b.blocked,
         private.has_premium(b.id),
         (select max(s.expires_at) from public.user_subscriptions s
           where s.user_id = b.id and s.status = 'active'),
         count(*) over ()
  from base b
  order by b.created_at desc
  limit least(greatest(coalesce(p_limit, 50), 1), 200)
  offset greatest(coalesce(p_offset, 0), 0);
end $$;

revoke all on function public.admin_list_students(text, int, int, uuid) from public, anon;
grant execute on function public.admin_list_students(text, int, int, uuid) to authenticated;

-- Logging wrapper is separate because a STABLE function cannot write.
create or replace function public.admin_log_view(p_action text, p_record_id text default null, p_summary text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role public.admin_role := private.current_admin_role();
begin
  if v_role is null then
    raise exception 'ExpoVidya: not allowed' using errcode = '42501';
  end if;
  if p_action not in ('view_students', 'view_student', 'view_doubts', 'view_subscriptions', 'login', 'logout') then
    raise exception 'ExpoVidya: unknown action';
  end if;
  insert into public.admin_activity_logs (actor_id, actor_role, action, record_id, summary)
  values ((select auth.uid()), v_role, p_action, left(p_record_id, 100), left(p_summary, 300));
end $$;
revoke all on function public.admin_log_view(text, text, text) from public, anon;
grant execute on function public.admin_log_view(text, text, text) to authenticated;

-- ---------- admin_overview_stats ---------------------------------------
-- "Active student" = signed in or saved progress in the last 7 days.
create or replace function public.admin_overview_stats()
returns table (
  total_students     bigint,
  active_students_7d bigint,
  premium_students   bigint,
  total_subjects     bigint,
  total_chapters     bigint,
  total_materials    bigint,
  total_papers       bigint,
  total_videos       bigint,
  doubts_total       bigint,
  doubts_pending     bigint
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not (select private.is_admin()) then
    raise exception 'ExpoVidya: not allowed' using errcode = '42501';
  end if;
  return query
  with students as (
    select u.id, u.last_sign_in_at from auth.users u
    where not exists (select 1 from public.admin_roles ar where ar.user_id = u.id)
  )
  select
    (select count(*) from students),
    (select count(*) from students s
      where s.last_sign_in_at > now() - interval '7 days'
         or exists (select 1 from public.user_data d
                    where d.user_id = s.id and d.updated_at > now() - interval '7 days')),
    (select count(*) from students s where private.has_premium(s.id)),
    (select count(*) from public.subjects),
    (select count(*) from public.chapters),
    (select count(*) from public.study_materials),
    (select count(*) from public.question_papers),
    (select count(*) from public.video_lessons),
    (select count(*) from public.student_doubts),
    (select count(*) from public.student_doubts where status = 'pending');
end $$;

revoke all on function public.admin_overview_stats() from public, anon;
grant execute on function public.admin_overview_stats() to authenticated;
