-- =====================================================================
-- ExpoVidya Admin Dashboard — Migration 2 of 4: learning content
-- Version 20261206120100
-- ---------------------------------------------------------------------
-- Creates: subjects, chapters, study_materials, question_papers,
--          video_lessons, plus visibility helpers.
--
-- Visibility rule (the same for rows AND their files, see migration 4):
--   A row is visible to students/visitors only when it is PUBLISHED and
--   its subject (and chapter, if any) are also PUBLISHED.
--   Free rows: everyone. Premium rows: only students with active Premium.
--   Unpublishing a subject or chapter hides everything inside it.
--
-- Roles:  Owner, Editor = create/edit/delete, see drafts.
--         Support, Viewer = no admin access to content (they see only what
--         any visitor sees: published free content). Viewer is
--         statistics-only.
--
-- Existing website content inside index.html is not touched.
-- =====================================================================

do $$ begin create type public.content_status   as enum ('draft', 'published');
exception when duplicate_object then null; end $$;
do $$ begin create type public.content_language as enum ('en', 'kn', 'both');
exception when duplicate_object then null; end $$;
do $$ begin create type public.material_type as enum
  ('pdf_notes', 'text_notes', 'image', 'worksheet', 'revision', 'important_questions', 'other');
exception when duplicate_object then null; end $$;
do $$ begin create type public.paper_type as enum
  ('previous_year', 'model', 'practice', 'chapter_test', 'mock');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------
-- Premium check (reads user_subscriptions from migration 3 when present)
-- ---------------------------------------------------------------------
create or replace function private.has_premium(p_user uuid default null)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := coalesce(p_user, (select auth.uid()));
  v_ok  boolean := false;
begin
  if v_uid is null or to_regclass('public.user_subscriptions') is null then
    return false;
  end if;
  execute 'select exists (select 1 from public.user_subscriptions s
            where s.user_id = $1 and s.status = ''active''
              and s.starts_at <= now() and (s.expires_at is null or s.expires_at > now()))'
    into v_ok using v_uid;
  return v_ok;
end $$;

-- =====================================================================
-- Tables
-- =====================================================================
create table if not exists public.subjects (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique check (slug ~ '^[a-z0-9-]{2,40}$'),
  name_en         text not null check (char_length(name_en) between 1 and 80),
  name_kn         text check (name_kn is null or char_length(name_kn) <= 80),
  description_en  text check (description_en is null or char_length(description_en) <= 1000),
  description_kn  text check (description_kn is null or char_length(description_kn) <= 1000),
  color           text check (color is null or color ~ '^#[0-9A-Fa-f]{6}$'),
  sort_order      int  not null default 0,
  status          public.content_status not null default 'draft',
  is_premium      boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  created_by      uuid references auth.users (id) on delete set null default auth.uid()
);
create index if not exists subjects_order_idx on public.subjects (status, sort_order);

create table if not exists public.chapters (
  id              uuid primary key default gen_random_uuid(),
  subject_id      uuid not null references public.subjects (id) on delete restrict,
  chapter_number  int check (chapter_number is null or chapter_number between 0 and 200),
  title_en        text not null check (char_length(title_en) between 1 and 200),
  title_kn        text check (title_kn is null or char_length(title_kn) <= 200),
  description_en  text check (description_en is null or char_length(description_en) <= 2000),
  description_kn  text check (description_kn is null or char_length(description_kn) <= 2000),
  sort_order      int  not null default 0,
  status          public.content_status not null default 'draft',
  is_premium      boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  created_by      uuid references auth.users (id) on delete set null default auth.uid(),
  unique (id, subject_id)
);
create index if not exists chapters_subject_order_idx on public.chapters (subject_id, sort_order);

