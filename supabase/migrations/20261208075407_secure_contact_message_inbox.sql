create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (char_length(email) between 5 and 254),
  inquiry_type text not null check (inquiry_type in (
    'Book Ad Banner / Sponsored Placement',
    'Submit Amazon / Brand Product Deal',
    'General Shopper Question',
    'Partnership / Affiliate Network'
  )),
  message text not null check (char_length(message) between 10 and 3000),
  status text not null default 'new' check (status in ('new','read','archived')),
  visitor_hash text not null,
  created_at timestamptz not null default now()
);

create index contact_messages_created_at_idx
  on public.contact_messages (created_at desc);
create index contact_messages_visitor_time_idx
  on public.contact_messages (visitor_hash, created_at desc);

alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from anon, authenticated;
grant select, update on table public.contact_messages to authenticated;
grant all on table public.contact_messages to service_role;

create policy "Studio roles can read contact messages"
on public.contact_messages
for select
to authenticated
using ((select private.current_user_role()) = any (array['owner','admin','editor']));

create policy "Owner and admin can update contact messages"
on public.contact_messages
for update
to authenticated
using ((select private.current_user_role()) = any (array['owner','admin']))
with check ((select private.current_user_role()) = any (array['owner','admin']));
