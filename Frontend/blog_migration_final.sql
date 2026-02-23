-- Final Blog System Migration
-- This script ensures all necessary columns exist for the professional blog system

-- Add missing columns if they don't exist
DO $$ 
BEGIN
    -- Meta tags
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'blog_posts' AND COLUMN_NAME = 'meta_title') THEN
        ALTER TABLE blog_posts ADD COLUMN meta_title TEXT;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'blog_posts' AND COLUMN_NAME = 'meta_description') THEN
        ALTER TABLE blog_posts ADD COLUMN meta_description TEXT;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'blog_posts' AND COLUMN_NAME = 'meta_keywords') THEN
        ALTER TABLE blog_posts ADD COLUMN meta_keywords TEXT;
    END IF;

    -- Content & Meta info
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'blog_posts' AND COLUMN_NAME = 'author_name') THEN
        ALTER TABLE blog_posts ADD COLUMN author_name TEXT;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'blog_posts' AND COLUMN_NAME = 'event_date') THEN
        ALTER TABLE blog_posts ADD COLUMN event_date DATE;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'blog_posts' AND COLUMN_NAME = 'publish_date') THEN
        -- Check if published_at exists to rename it, otherwise add new
        IF EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'blog_posts' AND COLUMN_NAME = 'published_at') THEN
            ALTER TABLE blog_posts RENAME COLUMN published_at TO publish_date;
        ELSE
            ALTER TABLE blog_posts ADD COLUMN publish_date TIMESTAMP WITH TIME ZONE DEFAULT NOW();
        END IF;
    END IF;

    -- Gallery
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'blog_posts' AND COLUMN_NAME = 'gallery_images') THEN
        ALTER TABLE blog_posts ADD COLUMN gallery_images JSONB DEFAULT '[]'::jsonb;
    END IF;
END $$;
