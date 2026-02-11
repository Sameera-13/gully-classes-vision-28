
-- Create Events table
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

-- Create Gallery table
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  image_url text not null,
  caption text,
  category text default 'general'
);

-- Create Messages table (for contact form)
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  subject text,
  message text not null,
  read boolean default false
);

-- Enable RLS
alter table public.events enable row level security;
alter table public.gallery_items enable row level security;
alter table public.messages enable row level security;

-- Policies for Events
-- INSERT policies must use 'WITH CHECK', not 'USING'
create policy "Public can view events" on public.events for select using (true);
create policy "Admins can insert events" on public.events for insert with check (public.is_admin());
create policy "Admins can update events" on public.events for update using (public.is_admin());
create policy "Admins can delete events" on public.events for delete using (public.is_admin());

-- Policies for Gallery
create policy "Public can view gallery" on public.gallery_items for select using (true);
create policy "Admins can insert gallery" on public.gallery_items for insert with check (public.is_admin());
create policy "Admins can update gallery" on public.gallery_items for update using (public.is_admin());
create policy "Admins can delete gallery" on public.gallery_items for delete using (public.is_admin());

-- Policies for Messages
create policy "Public can insert messages" on public.messages for insert with check (true);
create policy "Admins can view messages" on public.messages for select using (public.is_admin());
create policy "Admins can update messages" on public.messages for update using (public.is_admin());
create policy "Admins can delete messages" on public.messages for delete using (public.is_admin());

-- Storage Bucket for Gallery and Events
-- (We use the same 'app-content' bucket for simplicity if it doesn't exist, or just insert it)
insert into storage.buckets (id, name, public) 
values ('app-content', 'app-content', true)
on conflict (id) do nothing;

-- Storage Policies
-- CAREFUL: Drop existing policies if they exist to avoid conflict errors when re-running
drop policy if exists "Public content is publicly accessible" on storage.objects;
drop policy if exists "Admins can upload content" on storage.objects;
drop policy if exists "Admins can update content" on storage.objects;
drop policy if exists "Admins can delete content" on storage.objects;

create policy "Public content is publicly accessible" 
on storage.objects for select 
using ( bucket_id = 'app-content' );

create policy "Admins can upload content" 
on storage.objects for insert 
with check ( bucket_id = 'app-content' and public.is_admin() );

create policy "Admins can update content" 
on storage.objects for update
using ( bucket_id = 'app-content' and public.is_admin() );

create policy "Admins can delete content" 
on storage.objects for delete
using ( bucket_id = 'app-content' and public.is_admin() );
