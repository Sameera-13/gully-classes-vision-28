-- Safely create donations table if it doesn't exist
create table if not exists public.donations (
    id uuid default gen_random_uuid() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    amount numeric not null,
    donor_name text,
    donor_email text,
    donor_phone text,
    donor_address text,
    donor_pan text,
    payment_id text,
    order_id text,
    status text default 'pending',
    payment_method text,
    is_zakat boolean default false,
    currency text default 'INR',
    notes jsonb
);

-- Safely add columns if they don't exist (Idempotent updates)
do $$
begin
    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'payment_id') then
        alter table public.donations add column payment_id text;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'order_id') then
        alter table public.donations add column order_id text;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'payment_method') then
        alter table public.donations add column payment_method text;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'donor_name') then
        alter table public.donations add column donor_name text;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'donor_email') then
        alter table public.donations add column donor_email text;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'is_zakat') then
        alter table public.donations add column is_zakat boolean default false;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'notes') then
        alter table public.donations add column notes jsonb;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'donor_phone') then
        alter table public.donations add column donor_phone text;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'donor_address') then
        alter table public.donations add column donor_address text;
    end if;

    if not exists (select 1 from information_schema.columns where table_name = 'donations' and column_name = 'donor_pan') then
        alter table public.donations add column donor_pan text;
    end if;

    -- Refresh schema cache
    NOTIFY pgrst, 'reload config';
end $$;

-- Enable Row Level Security (RLS)
alter table public.donations enable row level security;

-- Create policies (drop first to ensure no conflict or just create if not exists)
drop policy if exists "Enable insert for all users" on public.donations;
create policy "Enable insert for all users" on public.donations for insert with check (true);

drop policy if exists "Enable read access for all users" on public.donations;
create policy "Enable read access for all users" on public.donations for select using (true);

-- Safely enable Realtime
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'donations') then
    alter publication supabase_realtime add table public.donations;
  end if;
end $$;
