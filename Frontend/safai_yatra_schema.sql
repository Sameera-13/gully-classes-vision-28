-- Create Safai Yatra Registrations Table
CREATE TABLE IF NOT EXISTS public.safai_yatra_registrations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    location TEXT NOT NULL,
    day INTEGER,
    message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.safai_yatra_registrations ENABLE ROW LEVEL SECURITY;

-- Allow Public Inserts (For Volunteer Registration)
CREATE POLICY "Allow public insert for registrations" 
ON public.safai_yatra_registrations 
FOR INSERT 
WITH CHECK (true);

-- Allow Admins to View/Delete All (If profile role is admin)
-- Note: This assumes you have a 'profiles' table with a 'role' column.
-- If you don't use this, admins can view data through the Supabase Dashboard.
-- We'll add a policy for authenticated users with admin role.

CREATE POLICY "Allow admins to view all registrations" 
ON public.safai_yatra_registrations 
FOR SELECT 
USING (
    EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE id = auth.uid() AND role = 'admin'
    )
);

CREATE POLICY "Allow admins to delete registrations" 
ON public.safai_yatra_registrations 
FOR DELETE 
USING (
    EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE id = auth.uid() AND role = 'admin'
    )
);
