-- =============================================================================
-- FIX: Add all columns required by the payment Edge Function
-- Safe to run multiple times (uses IF NOT EXISTS)
-- Run this in Supabase Dashboard → SQL Editor
-- =============================================================================

-- Columns from create_donations_table.sql that FINAL_SETUP.sql missed
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS payment_id text;
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS donor_phone text;
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS donor_address text;
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS donor_pan text;
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS is_zakat boolean DEFAULT false;
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS notes jsonb;

-- Columns from supabase_db_update.sql
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS purpose text;
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS subtype text;

-- Columns from update_donations_for_tracker.sql and add_source_to_donations.sql
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS is_anonymous boolean DEFAULT false;
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS type text DEFAULT 'general';
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS message text;
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS source text DEFAULT 'website';

-- Refresh PostgREST schema cache so the API recognizes new columns immediately
NOTIFY pgrst, 'reload config';

-- =============================================================================
-- VERIFY: Run this after to confirm all columns exist
-- =============================================================================
-- SELECT column_name, data_type, is_nullable, column_default
-- FROM information_schema.columns
-- WHERE table_schema = 'public' AND table_name = 'donations'
-- ORDER BY ordinal_position;
