-- Riwaq demo: shared state so every device sees the same demo.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.

create table if not exists public.demo_state (
  id text primary key,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.demo_state enable row level security;

-- Demo data only: anyone with the public key may read and write it.
drop policy if exists "demo read" on public.demo_state;
drop policy if exists "demo insert" on public.demo_state;
drop policy if exists "demo update" on public.demo_state;
create policy "demo read" on public.demo_state for select using (true);
create policy "demo insert" on public.demo_state for insert with check (true);
create policy "demo update" on public.demo_state for update using (true) with check (true);

-- Live updates to every open screen.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'demo_state'
  ) then
    alter publication supabase_realtime add table public.demo_state;
  end if;
end $$;
