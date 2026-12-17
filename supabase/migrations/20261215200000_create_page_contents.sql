create table if not exists public.page_contents (
  page_key text primary key check (page_key in ('en', 'tr', 'shared')),
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.page_contents enable row level security;

grant select on public.page_contents to anon, authenticated;
grant select, insert, update, delete on public.page_contents to service_role;

drop policy if exists "Page contents are readable by everyone" on public.page_contents;
create policy "Page contents are readable by everyone"
on public.page_contents
for select
to anon, authenticated
using (true);
