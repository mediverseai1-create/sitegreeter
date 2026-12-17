-- Run once in the Supabase SQL editor (safe to re-run).
alter table profiles add column if not exists widget_key text unique default replace(gen_random_uuid()::text, '-', '');
update profiles set widget_key = replace(gen_random_uuid()::text, '-', '') where widget_key is null;

alter table conversations add column if not exists session_id text;
alter table conversations add column if not exists source text default 'dashboard';
create unique index if not exists conversations_session_uidx on conversations (session_id) where session_id is not null;

create table if not exists offers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  name text not null, headline text not null, body text, url text not null,
  match_path text not null default '*', active boolean not null default true,
  impressions int not null default 0, clicks int not null default 0,
  created_at timestamptz default now()
);
create table if not exists availability (
  user_id uuid primary key references auth.users on delete cascade,
  days int[] not null default '{1,2,3,4,5}', start_hour int not null default 9, end_hour int not null default 17,
  slot_minutes int not null default 30, utc_offset_hours numeric not null default 0
);
create table if not exists meetings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  lead_id uuid references leads on delete set null,
  name text not null, email text not null, starts_at timestamptz not null,
  status text not null default 'booked', created_at timestamptz default now(),
  unique (user_id, starts_at)
);
create table if not exists emails (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  lead_id uuid references leads on delete set null,
  to_email text not null, subject text not null, body text not null,
  status text not null default 'draft', error text, sent_at timestamptz, created_at timestamptz default now()
);
create index if not exists offers_user_idx on offers (user_id);
create index if not exists meetings_user_idx on meetings (user_id, starts_at);
create index if not exists emails_user_idx on emails (user_id, created_at desc);

alter table offers enable row level security;
alter table availability enable row level security;
alter table meetings enable row level security;
alter table emails enable row level security;
drop policy if exists "own offers" on offers; create policy "own offers" on offers for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "own availability" on availability; create policy "own availability" on availability for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "own meetings" on meetings; create policy "own meetings" on meetings for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "own emails" on emails; create policy "own emails" on emails for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update, delete on all tables in schema public to authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;
