-- CI uses signed Telegram identities to validate profile isolation.
-- Those synthetic profiles must never receive user-facing release announcements.
create or replace function public.myday_queue_release_for_users()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.myday_release_deliveries (release_id, telegram_id)
  select new.release_id, profile.telegram_id
  from public.myday_profiles as profile
  where profile.telegram_id > 0
    and coalesce(profile.data ? '_myday_ci', false) = false
    and coalesce(profile.data #>> '{settings,notifications,updates}', 'true') <> 'false'
  on conflict (release_id, telegram_id) do nothing;
  return new;
end;
$$;

create or replace function public.myday_claim_release_deliveries(p_limit integer default 25)
returns table (
  release_id text,
  telegram_id bigint,
  title text,
  message text,
  attempts integer
)
language sql
security definer
set search_path = public, pg_temp
as $$
  with skipped as (
    update public.myday_release_deliveries as delivery
    set status = 'sent', sent_at = now(), claimed_at = null, last_error = null
    from public.myday_profiles as profile
    where profile.telegram_id = delivery.telegram_id
      and (
        coalesce(profile.data ? '_myday_ci', false) = true
        or coalesce(profile.data #>> '{settings,notifications,updates}', 'true') = 'false'
      )
      and (
        delivery.status in ('pending','failed')
        or (delivery.status = 'sending' and delivery.claimed_at < now() - interval '10 minutes')
      )
    returning delivery.release_id, delivery.telegram_id
  ),
  candidates as (
    select delivery.release_id, delivery.telegram_id
    from public.myday_release_deliveries as delivery
    join public.myday_release_updates as release
      on release.release_id = delivery.release_id
    join public.myday_profiles as profile
      on profile.telegram_id = delivery.telegram_id
    where coalesce(profile.data ? '_myday_ci', false) = false
      and coalesce(profile.data #>> '{settings,notifications,updates}', 'true') <> 'false'
      and (
        (delivery.status in ('pending','failed') and delivery.attempts < 5)
        or (delivery.status = 'sending' and delivery.claimed_at < now() - interval '10 minutes' and delivery.attempts < 5)
      )
    order by release.created_at asc, delivery.telegram_id asc
    limit greatest(1, least(coalesce(p_limit, 25), 50))
    for update of delivery skip locked
  ),
  claimed as (
    update public.myday_release_deliveries as delivery
    set status = 'sending',
        claimed_at = now(),
        attempts = delivery.attempts + 1,
        last_error = null
    from candidates
    where delivery.release_id = candidates.release_id
      and delivery.telegram_id = candidates.telegram_id
    returning delivery.release_id, delivery.telegram_id, delivery.attempts
  )
  select claimed.release_id, claimed.telegram_id, release.title, release.message, claimed.attempts
  from claimed
  join public.myday_release_updates as release using (release_id);
$$;

-- Remove stale synthetic profiles and their queued deliveries created by CI runs.
delete from public.myday_profiles
where coalesce(data ? '_myday_ci', false) = true;
