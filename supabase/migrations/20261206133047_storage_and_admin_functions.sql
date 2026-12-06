-- =====================================================================
-- ExpoVidya Admin Dashboard — Migration 4 of 4: file storage + logged
-- student-data functions + overview statistics
-- Version 20261206120300
-- ---------------------------------------------------------------------
-- STORAGE: both buckets are PRIVATE. Nothing is public just because it
-- was uploaded.
--   content-free    : a file can be downloaded by visitors/students ONLY
--                     while a PUBLISHED, FREE row points to it (and its
--                     subject/chapter are published). Unpublish the row
--                     → new downloads are refused immediately.
--   content-premium : no student or visitor access at all from here.
--                     Premium students will get a 5-minute link from a
--                     server function that checks their subscription
--                     (later stage).
--   Owner/Editor: upload, replace, delete, preview in both buckets.
--
-- STUDENT DATA: only the Owner can see emails and learning progress, and
-- only through admin_list_students() / admin_get_student(), which write
-- the audit row BEFORE returning data.
-- =====================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('content-free', 'content-free', false, 52428800,
   array['application/pdf','image/png','image/jpeg','image/webp']),
  ('content-premium', 'content-premium', false, 52428800,
   array['application/pdf','image/png','image/jpeg','image/webp'])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Is this free-bucket file attached to visible (published, free) content?