create table if not exists public.study_materials (
  id              uuid primary key default gen_random_uuid(),
  subject_id      uuid not null references public.subjects (id) on delete restrict,
  chapter_id      uuid,
  material_type   public.material_type not null,
  language        public.content_language not null default 'en',
  title_en        text check (title_en is null or char_length(title_en) <= 200),
  title_kn        text check (title_kn is null or char_length(title_kn) <= 200),
  description_en  text check (description_en is null or char_length(description_en) <= 2000),
  description_kn  text check (description_kn is null or char_length(description_kn) <= 2000),
  body_en         text check (body_en is null or char_length(body_en) <= 200000),
  body_kn         text check (body_kn is null or char_length(body_kn) <= 200000),
  file_bucket     text check (file_bucket is null or file_bucket in ('content-free', 'content-premium')),
  file_path       text check (file_path is null or char_length(file_path) between 1 and 500),
  file_mime       text check (file_mime is null or char_length(file_mime) <= 100),
  file_size_bytes bigint check (file_size_bytes is null or file_size_bytes between 0 and 104857600),
  sort_order      int  not null default 0,
  status          public.content_status not null default 'draft',
  is_premium      boolean not null default false,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  created_by      uuid references auth.users (id) on delete set null default auth.uid(),
  foreign key (chapter_id, subject_id) references public.chapters (id, subject_id) on delete restrict,
  constraint study_materials_has_title check (title_en is not null or title_kn is not null),
  constraint study_materials_file_pair check ((file_bucket is null) = (file_path is null)),
  constraint study_materials_bucket_matches check (
    file_bucket is null
    or (is_premium and file_bucket = 'content-premium')
    or (not is_premium and file_bucket = 'content-free'))
);
create index if not exists study_materials_subject_idx on public.study_materials (subject_id, chapter_id, sort_order);
create index if not exists study_materials_status_idx  on public.study_materials (status, is_premium);
create index if not exists study_materials_file_idx    on public.study_materials (file_bucket, file_path);

create table if not exists public.question_papers (
  id                  uuid primary key default gen_random_uuid(),
  subject_id          uuid not null references public.subjects (id) on delete restrict,
  chapter_id          uuid,
  paper_type          public.paper_type not null,
  exam_year           int check (exam_year is null or exam_year between 2000 and 2100),
  exam_session        text check (exam_session is null or char_length(exam_session) <= 40),
  paper_code          text check (paper_code is null or char_length(paper_code) <= 20),
  version             text check (version is null or char_length(version) <= 20),
  medium              public.content_language not null default 'en',
  title_en            text check (title_en is null or char_length(title_en) <= 200),
  title_kn            text check (title_kn is null or char_length(title_kn) <= 200),
  description_en      text check (description_en is null or char_length(description_en) <= 2000),
  description_kn      text check (description_kn is null or char_length(description_kn) <= 2000),
  total_marks         int check (total_marks is null or total_marks between 1 and 1000),
  paper_bucket        text check (paper_bucket is null or paper_bucket in ('content-free', 'content-premium')),
  paper_path          text check (paper_path is null or char_length(paper_path) between 1 and 500),
  solution_bucket     text check (solution_bucket is null or solution_bucket in ('content-free', 'content-premium')),
  solution_path       text check (solution_path is null or char_length(solution_path) between 1 and 500),
  solution_is_premium boolean not null default false,
  sort_order          int  not null default 0,
  status              public.content_status not null default 'draft',
  is_premium          boolean not null default false,
  published_at        timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  created_by          uuid references auth.users (id) on delete set null default auth.uid(),
  foreign key (chapter_id, subject_id) references public.chapters (id, subject_id) on delete restrict,
  constraint question_papers_has_title check (title_en is not null or title_kn is not null),
  constraint question_papers_paper_pair check ((paper_bucket is null) = (paper_path is null)),
  constraint question_papers_solution_pair check ((solution_bucket is null) = (solution_path is null)),
  constraint question_papers_paper_bucket_matches check (
    paper_bucket is null
    or (is_premium and paper_bucket = 'content-premium')
    or (not is_premium and paper_bucket = 'content-free')),
  constraint question_papers_solution_bucket_matches check (
    solution_bucket is null
    or ((is_premium or solution_is_premium) and solution_bucket = 'content-premium')
    or (not is_premium and not solution_is_premium and solution_bucket = 'content-free'))
);
create index if not exists question_papers_subject_idx  on public.question_papers (subject_id, exam_year desc, sort_order);
create index if not exists question_papers_status_idx   on public.question_papers (status, is_premium);
create index if not exists question_papers_paper_idx    on public.question_papers (paper_bucket, paper_path);
create index if not exists question_papers_solution_idx on public.question_papers (solution_bucket, solution_path);

