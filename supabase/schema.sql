-- Kit Checkout Log schema
-- Run this in the Supabase SQL editor (Project > SQL Editor > New query).

create table if not exists items (
  id uuid primary key default gen_random_uuid(),
  item_name text not null,
  category text,
  condition_notes text,
  status text not null default 'available' check (status in ('available', 'checked_out')),
  borrower_name text,
  checkout_date date,
  checkout_condition text,
  return_date date,
  return_condition text,
  created_at timestamptz not null default now()
);

-- Row Level Security: this is an internal staff tool with no login,
-- so the anon key is used directly from the browser. We enable RLS
-- and add permissive policies scoped to this table only.
alter table items enable row level security;

create policy "Allow anon read" on items
  for select using (true);

create policy "Allow anon insert" on items
  for insert with check (true);

create policy "Allow anon update" on items
  for update using (true);
