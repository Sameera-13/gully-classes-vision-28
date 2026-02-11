
-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- Create team_members table
create table public.team_members (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  role text not null,
  category text not null, -- 'director', 'advisory', 'core', 'volunteer', 'young'
  region text not null default 'mumbai', -- 'mumbai', 'rajasthan'
  image_url text,
  bio text,
  social_linkedin text,
  social_twitter text,
  social_instagram text,
  social_facebook text,
  "order" integer default 0
);

-- Enable Row Level Security (RLS)
alter table public.team_members enable row level security;

-- Policy: Anyone can view team members
create policy "Public can view team members" 
on public.team_members for select 
using (true);

-- Policy: Only authenticated users can insert, update, delete
create policy "Authenticated users can manage team members" 
on public.team_members for all 
using (auth.role() = 'authenticated');

-- Create storage bucket for team photos if not exists
insert into storage.buckets (id, name, public) 
values ('team-photos', 'team-photos', true)
on conflict (id) do nothing;

-- Storage Policy: Public can view images
create policy "Public Access" 
on storage.objects for select 
using ( bucket_id = 'team-photos' );

-- Storage Policy: Authenticated users can upload
create policy "Authenticated Upload" 
on storage.objects for insert 
with check ( bucket_id = 'team-photos' and auth.role() = 'authenticated' );
