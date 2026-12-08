create table public.affiliate_click_events (
  id bigint generated always as identity primary key,
  product_id text not null references public.products(id) on delete cascade,
  store text not null default '',
  visitor_hash text not null,
  created_at timestamptz not null default now()
);

create index affiliate_click_events_visitor_time_idx
  on public.affiliate_click_events (visitor_hash, created_at desc);

create index affiliate_click_events_product_time_idx
  on public.affiliate_click_events (product_id, created_at desc);

alter table public.affiliate_click_events enable row level security;
revoke all on table public.affiliate_click_events from anon, authenticated;
grant all on table public.affiliate_click_events to service_role;

create policy "No direct public access to affiliate click events"
on public.affiliate_click_events
for all
to anon, authenticated
using (false)
with check (false);

create or replace function public.increment_product_clicks(p_product_id text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  new_clicks bigint;
begin
  update public.products
     set clicks = coalesce(clicks, 0) + 1,
         updated_at = now()
   where id = p_product_id
     and is_active = true
  returning clicks into new_clicks;

  return new_clicks;
end;
$$;

revoke all on function public.increment_product_clicks(text) from public, anon, authenticated;
grant execute on function public.increment_product_clicks(text) to service_role;
