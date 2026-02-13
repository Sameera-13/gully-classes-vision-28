-- Create volunteers table
create table public.volunteers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  interest text not null, 
  message text,
  status text not null default 'pending'
);

-- Enable Row Level Security (RLS)
alter table public.volunteers enable row level security;

-- Policy: Anyone can insert (register)
create policy "Public can register as volunteer" 
on public.volunteers for insert 
with check (true);

-- Policy: Only authenticated users (admins) can view
create policy "Admins can view volunteers" 
on public.volunteers for select 
using (auth.role() = 'authenticated');

-- Policy: Only authenticated users (admins) can update status
create policy "Admins can update volunteers" 
on public.volunteers for update 
using (auth.role() = 'authenticated');

-- Policy: Only authenticated users (admins) can delete
create policy "Admins can delete volunteers" 
on public.volunteers for delete 
using (auth.role() = 'authenticated');
