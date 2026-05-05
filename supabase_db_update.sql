-- Add purpose and subtype columns to the donations table for better tracking
-- Run this in your Supabase SQL Editor

ALTER TABLE public.donations 
ADD COLUMN IF NOT EXISTS purpose TEXT;

ALTER TABLE public.donations 
ADD COLUMN IF NOT EXISTS subtype TEXT;

-- Update existing records based on is_zakat boolean
UPDATE public.donations 
SET purpose = 'Zakat' 
WHERE is_zakat = true AND purpose IS NULL;

UPDATE public.donations 
SET purpose = 'General' 
WHERE is_zakat = false AND purpose IS NULL;

-- Optional: Add a comment to the columns for documentation
COMMENT ON COLUMN public.donations.purpose IS 'The main category of donation: General, Zakat, or Sadqah';
COMMENT ON COLUMN public.donations.subtype IS 'Specific sub-category, e.g., Nafl or Wajib for Sadqah';
