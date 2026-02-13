-- FIX: Ensure Volunteers, Messages, and Internships tables allow public insertion and Admin management
-- Run this in the Supabase SQL Editor

-- ==========================================
-- 1. VOLUNTEERS TABLE
-- ==========================================

-- Ensure table exists
create table if not exists public.volunteers (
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

-- Enable RLS
alter table public.volunteers enable row level security;

-- Policy: Public can register (Insert)
drop policy if exists "Public can register as volunteer" on public.volunteers;
create policy "Public can register as volunteer" 
on public.volunteers for insert 
with check (true);

-- Policy: Admins can view (Select)
drop policy if exists "Admins can view volunteers" on public.volunteers;
create policy "Admins can view volunteers" 
on public.volunteers for select 
using (auth.role() = 'authenticated');

-- Policy: Admins can update status
drop policy if exists "Admins can update volunteers" on public.volunteers;
create policy "Admins can update volunteers" 
on public.volunteers for update 
using (auth.role() = 'authenticated');

-- Policy: Admins can delete
drop policy if exists "Admins can delete volunteers" on public.volunteers;
create policy "Admins can delete volunteers" 
on public.volunteers for delete 
using (auth.role() = 'authenticated');


-- ==========================================
-- 2. MESSAGES TABLE
-- ==========================================

-- Ensure table exists
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  read boolean default false
);

-- Enable RLS
alter table public.messages enable row level security;

-- Policy: Public can send messages (Insert)
drop policy if exists "Public can send messages" on public.messages;
create policy "Public can send messages" 
on public.messages for insert 
with check (true);

-- Policy: Admins can view (Select)
drop policy if exists "Admins can view messages" on public.messages;
create policy "Admins can view messages" 
on public.messages for select 
using (auth.role() = 'authenticated');

-- Policy: Admins can update (mark as read)
drop policy if exists "Admins can update messages" on public.messages;
create policy "Admins can update messages" 
on public.messages for update 
using (auth.role() = 'authenticated');

-- Policy: Admins can delete
drop policy if exists "Admins can delete messages" on public.messages;
create policy "Admins can delete messages" 
on public.messages for delete 
using (auth.role() = 'authenticated');


-- ==========================================
-- 3. INTERNSHIPS TABLE (NEW)
-- ==========================================

-- Ensure table exists
create table if not exists public.internships (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  college text not null,
  role text not null,
  cover_letter text not null,
  status text not null default 'pending'
);

-- Enable RLS
alter table public.internships enable row level security;

-- Policy: Public can apply (Insert)
drop policy if exists "Public can apply for internship" on public.internships;
create policy "Public can apply for internship" 
on public.internships for insert 
with check (true);

-- Policy: Admins can view (Select)
drop policy if exists "Admins can view internships" on public.internships;
create policy "Admins can view internships" 
on public.internships for select 
using (auth.role() = 'authenticated');

-- Policy: Admins can delete
drop policy if exists "Admins can delete internships" on public.internships;
create policy "Admins can delete internships" 
on public.internships for delete 
using (auth.role() = 'authenticated');
