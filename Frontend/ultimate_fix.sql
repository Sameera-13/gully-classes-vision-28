
-- 1. FIX EMAIL CONFIRMATION FOR EVERYONE
-- This ensures that rjcaditya11sci1191@gmail.com and EVERYONE else is confirmed.
UPDATE auth.users 
SET email_confirmed_at = now() 
WHERE email_confirmed_at IS NULL;

-- 2. FIX THE "INFINITE RECURSION" CRASH (Internal Server Error)
-- First, we define a secure function that bypasses RLS to check for admin status.
-- This prevents the "loop" that causes the crash.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. RESET AND APPLY NEW STABLE POLICIES
-- We drop the old crashing policies and add the fixed ones.
DROP POLICY IF EXISTS "Admins can read all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins can do everything" ON public.profiles;

-- Enable RLS (just in case)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Allow users to read ONLY their own profile
CREATE POLICY "Users can read own profile"
ON public.profiles FOR SELECT
USING (auth.uid() = id);

-- Allow admins to read ALL profiles (Using the crash-proof function)
CREATE POLICY "Admins can read all profiles"
ON public.profiles FOR SELECT
USING (public.is_admin());

-- Allow admins to edit profiles
CREATE POLICY "Admins can do everything"
ON public.profiles FOR ALL
USING (public.is_admin());
