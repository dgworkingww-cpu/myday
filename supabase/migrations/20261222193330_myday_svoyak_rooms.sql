create table public.myday_svoyak_rooms (
  code text primary key check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  state jsonb not null,
  rev integer not null default 0,
  expires_at timestamptz not null default (now() + interval '3 hours')
);
alter table public.myday_svoyak_rooms enable row level security;
revoke all on public.myday_svoyak_rooms from public, anon, authenticated;
grant select, insert, update, delete on public.myday_svoyak_rooms to service_role;
create index myday_svoyak_rooms_expiry_idx on public.myday_svoyak_rooms (expires_at);

create table public.myday_svoyak_limits (
  actor text not null,
  action text not null,
  bucket timestamptz not null,
  counter integer not null,
  primary key (actor,action,bucket)
);
alter table public.myday_svoyak_limits enable row level security;
revoke all on public.myday_svoyak_limits from public, anon, authenticated;
grant select, insert, update, delete on public.myday_svoyak_limits to service_role;
create index myday_svoyak_limits_bucket_idx on public.myday_svoyak_limits (bucket);
create function public.myday_svoyak_admit(p_actor text,p_action text)
returns boolean language plpgsql set search_path = '' as $$
declare n integer;
begin
  if p_action not in ('create','join') then return false; end if;
  insert into public.myday_svoyak_limits as lim(actor,action,bucket,counter)
  values(p_actor,p_action,date_trunc('minute', now()),1)
  on conflict (actor,action,bucket) do update set counter=least(lim.counter+1, 100)
  returning counter into n;
  if p_action='create' and n<=3 then
    delete from public.myday_svoyak_rooms where expires_at <= now();
    delete from public.myday_svoyak_limits where bucket < now()-interval '10 minutes';
  end if;
  return n <= case when p_action='create' then 3 else 14 end;
end; $$;
revoke all on function public.myday_svoyak_admit(text,text) from public, anon, authenticated;
grant execute on function public.myday_svoyak_admit(text,text) to service_role;
