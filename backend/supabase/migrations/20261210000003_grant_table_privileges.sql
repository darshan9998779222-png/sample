-- Grant table privileges to Supabase API roles
grant usage on schema public to anon, authenticated, service_role;

grant select on table public.projects to anon, authenticated;
grant all on table public.projects to service_role;

grant all on table public.inquiries to service_role;
grant all on table public.inquiry_rate_limits to service_role;

