-- =====================================================================
-- ExpoVidya — ROLLBACK (undo) of the 4 admin-dashboard migrations
-- ---------------------------------------------------------------------
-- Run in Supabase Dashboard → SQL Editor, ONLY if you decide to undo.
-- Exact list of what it removes / keeps: docs/admin-dashboard/
-- DATABASE-SECURITY-REVIEW.md, section 6.
--
-- BEFORE RUNNING:
--   1. Export anything you want to keep from the new tables
--      (Table Editor → table → Export → CSV).
--   2. Delete the two storage buckets in the dashboard:
--      Storage → content-free → ⋯ → Empty bucket, then Delete bucket;
--      same for content-premium. (Supabase does not allow storage files
--      to be deleted with SQL, so this step is done by hand.)
--   The script stops without changing anything if either bucket still
--   exists.
-- =====================================================================

begin;

do $$
begin
  if exists (select 1 from storage.buckets where id in ('content-free', 'content-premium')) then
    raise exception 'Please empty and delete the storage buckets content-free and content-premium first (Storage page), then run again. Nothing was changed.';
  end if;
end $$;

-- Storage rules
drop policy if exists "ev read published free files" on storage.objects;
drop policy if exists "ev editors read files"        on storage.objects;
drop policy if exists "ev editors upload files"      on storage.objects;
drop policy if exists "ev editors replace files"     on storage.objects;
drop policy if exists "ev editors delete files"      on storage.objects;

-- Public functions
drop function if exists public.admin_overview_stats();
drop function if exists public.admin_list_students(text, int, int);
drop function if exists public.admin_get_student(uuid);
drop function if exists public.admin_log_event(text);
drop function if exists public.admin_list_doubts(public.doubt_status, uuid, uuid, int, int);
drop function if exists public.admin_get_doubt(uuid);
drop function if exists public.admin_answer_doubt(uuid, text);
drop function if exists public.admin_set_doubt_status(uuid, public.doubt_status);
drop function if exists public.admin_set_answer_visible(uuid, boolean);
drop function if exists public.premium_catalog();
drop function if exists public.my_admin_status();

-- New tables (children first). Their rows, rules and triggers go with them.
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

-- Private helper schema (contains only the admin helper functions)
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

-- Migration history entries, so the migrations can be applied again later
do $$
begin
  if to_regclass('supabase_migrations.schema_migrations') is not null then
    delete from supabase_migrations.schema_migrations
     where version in ('20261206120000','20261206120100','20261206120200','20261206120300');
  end if;
end $$;

commit;
