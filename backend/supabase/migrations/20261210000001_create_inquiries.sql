-- Kaya: Inquiries and Rate-Limiting Schema
-- Run via Supabase CLI (`supabase db push`) or Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  company text not null check (char_length(trim(company)) between 1 and 160),
  work_email text not null check (
    char_length(trim(work_email)) between 3 and 254
    and work_email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'
  ),
  phone text check (phone is null or char_length(phone) <= 40),
  product_of_interest text not null check (
    product_of_interest in (
      'tyre-pyrolysis-oil',
      'recovered-carbon-black',
      'both',
      'general'
    )
  ),
  estimated_quantity text check (estimated_quantity is null or char_length(estimated_quantity) <= 120),
  delivery_location text check (delivery_location is null or char_length(delivery_location) <= 160),
  message text check (message is null or char_length(message) <= 2000),
  consent boolean not null default false check (consent = true),
  submitted_at timestamptz not null default now()
);

create index if not exists idx_inquiries_submitted_at
  on public.inquiries (submitted_at desc);

create index if not exists idx_inquiries_product
  on public.inquiries (product_of_interest);

create index if not exists idx_inquiries_work_email
  on public.inquiries (lower(work_email));

-- Enable Row Level Security: deny all direct public (anon) read/write/update/delete.
-- Public submissions are handled exclusively by the `submit-inquiry` Edge Function
-- using the server-only service-role key.
alter table public.inquiries enable row level security;

-- Authenticated staff policy example (uncomment and customize role/claim if adding an admin UI):
-- create policy "Authenticated staff can view inquiries"
--   on public.inquiries
--   for select
--   to authenticated
--   using ((auth.jwt() ->> 'role') = 'kaya_staff');

-- Lightweight rate-limit tracking table (accessed only by service-role in Edge Function)
create table if not exists public.inquiry_rate_limits (
  ip_hash text not null,
  window_start timestamptz not null default now(),
  request_count integer not null default 1,
  primary key (ip_hash)
);

alter table public.inquiry_rate_limits enable row level security;

