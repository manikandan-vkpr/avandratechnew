-- Run this in your Supabase project's SQL Editor to create the enquiries table.

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  service text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security so public browser clients cannot read or query customer enquiries.
-- The Vercel serverless function (/api/contact) uses SUPABASE_SERVICE_ROLE_KEY server-side,
-- which securely bypasses RLS for inserting new enquiries.
alter table public.enquiries enable row level security;

create index if not exists idx_enquiries_created_at
  on public.enquiries (created_at desc);
