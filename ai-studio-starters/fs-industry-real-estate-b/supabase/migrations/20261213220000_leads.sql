-- Requests captured by the website (estimates, bookings, consultations, callbacks).
-- Apply in AI Studio Cloud (Supabase). The app reads and writes this table only from
-- server functions with the service-role key, so the browser never touches it directly.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null,                 -- e.g. estimate, booking, consultation, callback
  pipeline text not null default 'sales', -- lets one business keep separate lists (sales vs service)
  name text not null,
  email text,
  phone text,
  message text,
  details jsonb not null default '{}'::jsonb,
  photos jsonb not null default '[]'::jsonb,
  status text not null default 'new',
  follow_up_at timestamptz,
  notes text,
  source text,
  crm_contact_id text
);
create index if not exists leads_created_idx on public.leads (created_at desc);
alter table public.leads enable row level security;
-- No policies on purpose: anon and authenticated users cannot read or write.
