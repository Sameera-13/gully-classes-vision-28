-- Add supporting columns for Zakat Tracker to donations table
alter table public.donations 
add column if not exists is_anonymous boolean default false,
add column if not exists type text default 'general', -- 'zakat', 'general', 'sadqah'
add column if not exists message text;

-- Create an index for faster filtering by type and status
create index if not exists donations_type_status_idx on public.donations (type, status);

-- Update RLS policies to ensure public read access for approved donations (for the tracker feed)
-- We need a policy that allows anyone to read 'approved' or 'success' donations for the public feed
create policy "Public can view approved donations"
on public.donations for select
using (status = 'success' or status = 'approved');
