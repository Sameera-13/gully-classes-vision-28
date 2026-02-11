-- 1. Create Volunteers Table
create table if not exists public.volunteers (
    id uuid primary key default gen_random_uuid(),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    first_name text not null,
    last_name text not null,
    email text not null,
    phone text not null,
    interest text not null,
    message text,
    status text default 'pending'
);

-- 2. Create Donations Table
create table if not exists public.donations (
    id uuid primary key default gen_random_uuid(),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    donor_name text,
    donor_email text,
    donor_phone text,
    amount numeric not null,
    currency text default 'INR',
    payment_id text,
    order_id text,
    status text default 'pending',
    payment_method text
);

-- 3. Enable Security (RLS)
alter table public.volunteers enable row level security;
alter table public.donations enable row level security;

-- 4. Allow Public Registration (Insert)
create policy "Public can register as volunteer" 
on public.volunteers for insert 
with check (true);

create policy "Public/Anon can insert donations"
on public.donations for insert
with check (true);

-- 5. Allow Admin Access (View/Edit)
create policy "Admins can view volunteers" 
on public.volunteers for select 
using (auth.role() = 'authenticated');

create policy "Admins can update volunteers" 
on public.volunteers for update
using (auth.role() = 'authenticated');

create policy "Admins can delete volunteers" 
on public.volunteers for delete
using (auth.role() = 'authenticated');

create policy "Admins can view donations"
on public.donations for select
using (auth.role() = 'authenticated');
