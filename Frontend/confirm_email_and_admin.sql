
-- 1. Confirm the email address (Bypasses the "Email not confirmed" error)
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email = 'singhark94@gmail.com';

-- 2. Ensure the user has the 'admin' role in the profiles table
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'singhark94@gmail.com';

-- OPTIONAL: If the profile doesn't exist yet (rare, but possible if trigger failed), insert it manually
INSERT INTO public.profiles (id, email, role)
SELECT id, email, 'admin'
FROM auth.users
WHERE email = 'singhark94@gmail.com'
ON CONFLICT (id) DO UPDATE
SET role = 'admin';
