create table boards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
alter table boards enable row level security;
create policy "own boards" on boards for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
