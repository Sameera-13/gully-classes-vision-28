-- Create messages table
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  read boolean default false
);

-- Enable Row Level Security (RLS)
alter table public.messages enable row level security;

-- Policy: Anyone can insert (send message)
create policy "Public can send messages" 
on public.messages for insert 
with check (true);

-- Policy: Only authenticated users (admins) can view
create policy "Admins can view messages" 
on public.messages for select 
using (auth.role() = 'authenticated');

-- Policy: Only authenticated users (admins) can update (mark as read)
create policy "Admins can update messages" 
on public.messages for update 
using (auth.role() = 'authenticated');

-- Policy: Only authenticated users (admins) can delete
create policy "Admins can delete messages" 
on public.messages for delete 
using (auth.role() = 'authenticated');
