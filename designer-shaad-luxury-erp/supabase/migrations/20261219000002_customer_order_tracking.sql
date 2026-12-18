-- Let phone-verified customers see only orders linked to their verified number.
create table if not exists public.production_stage_events (
  id uuid primary key default gen_random_uuid(),
  production_item_id uuid not null references public.production_items(id) on delete cascade,
  previous_stage text,
  new_stage text not null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_production_stage_events_item_time
  on public.production_stage_events(production_item_id, created_at);

alter table public.production_stage_events enable row level security;
create policy "Staff can view production stage history"
  on public.production_stage_events for select to authenticated
  using (private.has_role(array['admin','manager','reception','tailor']));

create or replace function private.record_production_stage_event()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.production_stage_events(production_item_id, new_stage, updated_by, created_at)
    values (new.id, new.stage, auth.uid(), coalesce(new.updated_at, now()));
  elsif old.stage is distinct from new.stage then
    insert into public.production_stage_events(production_item_id, previous_stage, new_stage, updated_by, created_at)
    values (new.id, old.stage, new.stage, auth.uid(), now());
  end if;
  return new;
end;
$$;

drop trigger if exists production_stage_event_trigger on public.production_items;
create trigger production_stage_event_trigger
  after insert or update of stage on public.production_items
  for each row execute function private.record_production_stage_event();

insert into public.production_stage_events(production_item_id, new_stage, created_at)
select pi.id, pi.stage, coalesce(pi.updated_at, now())
from public.production_items pi
where not exists (
  select 1 from public.production_stage_events e where e.production_item_id = pi.id
);

create or replace function public.customer_order_tracking()
returns table (
  order_id uuid,
  order_number text,
  order_status text,
  promised_delivery_date date,
  created_at timestamptz,
  production_items jsonb
)
language sql
stable
security definer
set search_path = public, auth
as $$
  select
    o.id,
    o.order_number,
    o.status,
    o.promised_delivery_date,
    o.created_at,
    coalesce(
      jsonb_agg(
        jsonb_build_object(
          'garment_label', pi.garment_label,
          'stage', pi.stage,
          'updated_at', pi.updated_at,
          'timeline', coalesce((
            select jsonb_agg(jsonb_build_object('stage', e.new_stage, 'created_at', e.created_at) order by e.created_at)
            from public.production_stage_events e
            where e.production_item_id = pi.id
          ), '[]'::jsonb)
        ) order by pi.garment_label
      ) filter (where pi.id is not null),
      '[]'::jsonb
    )
  from public.orders o
  join public.customers c on c.id = o.customer_id
  left join public.production_items pi on pi.order_id = o.id
  where case
          when length(regexp_replace(coalesce(auth.jwt() ->> 'phone', ''), '[^0-9]', '', 'g')) = 10
            then '91' || regexp_replace(coalesce(auth.jwt() ->> 'phone', ''), '[^0-9]', '', 'g')
          else regexp_replace(coalesce(auth.jwt() ->> 'phone', ''), '[^0-9]', '', 'g')
        end
      = case
          when length(regexp_replace(c.whatsapp_number, '[^0-9]', '', 'g')) = 10
            then '91' || regexp_replace(c.whatsapp_number, '[^0-9]', '', 'g')
          else regexp_replace(c.whatsapp_number, '[^0-9]', '', 'g')
        end
  group by o.id
  order by o.created_at desc;
$$;

revoke all on function public.customer_order_tracking() from public, anon;
grant execute on function public.customer_order_tracking() to authenticated;
