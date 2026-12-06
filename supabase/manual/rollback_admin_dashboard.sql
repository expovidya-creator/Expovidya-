-- =====================================================================
-- ExpoVidya — ROLLBACK (undo) of the 4 admin-dashboard migrations
-- ---------------------------------------------------------------------
-- How it is used (Supabase's forward-only migration practice):
--   This file is NOT run by hand in the SQL editor, and it does NOT
--   delete migration-history records. If we ever need to undo, it is
--   copied into supabase/migrations/ as a NEW migration with a later
--   date (e.g. 20261220120000_revert_admin_dashboard.sql), committed to
--   Git, reviewed, and applied like any other migration. Result:
--     * the database history lists: the 4 admin migrations, then the revert;
--     * the Git repository contains exactly the same files;
--     * nothing is "forgotten", and history and Git can never disagree.
--
-- BEFORE APPLYING:
--   1. Export anything you want to keep from the new tables
--      (Table Editor → table → Export → CSV).
--   2. In Storage, empty and delete the buckets content-free and
--      content-premium (Supabase does not allow storage files to be
--      deleted with SQL). Emptying runs in the background: if "Delete
--      bucket" says it is not empty, wait a few seconds and try again.
--
-- SAFETY:
--   * Supabase applies each migration as ONE transaction: it all happens
--     or none of it (so this file has no begin/commit of its own).
--   * It stops, changing nothing, if either bucket still exists.
--   * It names every object it removes. No "cascade", so if anything
--     unexpected depends on these objects, it stops instead of removing it.
--   * It counts student accounts, profiles and progress (with a
--     fingerprint of all progress data) at the start and again at the
--     end. If anything differs, it raises an error and the whole undo is
--     cancelled.
--   * It never touches auth.users, profiles, user_data, their 6 rules,
--     the sign-up trigger, or the migration history.
-- =====================================================================

do $$
begin
  if exists (select 1 from storage.buckets where id in ('content-free', 'content-premium')) then
    raise exception 'Please empty and delete the storage buckets content-free and content-premium first (Storage page). Nothing was changed.';
  end if;
end $$;

-- Snapshot of student data (kept only for this transaction)
create temporary table _ev_student_snapshot on commit drop as
select (select count(*) from auth.users)       as users,
       (select count(*) from public.profiles)  as profiles,
       (select count(*) from public.user_data) as progress_rows,
       (select md5(coalesce(string_agg(user_id::text || key || coalesce(value::text, ''), ',' order by user_id, key), ''))
          from public.user_data)                as progress_fingerprint;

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

-- Private helper functions, one by one, then the (now empty) schema
drop function if exists private.is_published_free_file(text, text);
drop function if exists private.subscription_before_write();
drop function if exists private.doubt_status_stamp();
drop function if exists private.doubt_before_insert();
drop function if exists private.set_published_at();
drop function if exists private.can_view_content(public.content_status, boolean, uuid, uuid);
drop function if exists private.parents_published(uuid, uuid);
drop function if exists private.has_premium(uuid);
drop function if exists private.protect_last_owner();
drop function if exists private.log_admin_change();
drop function if exists private.touch_updated_at();
drop function if exists private.write_audit(public.admin_role, text, text, text, text);
drop function if exists private.require_admin(public.admin_role[]);
drop function if exists private.is_admin();
drop function if exists private.has_admin_role(public.admin_role[]);
drop function if exists private.current_admin_role();
drop function if exists private.session_is_mfa_verified();
drop schema if exists private;   -- no cascade: stops if anything else is inside

-- Types
drop type if exists public.subscription_source;
drop type if exists public.subscription_status;
drop type if exists public.doubt_status;
drop type if exists public.paper_type;
drop type if exists public.material_type;
drop type if exists public.content_language;
drop type if exists public.content_status;
drop type if exists public.admin_role;

-- Verify student data is exactly as before; otherwise cancel everything.
do $$
declare s record;
begin
  select * into s from _ev_student_snapshot;
  if s.users         <> (select count(*) from auth.users)
  or s.profiles      <> (select count(*) from public.profiles)
  or s.progress_rows <> (select count(*) from public.user_data)
  or s.progress_fingerprint <> (select md5(coalesce(string_agg(user_id::text || key || coalesce(value::text, ''), ',' order by user_id, key), ''))
                                  from public.user_data) then
    raise exception 'ExpoVidya: student data changed during rollback; everything has been cancelled';
  end if;
  raise notice 'ExpoVidya rollback: student data verified unchanged (% accounts, % progress rows)', s.users, s.progress_rows;
end $$;
