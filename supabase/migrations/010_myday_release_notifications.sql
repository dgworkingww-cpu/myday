-- Curated, user-facing MYDAY release notes delivered through Telegram.
create table if not exists public.myday_release_updates (
  release_id text primary key,
  title text not null check (char_length(title) between 1 and 140),
  message text not null check (char_length(message) between 1 and 1200),
  created_at timestamptz not null default now()
);

create table if not exists public.myday_release_deliveries (
  release_id text not null references public.myday_release_updates(release_id) on delete cascade,
  telegram_id bigint not null references public.myday_profiles(telegram_id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','sending','sent','failed')),
  claimed_at timestamptz,
  sent_at timestamptz,
  attempts integer not null default 0,
  last_error text,
  primary key (release_id, telegram_id)
);

create index if not exists myday_release_deliveries_pending_idx
  on public.myday_release_deliveries(status, claimed_at)
  where status in ('pending','failed','sending');

alter table public.myday_release_updates enable row level security;
alter table public.myday_release_deliveries enable row level security;
revoke all on table public.myday_release_updates from public, anon, authenticated;
revoke all on table public.myday_release_deliveries from public, anon, authenticated;
grant select, insert, update, delete on table public.myday_release_updates to service_role;
grant select, insert, update, delete on table public.myday_release_deliveries to service_role;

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
    and coalesce(profile.data #>> '{settings,notifications,updates}', 'true') <> 'false'
  on conflict (release_id, telegram_id) do nothing;
  return new;
end;
$$;

drop trigger if exists myday_queue_release_for_users on public.myday_release_updates;
create trigger myday_queue_release_for_users
after insert on public.myday_release_updates
for each row execute function public.myday_queue_release_for_users();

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
      and coalesce(profile.data #>> '{settings,notifications,updates}', 'true') = 'false'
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
    where coalesce(profile.data #>> '{settings,notifications,updates}', 'true') <> 'false'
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

create or replace function public.myday_finish_release_delivery(
  p_release_id text,
  p_telegram_id bigint,
  p_success boolean,
  p_error text default null
)
returns void
language sql
security definer
set search_path = public, pg_temp
as $$
  update public.myday_release_deliveries
  set status = case when p_success then 'sent' else 'failed' end,
      sent_at = case when p_success then now() else null end,
      claimed_at = null,
      last_error = case when p_success then null else left(coalesce(p_error, 'Delivery failed'), 500) end
  where release_id = p_release_id
    and telegram_id = p_telegram_id;
$$;

revoke all on function public.myday_queue_release_for_users() from public, anon, authenticated;
revoke all on function public.myday_claim_release_deliveries(integer) from public, anon, authenticated;
revoke all on function public.myday_finish_release_delivery(text, bigint, boolean, text) from public, anon, authenticated;
grant execute on function public.myday_claim_release_deliveries(integer) to service_role;
grant execute on function public.myday_finish_release_delivery(text, bigint, boolean, text) to service_role;

-- First announcement: the daily plan and post-class homework follow-up are now live.
insert into public.myday_release_updates (release_id, title, message)
values (
  '2026-11-29-daily-plan-homework',
  'Ежедневный план и напоминание о домашних заданиях',
  'Теперь MYDAY может присылать план на день с парами и ближайшими задачами. После последней пары бот отдельно спросит, что задали. Время и задержка учитываются по настройкам профиля.'
)
on conflict (release_id) do nothing;
