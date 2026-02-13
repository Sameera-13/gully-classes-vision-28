-- ==============================================================================
-- FINAL SETUP SCRIPT
-- This script sets up all necessary tables and security policies for the Admin Panel.
-- RUN THIS IN SUPABASE SQL EDITOR.
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. PROFILES (Admin Access)
-- ------------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  website text,
  role text default 'user' -- 'admin' or 'user'
);
alter table public.profiles enable row level security;

-- Policy: Allow everyone to read profiles (needed for checking roles)
drop policy if exists "Public profiles are viewable by everyone" on public.profiles;
create policy "Public profiles are viewable by everyone" 
on public.profiles for select using (true);

-- Policy: Users can insert their own profile
drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile" 
on public.profiles for insert with check (auth.uid() = id);

-- Policy: Users can update own profile
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" 
on public.profiles for update using (auth.uid() = id);

-- ------------------------------------------------------------------------------
-- 2. VOLUNTEERS
-- ------------------------------------------------------------------------------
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
alter table public.volunteers enable row level security;

-- Public can Insert (Apply)
drop policy if exists "Public can register as volunteer" on public.volunteers;
create policy "Public can register as volunteer" on public.volunteers for insert with check (true);

-- Admins (Authenticated) can View/Update/Delete
drop policy if exists "Admins can manage volunteers" on public.volunteers;
create policy "Admins can manage volunteers" on public.volunteers for all using (auth.role() = 'authenticated');


-- ------------------------------------------------------------------------------
-- 3. INTERNSHIPS
-- ------------------------------------------------------------------------------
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
alter table public.internships enable row level security;

-- Public can Insert (Apply)
drop policy if exists "Public can apply for internship" on public.internships;
create policy "Public can apply for internship" on public.internships for insert with check (true);

-- Admins can Manage
drop policy if exists "Admins can manage internships" on public.internships;
create policy "Admins can manage internships" on public.internships for all using (auth.role() = 'authenticated');


-- ------------------------------------------------------------------------------
-- 4. MESSAGES (Contact Form)
-- ------------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  read boolean default false
);
alter table public.messages enable row level security;

-- Public can Insert (Send)
drop policy if exists "Public can send messages" on public.messages;
create policy "Public can send messages" on public.messages for insert with check (true);

-- Admins can Manage
drop policy if exists "Admins can manage messages" on public.messages;
create policy "Admins can manage messages" on public.messages for all using (auth.role() = 'authenticated');


-- ------------------------------------------------------------------------------
-- 5. EVENTS
-- ------------------------------------------------------------------------------
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  date timestamp with time zone not null,
  location text,
  description text,
  image_url text,
  status text default 'upcoming'
);
alter table public.events enable row level security;

-- Public can View
drop policy if exists "Events are viewable by everyone" on public.events;
create policy "Events are viewable by everyone" on public.events for select using (true);

-- Admins can Manage (Insert/Update/Delete)
drop policy if exists "Admins can manage events" on public.events;
create policy "Admins can manage events" on public.events for all using (auth.role() = 'authenticated');


-- ------------------------------------------------------------------------------
-- 6. GALLERY ITEMS
-- ------------------------------------------------------------------------------
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  image_url text not null,
  caption text,
  category text not null
);
alter table public.gallery_items enable row level security;

-- Public can View
drop policy if exists "Gallery is viewable by everyone" on public.gallery_items;
create policy "Gallery is viewable by everyone" on public.gallery_items for select using (true);

-- Admins can Manage
drop policy if exists "Admins can manage gallery" on public.gallery_items;
create policy "Admins can manage gallery" on public.gallery_items for all using (auth.role() = 'authenticated');


-- ------------------------------------------------------------------------------
-- 7. TEAM MEMBERS
-- ------------------------------------------------------------------------------
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  role text not null,
  category text not null,
  region text not null,
  image_url text,
  bio text,
  social_linkedin text,
  social_twitter text,
  social_instagram text,
  social_facebook text,
  "order" integer default 0
);
alter table public.team_members enable row level security;

-- Public can View
drop policy if exists "Team is viewable by everyone" on public.team_members;
create policy "Team is viewable by everyone" on public.team_members for select using (true);

-- Admins can Manage
drop policy if exists "Admins can manage team" on public.team_members;
create policy "Admins can manage team" on public.team_members for all using (auth.role() = 'authenticated');


-- ------------------------------------------------------------------------------
-- 8. DONATIONS (History)
-- ------------------------------------------------------------------------------
create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  donor_name text,
  donor_email text,
  amount numeric not null,
  currency text default 'INR',
  status text default 'pending',
  payment_method text,
  order_id text -- For linking usually
);
alter table public.donations enable row level security;

-- Public can Insert (System inserts usually, but let's allow public for verify flow)
drop policy if exists "Public can insert donations" on public.donations;
create policy "Public can insert donations" on public.donations for insert with check (true);

-- Admins can Manage
drop policy if exists "Admins can manage donations" on public.donations;
create policy "Admins can manage donations" on public.donations for all using (auth.role() = 'authenticated');


-- ------------------------------------------------------------------------------
-- 9. STORAGE BUCKETS (Attempt to create)
-- ------------------------------------------------------------------------------
-- Note: Creating buckets via SQL requires superuser/extension privileges usually.
-- This block attempts to insert into known storage schema if valid.
-- If this fails, please Create Buckets 'app-content' and 'team-photos' manually in Dashboard > Storage.

insert into storage.buckets (id, name, public) 
values ('app-content', 'app-content', true) 
on conflict (id) do nothing;

insert into storage.buckets (id, name, public) 
values ('team-photos', 'team-photos', true) 
on conflict (id) do nothing;

-- Storage Policies (Allow Public Read, Admin Write)
-- Note: These policies depend on storage schema being accessible. 

-- app-content policies
create policy "Public Access app-content" on storage.objects for select using ( bucket_id = 'app-content' );
create policy "Admin Insert app-content" on storage.objects for insert with check ( bucket_id = 'app-content' and auth.role() = 'authenticated' );
create policy "Admin Delete app-content" on storage.objects for delete using ( bucket_id = 'app-content' and auth.role() = 'authenticated' );

-- team-photos policies
create policy "Public Access team-photos" on storage.objects for select using ( bucket_id = 'team-photos' );
create policy "Admin Insert team-photos" on storage.objects for insert with check ( bucket_id = 'team-photos' and auth.role() = 'authenticated' );
create policy "Admin Delete team-photos" on storage.objects for delete using ( bucket_id = 'team-photos' and auth.role() = 'authenticated' );
