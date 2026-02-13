-- 1. Add missing columns to match the Frontend code
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'team_members' AND column_name = 'photo_url') THEN
        ALTER TABLE public.team_members ADD COLUMN photo_url text;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'team_members' AND column_name = 'team_type') THEN
        ALTER TABLE public.team_members ADD COLUMN team_type text;
    END IF;
END $$;

-- 2. TEMPORARILY PERMIT ANONYMOUS MIGRATION
-- The migration script runs as a "guest" (anon), so it needs permission to Insert/Update.
-- You can run this, let the script finish, and then delete these policies if you want strict security.

-- Allow the script to insert/update team members
CREATE POLICY "Migration: Anon Insert Members" ON public.team_members FOR INSERT WITH CHECK (true);
CREATE POLICY "Migration: Anon Update Members" ON public.team_members FOR UPDATE USING (true);
CREATE POLICY "Migration: Anon Select Members" ON public.team_members FOR SELECT USING (true);

-- Allow the script to upload photos to storage (bucket 'team-photos')
-- Note: 'storage.objects' is the system table for Supabase Storage
CREATE POLICY "Migration: Anon Upload Photos" ON storage.objects FOR INSERT 
WITH CHECK ( bucket_id = 'team-photos' );

CREATE POLICY "Migration: Anon Update Photos" ON storage.objects FOR UPDATE 
USING ( bucket_id = 'team-photos' );

CREATE POLICY "Migration: Anon Select Photos" ON storage.objects FOR SELECT 
USING ( bucket_id = 'team-photos' );