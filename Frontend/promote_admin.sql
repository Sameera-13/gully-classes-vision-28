
-- OPTION 1: Promote specific user to Admin by Email
-- Replace 'target_email@example.com' with the email you want to promote

UPDATE public.profiles
SET role = 'admin'
WHERE email = 'singhark94@gmail.com'; -- Change this email if needed

-- OPTION 2: If the user signed up BEFORE the profiles table was created
-- Run this to manually insert them as an Admin
INSERT INTO public.profiles (id, email, role)
SELECT id, email, 'admin'
FROM auth.users
WHERE email = 'singhark94@gmail.com'
ON CONFLICT (id) DO UPDATE
SET role = 'admin';

-- Check who is currently an Admin
SELECT * FROM public.profiles WHERE role = 'admin';