create or replace function private.is_published_free_file(p_bucket text, p_path text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select p_bucket = 'content-free' and (
    exists (select 1 from public.study_materials m
            where m.file_bucket = p_bucket and m.file_path = p_path
              and m.status = 'published' and not m.is_premium
              and private.parents_published(m.subject_id, m.chapter_id))
    or exists (select 1 from public.question_papers q
               where q.paper_bucket = p_bucket and q.paper_path = p_path
                 and q.status = 'published' and not q.is_premium
                 and private.parents_published(q.subject_id, q.chapter_id))
    or exists (select 1 from public.question_papers q
               where q.solution_bucket = p_bucket and q.solution_path = p_path
                 and q.status = 'published' and not q.is_premium and not q.solution_is_premium
                 and private.parents_published(q.subject_id, q.chapter_id))
    or exists (select 1 from public.video_lessons v
               where v.thumbnail_bucket = p_bucket and v.thumbnail_path = p_path
                 and v.status = 'published' and not v.is_premium
                 and private.parents_published(v.subject_id, v.chapter_id)))
$$;
revoke all on function private.is_published_free_file(text, text) from public;
grant execute on function private.is_published_free_file(text, text) to anon, authenticated;

-- Remove policies from the earlier draft and this one (safe re-run)
do $$
declare p text;
begin
  foreach p in array array[
    'ev admins list public content','ev editors upload public','ev editors replace public','ev editors delete public',
    'ev admins read premium','ev editors upload premium','ev editors replace premium','ev editors delete premium',
    'ev read published free files','ev editors read files','ev editors upload files',
    'ev editors replace files','ev editors delete files'] loop
    execute format('drop policy if exists %I on storage.objects', p);
  end loop;
end $$;

-- Visitors and students: download a free file only while it is published.
create policy "ev read published free files" on storage.objects for select to anon, authenticated
  using (bucket_id = 'content-free' and private.is_published_free_file(bucket_id, name));

-- Owner / Editor (with MFA): full file management in both buckets.
create policy "ev editors read files" on storage.objects for select to authenticated
  using (bucket_id in ('content-free','content-premium')
         and (select private.has_admin_role(array['editor']::public.admin_role[])));
create policy "ev editors upload files" on storage.objects for insert to authenticated
  with check (bucket_id in ('content-free','content-premium')
              and (select private.has_admin_role(array['editor']::public.admin_role[])));
create policy "ev editors replace files" on storage.objects for update to authenticated
  using (bucket_id in ('content-free','content-premium')
         and (select private.has_admin_role(array['editor']::public.admin_role[])))
  with check (bucket_id in ('content-free','content-premium')
              and (select private.has_admin_role(array['editor']::public.admin_role[])));
create policy "ev editors delete files" on storage.objects for delete to authenticated
  using (bucket_id in ('content-free','content-premium')
         and (select private.has_admin_role(array['editor']::public.admin_role[])));

-- =====================================================================
-- Student data — OWNER ONLY, every call logged before data is returned
-- =====================================================================
-- Why this cannot be bypassed from the browser:
--   * No admin role has an RLS rule on profiles or user_data, and the
--     browser has no access at all to auth.users (where emails live).
--     So these functions are the ONLY way an admin can read another
--     student's email or progress.
--   * Each function first writes the audit row, then returns data, in
--     ONE transaction. If the audit insert fails, the function fails and
--     returns nothing.
--   * They are VOLATILE: a read-only request (e.g. an HTTP GET to the
--     API) cannot run them at all, because writing the log is refused.
--   * Nobody can insert, edit or delete audit rows through the API.

create or replace function public.admin_list_students(
  p_search text default null,
  p_limit  int  default 50,
  p_offset int  default 0)
returns table (id uuid, email text, name text, class text, joined_at timestamptz,
               last_sign_in_at timestamptz, last_activity_at timestamptz, email_confirmed boolean,
               is_blocked boolean, has_premium boolean, premium_until timestamptz, total_count bigint)
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_role   public.admin_role := private.require_admin(array[]::public.admin_role[]);  -- owner only
  v_search text := nullif(btrim(coalesce(p_search, '')), '');
begin
  if v_search is not null and char_length(v_search) > 100 then
    raise exception 'ExpoVidya: search text too long';
  end if;
  perform private.write_audit(v_role, 'view_student_list', 'auth.users', null,
    format('search=%s limit=%s offset=%s', coalesce(v_search, '-'), p_limit, p_offset));
  return query
  select u.id, u.email::text, p.name, p.class, u.created_at, u.last_sign_in_at,
         (select max(d.updated_at) from public.user_data d where d.user_id = u.id),
         u.email_confirmed_at is not null,
         coalesce(u.banned_until > now(), false),
         private.has_premium(u.id),
         (select max(s.expires_at) from public.user_subscriptions s where s.user_id = u.id and s.status = 'active'),
         count(*) over ()
  from auth.users u
  left join public.profiles p on p.id = u.id
  where not exists (select 1 from public.admin_roles ar where ar.user_id = u.id)
    and (v_search is null or u.email ilike '%' || v_search || '%' or p.name ilike '%' || v_search || '%')
  order by u.created_at desc
  limit least(greatest(coalesce(p_limit, 50), 1), 200) offset greatest(coalesce(p_offset, 0), 0);
end $$;

create or replace function public.admin_get_student(p_user_id uuid)
returns table (id uuid, email text, name text, class text, joined_at timestamptz,
               last_sign_in_at timestamptz, is_blocked boolean, progress jsonb, subscriptions jsonb)
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare v_role public.admin_role := private.require_admin(array[]::public.admin_role[]);  -- owner only
begin
  perform private.write_audit(v_role, 'view_student_detail', 'auth.users', p_user_id::text, null);
  return query
  select u.id, u.email::text, p.name, p.class, u.created_at, u.last_sign_in_at,
         coalesce(u.banned_until > now(), false),
         coalesce((select jsonb_object_agg(d.key, d.value) from public.user_data d where d.user_id = u.id), '{}'::jsonb),
         coalesce((select jsonb_agg(jsonb_build_object('plan', s.plan, 'status', s.status, 'source', s.source,
                                                       'starts_at', s.starts_at, 'expires_at', s.expires_at)
                                    order by s.created_at desc)
                   from public.user_subscriptions s where s.user_id = u.id), '[]'::jsonb)
  from auth.users u
  left join public.profiles p on p.id = u.id
  where u.id = p_user_id
    and not exists (select 1 from public.admin_roles ar where ar.user_id = u.id);
end $$;

-- Aggregate numbers only (no names, emails or per-student rows).
-- Any active admin with MFA.
create or replace function public.admin_overview_stats()
returns table (total_students bigint, active_students_7d bigint, premium_students bigint,
               total_subjects bigint, total_chapters bigint, total_materials bigint,
               total_papers bigint, total_videos bigint, doubts_total bigint, doubts_pending bigint)
language plpgsql
volatile
security definer
set search_path = ''
as $$
begin
  perform private.require_admin(array['editor','support','viewer']::public.admin_role[]);
  return query
  with students as (
    select u.id, u.last_sign_in_at from auth.users u
    where not exists (select 1 from public.admin_roles ar where ar.user_id = u.id))
  select
    (select count(*) from students),
    (select count(*) from students s
      where s.last_sign_in_at > now() - interval '7 days'
         or exists (select 1 from public.user_data d where d.user_id = s.id and d.updated_at > now() - interval '7 days')),
    (select count(*) from students s where private.has_premium(s.id)),
    (select count(*) from public.subjects),
    (select count(*) from public.chapters),
    (select count(*) from public.study_materials),
    (select count(*) from public.question_papers),
    (select count(*) from public.video_lessons),
    (select count(*) from public.student_doubts),
    (select count(*) from public.student_doubts where status = 'pending');
end $$;

-- Optional: dashboard records its own sign-in / sign-out.
create or replace function public.admin_log_event(p_action text)
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare v_role public.admin_role := private.require_admin(array['editor','support','viewer']::public.admin_role[]);
begin
  if p_action not in ('dashboard_login', 'dashboard_logout') then
    raise exception 'ExpoVidya: unknown action';
  end if;
  perform private.write_audit(v_role, p_action, null, null, null);
end $$;

do $$
declare f text;
begin
  foreach f in array array[
    'public.admin_list_students(text, int, int)',
    'public.admin_get_student(uuid)',
    'public.admin_overview_stats()',
    'public.admin_log_event(text)'] loop
    execute format('revoke all on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;

-- Internal helpers must never be callable from the API, whatever the
-- project's default privileges are.
revoke all on function private.require_admin(public.admin_role[]) from public, anon, authenticated;
revoke all on function private.write_audit(public.admin_role, text, text, text, text) from public, anon, authenticated;
revoke all on function private.log_admin_change(), private.protect_last_owner(),
                       private.touch_updated_at(), private.set_published_at() from public, anon, authenticated;

-- ---------------------------------------------------------------------
-- Final hardening (revision 5): table-level permissions that row rules
-- (RLS) do not cover. Supabase grants API roles every table privilege by
-- default, including TRUNCATE (empties a whole table and ignores RLS),
-- REFERENCES and TRIGGER. The web API cannot send these commands, but we
-- remove them anyway so no API role holds them on the new tables.
-- (Existing tables profiles / user_data are deliberately not changed here.)
-- ---------------------------------------------------------------------
revoke truncate, references, trigger on
  public.admin_roles, public.admin_activity_logs,
  public.subjects, public.chapters, public.study_materials, public.question_papers, public.video_lessons,
  public.student_doubts, public.doubt_answers, public.user_subscriptions
from anon, authenticated;
