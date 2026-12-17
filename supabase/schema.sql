-- Run in Supabase SQL editor.
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free',
  created_at timestamptz default now()
);
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  name text, email text, company text, source text default 'manual',
  status text not null default 'new', score int default 0, notes text,
  created_at timestamptz default now()
);
create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  lead_id uuid references leads on delete set null,
  title text, transcript jsonb default '[]', summary text, outcome text,
  created_at timestamptz default now()
);
create table if not exists playbooks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  name text not null, guidance text not null, tone text default 'friendly',
  created_at timestamptz default now()
);
create table if not exists usage_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  kind text not null, created_at timestamptz default now()
);
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users, email text, plan text,
  stripe_session_id text unique, amount int, created_at timestamptz default now()
);
create index on leads (user_id, created_at desc);
create index on conversations (user_id, created_at desc);
create index on usage_events (user_id, kind, created_at);

alter table profiles enable row level security;
alter table leads enable row level security;
alter table conversations enable row level security;
alter table playbooks enable row level security;
alter table usage_events enable row level security;
alter table payments enable row level security;

create policy "own profile read" on profiles for select using (auth.uid() = id);
-- plan is NOT updatable by users; only the service role (webhook) changes it.
create policy "own profile update" on profiles for update using (auth.uid() = id) with check (auth.uid() = id and plan = (select plan from profiles where id = auth.uid()));
create policy "own leads" on leads for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own conversations" on conversations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own playbooks" on playbooks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own usage read" on usage_events for select using (auth.uid() = user_id);
create policy "own usage insert" on usage_events for insert with check (auth.uid() = user_id);
create policy "own payments read" on payments for select using (auth.uid() = user_id);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $
begin
  insert into public.profiles (id, email, full_name) values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end $;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Table privileges (RLS still restricts rows)
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;
