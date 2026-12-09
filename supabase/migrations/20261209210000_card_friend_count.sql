-- Profile card shows how many friends a student has (9 Dec 2026).
-- Same as student_card in 20261209150000_student_search_and_card.sql, plus 'friends' (accepted friend requests).
-- Rollback: re-run the student_card definition from 20261209150000_student_search_and_card.sql.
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
    'friends', (select count(*)::int from public.friend_requests f
                 where f.status = 'accepted' and (f.from_id = p.id or f.to_id = p.id)),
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

revoke execute on function public.student_card(text) from public, anon;
grant execute on function public.student_card(text) to authenticated;
