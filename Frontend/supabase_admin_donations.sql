-- Create donations table
create table public.donations (
    id uuid primary key default gen_random_uuid(),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    donor_name text,
    donor_email text,
    donor_phone text,
    amount numeric not null,
    currency text default 'INR',
    payment_id text,
    order_id text,
    status text default 'pending', -- 'success', 'failed', 'pending'
    payment_method text
);

-- Enable Row Level Security (RLS)
alter table public.donations enable row level security;

-- Policy: Admin read access
create policy "Admins can view donations"
on public.donations for select
using (auth.role() = 'authenticated');

-- Policy: Service role (Edge Function) insert access
-- Note: Service role bypasses RLS, but if using anon client, we need an insert policy
create policy "Public/Anon can insert donations"
on public.donations for insert
with check (true);
