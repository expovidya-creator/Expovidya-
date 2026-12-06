-- =====================================================================
-- ExpoVidya — ROLLBACK (undo) of the 4 admin-dashboard migrations
-- ---------------------------------------------------------------------
-- Use only if something goes wrong and you want the database back to
-- how it was before. Run in Supabase Dashboard → SQL Editor.
--
-- What it removes: every table, function, type, policy and storage
-- bucket added by the admin migrations.
-- What it KEEPS untouched: profiles, user_data, all student accounts,
-- all student progress, the sign-up trigger and the yt-feed function.
--
-- WARNING: content, doubts, answers, subscriptions and admin logs that
-- were entered AFTER the migration will be deleted. Export them first
-- (Table Editor → table → "Export to CSV") if you need them.
-- Files in the two storage buckets must be deleted first (Storage →
-- bucket → select all → delete); this script stops if any remain.
-- =====================================================================

begin;

do $$
begin
  if exists (select 1 from storage.objects where bucket_id in ('content-public','content-premium')) then
    raise exception 'Storage buckets still contain files. Download/delete them first, then run again.';
  end if;
end $$;

-- Extra admin read rules on the existing student tables
drop policy if exists "admins read profiles" on public.profiles;
drop policy if exists "admins read progress" on public.user_data;

-- Storage
drop policy if exists "ev admins list public content"  on storage.objects;
drop policy if exists "ev editors upload public"       on storage.objects;
drop policy if exists "ev editors replace public"      on storage.objects;
drop policy if exists "ev editors delete public"       on storage.objects;
drop policy if exists "ev admins read premium"         on storage.objects;
drop policy if exists "ev editors upload premium"      on storage.objects;
drop policy if exists "ev editors replace premium"     on storage.objects;
drop policy if exists "ev editors delete premium"      on storage.objects;
-- If Supabase refuses this line ("direct deletion from storage tables is not allowed"),
-- delete the two buckets in Storage → bucket menu → Delete bucket, then run the rest.
delete from storage.buckets where id in ('content-public', 'content-premium');

-- Functions in public
drop function if exists public.admin_overview_stats();
drop function if exists public.admin_list_students(text, int, int, uuid);
drop function if exists public.admin_log_view(text, text, text);
drop function if exists public.premium_catalog();
drop function if exists public.my_admin_status();

-- Tables (children first)
drop table if exists public.doubt_answers;
drop table if exists public.student_doubts;
drop table if exists public.user_subscriptions;
drop table if exists public.video_lessons;
drop table if exists public.question_papers;
drop table if exists public.study_materials;
drop table if exists public.chapters;
drop table if exists public.subjects;
drop table if exists public.admin_activity_logs;
drop table if exists public.admin_roles;

-- Private helper schema (only contains admin helpers)
drop schema if exists private cascade;

-- Types
drop type if exists public.subscription_source;
drop type if exists public.subscription_status;
drop type if exists public.doubt_status;
drop type if exists public.paper_type;
drop type if exists public.material_type;
drop type if exists public.content_language;
drop type if exists public.content_status;
drop type if exists public.admin_role;

commit;
