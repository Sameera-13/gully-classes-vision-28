
-- Add display_order column if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'team_members' AND column_name = 'display_order') THEN
        ALTER TABLE public.team_members ADD COLUMN display_order integer DEFAULT 0;
    END IF;
    -- Ensure team_type exists
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'team_members' AND column_name = 'team_type') THEN
        ALTER TABLE public.team_members ADD COLUMN team_type text;
    END IF;
    -- Ensure photo_url exists
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'team_members' AND column_name = 'photo_url') THEN
        ALTER TABLE public.team_members ADD COLUMN photo_url text;
    END IF;
END $$;
