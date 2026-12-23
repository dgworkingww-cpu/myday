-- Separate TUSNYA rooms; no grants to frontend database roles.
-- All reads/writes are through the Telegram-authenticated Edge Function.
create table public.tusnya_party_rooms (
  code text primary key check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 65536),
  rev integer not null default 0 check (rev >= 0),
  expires_at timestamptz not null default (now() + interval '3 hours')
);
alter table public.tusnya_party_rooms enable row level security;
revoke all on public.tusnya_party_rooms from public, anon, authenticated;
grant select, insert, update, delete on public.tusnya_party_rooms to service_role;
create index tusnya_party_rooms_expiry_idx on public.tusnya_party_rooms (expires_at);

create table public.tusnya_party_limits (
  actor text not null check (actor ~ '^[a-f0-9]{64}$'),
  action text not null check (action in ('create','join','state','mutation')),
  bucket timestamptz not null,
  counter integer not null check (counter between 1 and 200),
  primary key (actor,action,bucket)
);
alter table public.tusnya_party_limits enable row level security;
revoke all on public.tusnya_party_limits from public, anon, authenticated;
grant select, insert, update, delete on public.tusnya_party_limits to service_role;
create index tusnya_party_limits_bucket_idx on public.tusnya_party_limits (bucket);

-- SECURITY INVOKER (default); one atomic UPSERT per admission across workers.
create function public.tusnya_party_admit(p_actor text,p_action text)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare n integer;
begin
  if p_actor is null or p_actor !~ '^[a-f0-9]{64}$' or p_action is null or p_action not in ('create','join','state','mutation') then
    return false;
  end if;
  insert into public.tusnya_party_limits as lim(actor,action,bucket,counter)
  values(p_actor,p_action,date_trunc('minute', now()),1)
  on conflict (actor,action,bucket) do update set counter=least(lim.counter+1, 200)
  returning counter into n;
  -- Cleanup only data created by this feature and only after its expiry.
  if p_action='create' and n=1 then
    delete from public.tusnya_party_rooms where expires_at <= now();
    delete from public.tusnya_party_limits where bucket < now()-interval '10 minutes';
  end if;
  return n <= case p_action when 'create' then 3 when 'join' then 14 when 'state' then 100 else 60 end;
end; $$;
revoke all on function public.tusnya_party_admit(text,text) from public, anon, authenticated;
grant execute on function public.tusnya_party_admit(text,text) to service_role;
