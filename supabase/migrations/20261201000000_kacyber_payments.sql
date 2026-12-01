-- Tracks every KaCyber Mobile Money collection started from the website.
-- Only the server (service role) can read or write this table.
create table if not exists public.kacyber_payments (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,            -- our externalReferenceID sent to KaCyber
  kacyber_reference text,                    -- KUG... reference returned by KaCyber
  status text not null default 'pending'     -- pending | paid | failed | expired | review
    check (status in ('pending','paid','failed','expired','review')),
  session_format text not null check (session_format in ('chat','video')),
  amount integer not null check (amount > 0),
  currency text not null default 'UGX',
  customer_name text not null,
  customer_email text,
  msisdn text not null,
  network text not null check (network in ('MTN','AIRTEL')),
  booking_details jsonb not null default '{}'::jsonb,
  failure_note text,
  receipt_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  paid_at timestamptz
);

create index if not exists kacyber_payments_status_idx on public.kacyber_payments (status, created_at desc);
create index if not exists kacyber_payments_msisdn_idx on public.kacyber_payments (msisdn, created_at desc);

alter table public.kacyber_payments enable row level security;
-- No policies on purpose: anonymous and signed-in users cannot read or change payments.
-- The Supabase functions use the service role, which bypasses row level security.
