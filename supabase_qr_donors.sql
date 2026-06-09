-- Create the qr_donors table for the Donor Scanner system
CREATE TABLE IF NOT EXISTS public.qr_donors (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone_number TEXT NOT NULL,
    address TEXT,
    profession TEXT,
    donation_type TEXT NOT NULL CHECK (donation_type IN ('clothes', 'money')),
    clothes_quantity INTEGER,
    clothes_description TEXT,
    money_amount NUMERIC,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Set up Row Level Security (RLS)
-- ALlow anonymous insert (for registration form)
ALTER TABLE public.qr_donors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous insert on qr_donors"
ON public.qr_donors
FOR INSERT
TO anon
WITH CHECK (true);

-- Allow anonymous select (for scanner profile viewing)
CREATE POLICY "Allow anonymous select on qr_donors"
ON public.qr_donors
FOR SELECT
TO anon
USING (true);

-- Allow admin management
CREATE POLICY "Allow all actions for authenticated users"
ON public.qr_donors
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);
