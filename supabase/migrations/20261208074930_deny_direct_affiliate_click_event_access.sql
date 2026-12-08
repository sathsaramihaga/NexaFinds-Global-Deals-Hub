create policy "No direct public access to affiliate click events"
on public.affiliate_click_events
for all
to anon, authenticated
using (false)
with check (false);