create table if not exists public.video_lessons (
  id               uuid primary key default gen_random_uuid(),
  subject_id       uuid not null references public.subjects (id) on delete restrict,
  chapter_id       uuid,
  language         public.content_language not null default 'en',
  title_en         text check (title_en is null or char_length(title_en) <= 200),
  title_kn         text check (title_kn is null or char_length(title_kn) <= 200),
  description_en   text check (description_en is null or char_length(description_en) <= 2000),
  description_kn   text check (description_kn is null or char_length(description_kn) <= 2000),
  source           text not null default 'youtube' check (source in ('youtube', 'other')),
  video_url        text not null check (video_url ~ '^https://' and char_length(video_url) <= 500),
  youtube_id       text check (youtube_id is null or youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  thumbnail_bucket text check (thumbnail_bucket is null or thumbnail_bucket = 'content-free'),
  thumbnail_path   text check (thumbnail_path is null or char_length(thumbnail_path) between 1 and 500),
  duration_seconds int check (duration_seconds is null or duration_seconds between 0 and 86400),
  sort_order       int  not null default 0,
  status           public.content_status not null default 'draft',
  is_premium       boolean not null default false,
  published_at     timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  created_by       uuid references auth.users (id) on delete set null default auth.uid(),
  foreign key (chapter_id, subject_id) references public.chapters (id, subject_id) on delete restrict,
  constraint video_lessons_has_title check (title_en is not null or title_kn is not null),
  constraint video_lessons_youtube_id check (source <> 'youtube' or youtube_id is not null),
  constraint video_lessons_thumb_pair check ((thumbnail_bucket is null) = (thumbnail_path is null))
);
create index if not exists video_lessons_subject_idx on public.video_lessons (subject_id, chapter_id, sort_order);
create index if not exists video_lessons_status_idx  on public.video_lessons (status, is_premium);
create index if not exists video_lessons_thumb_idx   on public.video_lessons (thumbnail_bucket, thumbnail_path);

-- =====================================================================
-- Visibility helpers
-- =====================================================================
-- Are this subject and (optional) chapter both published?
create or replace function private.parents_published(p_subject uuid, p_chapter uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.subjects s where s.id = p_subject and s.status = 'published')
     and (p_chapter is null
          or exists (select 1 from public.chapters c where c.id = p_chapter and c.status = 'published'))
$$;

-- Can the caller (visitor, student, or admin) see this content row?
-- Admins allowed to see drafts and premium content: owner, editor (with MFA).
create or replace function private.can_view_content(
  p_status public.content_status, p_premium boolean, p_subject uuid, p_chapter uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select (select private.has_admin_role(array['editor']::public.admin_role[]))
      or (p_status = 'published'
          and (not p_premium or (select private.has_premium()))
          and (p_subject is null or private.parents_published(p_subject, p_chapter)))
$$;

-- =====================================================================
-- Triggers + RLS for the 5 content tables
-- =====================================================================
create or replace function private.set_published_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'published' and (tg_op = 'INSERT' or old.status is distinct from 'published') then
    new.published_at := now();
  end if;
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['subjects','chapters','study_materials','question_papers','video_lessons'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop trigger if exists %I on public.%I', t || '_touch', t);
    execute format('create trigger %I before update on public.%I for each row execute function private.touch_updated_at()', t || '_touch', t);
    execute format('drop trigger if exists %I on public.%I', t || '_audit', t);
    execute format('create trigger %I after insert or update or delete on public.%I for each row execute function private.log_admin_change(''id'')', t || '_audit', t);

    execute format('drop policy if exists "read published content" on public.%I', t);
    execute format('drop policy if exists "editors insert content" on public.%I', t);
    execute format('drop policy if exists "editors update content" on public.%I', t);
    execute format('drop policy if exists "editors delete content" on public.%I', t);

    execute format('create policy "editors insert content" on public.%I for insert to authenticated
      with check ((select private.has_admin_role(array[''editor'']::public.admin_role[])))', t);
    execute format('create policy "editors update content" on public.%I for update to authenticated
      using ((select private.has_admin_role(array[''editor'']::public.admin_role[])))
      with check ((select private.has_admin_role(array[''editor'']::public.admin_role[])))', t);
    execute format('create policy "editors delete content" on public.%I for delete to authenticated
      using ((select private.has_admin_role(array[''editor'']::public.admin_role[])))', t);
  end loop;

  foreach t in array array['study_materials','question_papers','video_lessons'] loop
    execute format('drop trigger if exists %I on public.%I', t || '_published_at', t);
    execute format('create trigger %I before insert or update on public.%I for each row execute function private.set_published_at()', t || '_published_at', t);
  end loop;
end $$;

-- READ rules (subject has no parent; chapter's parent is its subject)
create policy "read published content" on public.subjects for select to anon, authenticated
  using (private.can_view_content(status, is_premium, null, null));
create policy "read published content" on public.chapters for select to anon, authenticated
  using (private.can_view_content(status, is_premium, subject_id, null));
create policy "read published content" on public.study_materials for select to anon, authenticated
  using (private.can_view_content(status, is_premium, subject_id, chapter_id));
create policy "read published content" on public.question_papers for select to anon, authenticated
  using (private.can_view_content(status, is_premium, subject_id, chapter_id));
create policy "read published content" on public.video_lessons for select to anon, authenticated
  using (private.can_view_content(status, is_premium, subject_id, chapter_id));

revoke insert, update, delete, truncate on
  public.subjects, public.chapters, public.study_materials, public.question_papers, public.video_lessons
from anon;

-- Locked catalogue: titles (only) of published premium items, so free
-- students see a lock. No text, no file paths.
create or replace function public.premium_catalog()
returns table (kind text, id uuid, subject_id uuid, chapter_id uuid, title_en text, title_kn text)
language sql
stable
security definer
set search_path = ''
as $$
  select 'chapter', c.id, c.subject_id, c.id, c.title_en, c.title_kn from public.chapters c
   where c.status = 'published' and c.is_premium and private.parents_published(c.subject_id, null)
  union all
  select 'material', m.id, m.subject_id, m.chapter_id, m.title_en, m.title_kn from public.study_materials m
   where m.status = 'published' and m.is_premium and private.parents_published(m.subject_id, m.chapter_id)
  union all
  select 'paper', p.id, p.subject_id, p.chapter_id, p.title_en, p.title_kn from public.question_papers p
   where p.status = 'published' and p.is_premium and private.parents_published(p.subject_id, p.chapter_id)
  union all
  select 'video', v.id, v.subject_id, v.chapter_id, v.title_en, v.title_kn from public.video_lessons v
   where v.status = 'published' and v.is_premium and private.parents_published(v.subject_id, v.chapter_id)
$$;

revoke all on all functions in schema private from public;
grant execute on function private.has_premium(uuid)                                            to anon, authenticated;
grant execute on function private.parents_published(uuid, uuid)                                to anon, authenticated;
grant execute on function private.can_view_content(public.content_status, boolean, uuid, uuid) to anon, authenticated;
grant execute on function private.session_is_mfa_verified()            to authenticated;
grant execute on function private.current_admin_role()                 to authenticated;
grant execute on function private.has_admin_role(public.admin_role[])  to anon, authenticated;
grant execute on function private.is_admin()                           to authenticated;
revoke all on function public.premium_catalog() from public;
grant execute on function public.premium_catalog() to anon, authenticated;

-- Starting subjects (real SSLC subjects), saved as DRAFT: no change for students.
insert into public.subjects (slug, name_en, name_kn, color, sort_order, status, created_by) values
  ('mathematics',    'Mathematics',    'ಗಣಿತ',         '#D18B0B', 1, 'draft', null),
  ('science',        'Science',        'ವಿಜ್ಞಾನ',       '#1F9D7A', 2, 'draft', null),
  ('social-science', 'Social Science', 'ಸಮಾಜ ವಿಜ್ಞಾನ',  '#E4572E', 3, 'draft', null),
  ('kannada',        'Kannada',        'ಕನ್ನಡ',         '#7B5EA7', 4, 'draft', null),
  ('english',        'English',        'ಇಂಗ್ಲಿಷ್',       null,      5, 'draft', null)
on conflict (slug) do nothing;
