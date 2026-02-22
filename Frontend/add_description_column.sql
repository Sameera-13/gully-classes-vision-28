
-- Run this in your Supabase SQL Editor to support the new Gallery fields
ALTER TABLE public.gallery_items ADD COLUMN IF NOT EXISTS description TEXT;
