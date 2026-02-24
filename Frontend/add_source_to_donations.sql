-- Migration to add source column to donations table
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS source text DEFAULT 'website';
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS message text;
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS type text DEFAULT 'general';

-- Ensure real-time is enabled for the table (idempotent)
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'donations') then
    alter publication supabase_realtime add table public.donations;
  end if;
end $$;
