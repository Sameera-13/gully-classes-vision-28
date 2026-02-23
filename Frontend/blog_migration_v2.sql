-- Add new columns for the advanced blog system
ALTER TABLE blog_posts 
ADD COLUMN IF NOT EXISTS author_name TEXT,
ADD COLUMN IF NOT EXISTS event_date DATE,
ADD COLUMN IF NOT EXISTS meta_keywords TEXT,
ADD COLUMN IF NOT EXISTS gallery_images JSONB DEFAULT '[]'::jsonb;

-- Ensure schema matches exactly what the user wants
-- author_id is already there, but author_name is for manual entry as requested
-- publish_date is usually handled by published_at, but I'll make sure it's clear
ALTER TABLE blog_posts RENAME COLUMN published_at TO publish_date;
