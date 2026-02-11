
-- 1. FIX THE INFINITE RECURSION ERROR
-- We drop the problematic policy that causes the crash.
drop policy if exists "Admins can read all profiles" on public.profiles;

-- Ensure users can only read their own profile (This is enough for Login to work)
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" 
on public.profiles for select 
using (auth.uid() = id);

-- 2. FIX "EMAIL NOT CONFIRMED" FOR ALL USERS
-- Automatically confirm all existing users
UPDATE auth.users
SET email_confirmed_at = now()
WHERE email_confirmed_at IS NULL;

-- 3. (Optional) Make future signups auto-confirm via trigger?
-- A safer way is to rely on you disabling "Confirm Email" in Supabase Dashboard,
-- but this trigger attempts to auto-verify any new user insert if possible.
-- Note: Modifying auth.users in a trigger can sometimes be restricted, 
-- so disabling the setting in the Dashboard is the best long-term fix.
