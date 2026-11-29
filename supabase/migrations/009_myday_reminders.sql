-- Server-side reminder delivery for MYDAY.
-- The Mini App's browser timer is only a foreground convenience; this cron job
-- delivers reminders even when the app is closed.

create schema if not exists extensions;
create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

create table if not exists public.myday_reminder_deliveries (
  telegram_id bigint not null,
  task_id text not null,
  remind_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','sending','sent','failed')),
  claimed_at timestamptz,
  sent_at timestamptz,
  attempts integer not null default 0,
  last_error text,
  primary key (telegram_id, task_id, remind_at)
);

alter table public.myday_reminder_deliveries enable row level security;
revoke all on table public.myday_reminder_deliveries from public, anon, authenticated;
grant all on table public.myday_reminder_deliveries to service_role;

-- Store a random dispatch secret in Vault. It is never placed in frontend code.
select vault.create_secret(encode(gen_random_bytes(32), 'hex'), 'myday_reminder_secret');

create or replace function public.myday_get_reminder_secret()
returns text
language sql
security definer
set search_path = public, vault, pg_temp
as $$
  select decrypted_secret
  from vault.decrypted_secrets
  where name = 'myday_reminder_secret'
  order by created_at desc
  limit 1;
$$;

revoke all on function public.myday_get_reminder_secret() from public, anon, authenticated;
grant execute on function public.myday_get_reminder_secret() to service_role;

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
  insert into public.myday_reminder_deliveries
    (telegram_id, task_id, remind_at, status, claimed_at, attempts)
  values
    (p_telegram_id, p_task_id, p_remind_at, 'sending', now(), 1)
  on conflict (telegram_id, task_id, remind_at)
  do update set
    status = 'sending',
    claimed_at = now(),
    attempts = public.myday_reminder_deliveries.attempts + 1,
    last_error = null
  where public.myday_reminder_deliveries.status in ('pending','failed')
     or (public.myday_reminder_deliveries.status = 'sending'
         and public.myday_reminder_deliveries.claimed_at < now() - interval '10 minutes')
  returning true into claimed;

  return coalesce(claimed, false);
end;
$$;

create or replace function public.myday_finish_reminder(
  p_telegram_id bigint,
  p_task_id text,
  p_remind_at timestamptz,
  p_success boolean,
  p_error text default null
)
returns void
language sql
security definer
set search_path = public, pg_temp
as $$
  update public.myday_reminder_deliveries
  set status = case when p_success then 'sent' else 'failed' end,
      sent_at = case when p_success then now() else null end,
      claimed_at = null,
      last_error = case when p_success then null else left(coalesce(p_error, 'Delivery failed'), 500) end
  where telegram_id = p_telegram_id
    and task_id = p_task_id
    and remind_at = p_remind_at;
$$;

revoke all on function public.myday_claim_reminder(bigint, text, timestamptz) from public, anon, authenticated;
revoke all on function public.myday_finish_reminder(bigint, text, timestamptz, boolean, text) from public, anon, authenticated;
grant execute on function public.myday_claim_reminder(bigint, text, timestamptz) to service_role;
grant execute on function public.myday_finish_reminder(bigint, text, timestamptz, boolean, text) to service_role;

select cron.schedule(
  'myday-reminders-every-minute',
  '* * * * *',
  $job$
    select net.http_post(
      url := 'https://rzgsctbvgzerqizfjhuq.supabase.co/functions/v1/myday-reminders',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'x-myday-reminder-secret',
        (select decrypted_secret from vault.decrypted_secrets
         where name = 'myday_reminder_secret'
         order by created_at desc limit 1)
      ),
      body := jsonb_build_object('requested_at', now()),
      timeout_milliseconds := 10000
    );
  $job$
);
