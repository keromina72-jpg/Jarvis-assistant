create extension if not exists vector;

create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title text not null,
  due_at timestamptz,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name text not null,
  notes text,
  created_at timestamptz not null default now()
);

alter table public.memories enable row level security;
alter table public.tasks enable row level security;
alter table public.projects enable row level security;

-- Add authenticated-user policies after configuring Supabase Auth.
-- Never expose the service-role key in the browser.
