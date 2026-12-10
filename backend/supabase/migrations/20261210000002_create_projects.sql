-- Kaya: Projects Schema
-- Run via Supabase CLI (`supabase db push`) or Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) between 1 and 140),
  category text not null check (char_length(trim(category)) between 1 and 80),
  location text check (location is null or char_length(location) <= 120),
  capacity text check (capacity is null or char_length(capacity) <= 120),
  status text not null default 'active' check (status in ('active', 'completed', 'planned')),
  summary text not null check (char_length(trim(summary)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists idx_projects_created_at
  on public.projects (created_at desc);

create index if not exists idx_projects_status
  on public.projects (status);

-- Enable Row Level Security:
-- Visitors can read projects publicly without signing in.
-- Additions and removals are handled exclusively by the `manage-projects` Edge Function
-- using the server-only service-role key and ADMIN_SECRET.
alter table public.projects enable row level security;

create policy "Public can view projects"
  on public.projects
  for select
  to anon, authenticated
  using (true);

