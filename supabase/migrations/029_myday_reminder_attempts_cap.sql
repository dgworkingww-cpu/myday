-- Cap reminder delivery retries. A permanently failing send (for example a user
-- who blocked the bot) must not be retried every minute forever: the claim
-- predicate now requires fewer than 5 total attempts, mirroring the release
-- delivery cap in 010_myday_release_notifications.sql.
create or replace function public.myday_claim_reminder(
  p_telegram_id bigint,
  p_task_id text,
  p_remind_at timestamptz
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  claimed boolean := false;
begin
  insert into public.myday_reminder_deliveries as existing_delivery
    (telegram_id, task_id, remind_at, status, claimed_at, attempts)
  values
    (p_telegram_id, p_task_id, p_remind_at, 'sending', now(), 1)
  on conflict (telegram_id, task_id, remind_at)
  do update set
    status = 'sending',
    claimed_at = now(),
    attempts = existing_delivery.attempts + 1,
    last_error = null
  where (existing_delivery.status in ('pending', 'failed')
         and existing_delivery.attempts < 5)
     or (existing_delivery.status = 'sending'
         and existing_delivery.claimed_at < now() - interval '10 minutes'
         and existing_delivery.attempts < 5)
  returning true into claimed;

  return coalesce(claimed, false);
end;
$$;

revoke all on function public.myday_claim_reminder(bigint, text, timestamptz) from public, anon, authenticated;
grant execute on function public.myday_claim_reminder(bigint, text, timestamptz) to service_role;
