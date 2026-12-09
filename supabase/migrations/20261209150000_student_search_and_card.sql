-- ExpoVidya: find students by name or username + pop-up profile card (9 Dec 2026)
-- Needs 20261209120000_chat_block_report_delete.sql first (uses public.blocks).
-- Adds 2 read-only functions. No tables are created or changed.
-- Rollback: supabase/manual/rollback_student_search_and_card.sql

-- Search by username (starts with) or name (contains). Signed-in students only, at least 2 letters,
-- at most 20 results. Students who blocked me are never shown.
create or replace function public.search_students(p_q text)
returns table (username text, name text, link text)
language sql stable security definer set search_path = '' as $$
  with q as (
    select lower(btrim(ltrim(btrim(coalesce(p_q, '')), '@'))) as t
  ), e as (
    select t, replace(replace(replace(t, '\', '\\'), '%', '\%'), '_', '\_') as l from q
  )
  select p.username, p.name,
    case
      when p.id = (select auth.uid()) then 'self'
      when exists (select 1 from public.blocks b where b.blocker_id = (select auth.uid()) and b.blocked_id = p.id) then 'blocked'
      when fr.status = 'accepted' then 'friends'
      when fr.status = 'pending' and fr.from_id = (select auth.uid()) then 'sent'
      when fr.status = 'pending' then 'received'
      else 'none'
    end
  from public.profiles p
  cross join e
  left join public.friend_requests fr
    on least(fr.from_id, fr.to_id) = least(p.id, (select auth.uid()))
   and greatest(fr.from_id, fr.to_id) = greatest(p.id, (select auth.uid()))
  where (select auth.uid()) is not null
    and char_length(e.t) between 2 and 40
    and p.username is not null
    and (p.username like e.l || '%' or lower(coalesce(p.name, '')) like '%' || e.l || '%')
    and not exists (select 1 from public.blocks b where b.blocker_id = p.id and b.blocked_id = (select auth.uid()))
  order by (p.username = e.t) desc, (p.username like e.l || '%') desc, lower(coalesce(p.name, p.username))
  limit 20;
$$;

-- One student's profile card: name, username, class, school (only if they turned on
-- "Show my school on my profile card"), photo or avatar colour, stars and badge count,
-- and how we are linked. Never shows city, email or anything else. Null if not found or they blocked me.
create or replace function public.student_card(p_username text)
returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'username', p.username,
    'name', p.name,
    'class', coalesce(nullif(btrim(p.class), ''), '10'),
    'school', case when pr.value->'showSchool' = 'true'::jsonb
                   then nullif(left(btrim(coalesce(pr.value->>'school', '')), 80), '') end,
    'photo', case when coalesce(pr.value->>'photo', '') like 'data:image/%'
                   and char_length(pr.value->>'photo') <= 150000
                  then pr.value->>'photo' end,
    'avatar', case when coalesce(pr.value->>'avatar', '') ~ '^[0-9]$' then (pr.value->>'avatar')::int else 0 end,
    'stars', case when coalesce(cd.value->>'s', '') ~ '^[0-9]{1,2}$' then least(5, (cd.value->>'s')::int) else 0 end,
    'badges', case when coalesce(cd.value->>'b', '') ~ '^[0-9]{1,3}$' then (cd.value->>'b')::int else 0 end,
    'link', case
      when p.id = (select auth.uid()) then 'self'
      when exists (select 1 from public.blocks b where b.blocker_id = (select auth.uid()) and b.blocked_id = p.id) then 'blocked'
      when fr.status = 'accepted' then 'friends'
      when fr.status = 'pending' and fr.from_id = (select auth.uid()) then 'sent'
      when fr.status = 'pending' then 'received'
      else 'none'
    end)
  from public.profiles p
  left join public.user_data pr on pr.user_id = p.id and pr.key = 'prof'
  left join public.user_data cd on cd.user_id = p.id and cd.key = 'card'
  left join public.friend_requests fr
    on least(fr.from_id, fr.to_id) = least(p.id, (select auth.uid()))
   and greatest(fr.from_id, fr.to_id) = greatest(p.id, (select auth.uid()))
  where (select auth.uid()) is not null
    and p.username = lower(btrim(ltrim(btrim(coalesce(p_username, '')), '@')))
    and not exists (select 1 from public.blocks b where b.blocker_id = p.id and b.blocked_id = (select auth.uid()))
  limit 1;
$$;

revoke execute on function public.search_students(text) from public, anon;
revoke execute on function public.student_card(text) from public, anon;
grant execute on function public.search_students(text) to authenticated;
grant execute on function public.student_card(text) to authenticated;
