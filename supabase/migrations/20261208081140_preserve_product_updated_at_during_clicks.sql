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
     set clicks = coalesce(clicks, 0) + 1
   where id = p_product_id
     and is_active = true
  returning clicks into new_clicks;

  return new_clicks;
end;
$$;

revoke all on function public.increment_product_clicks(text) from public, anon, authenticated;
grant execute on function public.increment_product_clicks(text) to service_role;
