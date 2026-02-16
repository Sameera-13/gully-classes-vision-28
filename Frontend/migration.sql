-- Create the team-photos bucket if it doesn't exist
-- Storage buckets are usually created via API or Dashboard, but you can use this SQL if pg_net is enabled or similar extensions, otherwise use the dashboard.
-- Better to use the Dashboard for Storage.

-- Create team_members table
CREATE TABLE IF NOT EXISTS team_members (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT,
  category TEXT CHECK (category IN ('director', 'advisory', 'core', 'volunteer', 'young')),
  region TEXT CHECK (region IN ('mumbai', 'rajasthan')),
  team_type TEXT, -- Advisory / Mumbai / Rajasthan
  image_url TEXT,
  photo_url TEXT,
  bio TEXT,
  social_linkedin TEXT,
  social_twitter TEXT,
  social_instagram TEXT,
  social_facebook TEXT,
  "order" INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Allow public read access (essential for the website to load data)
CREATE POLICY "Allow public read access"
  ON team_members FOR SELECT
  USING ( true );

-- OPTIONAL: Allow anonymous inserts/updates for the migration script to work
-- Run this, run the migration script, then DROP these policies.
CREATE POLICY "Allow anon insert"
  ON team_members FOR INSERT
  WITH CHECK ( true );

CREATE POLICY "Allow anon update"
  ON team_members FOR UPDATE
  USING ( true );

-- Setup Storage Policies
-- You need to go to Storage > Policies in Supabase Dashboard.
-- Bucket: team-photos
-- Policy: "Give public access to files" -> SELECT (CHECK logic: bucket_id = 'team-photos')
-- Policy: "Allow uploads" -> INSERT (CHECK logic: bucket_id = 'team-photos') (You might want to restrict this to authenticated users after migration)
