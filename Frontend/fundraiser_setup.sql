-- =====================================================================
-- Gully Classes Foundation - Fundraiser & Donor Transparency Schema
-- Run this script in the Supabase SQL Editor.
-- Privacy: Personal fields (email, phone, transaction_id) are NEVER
-- exposed publicly. Public visitors read from public_fundraiser_donors.
-- =====================================================================

-- 1. Fundraiser Settings (singleton row id = 1)
CREATE TABLE IF NOT EXISTS public.fundraiser_settings (
    id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    goal_amount NUMERIC(12, 2) NOT NULL DEFAULT 500000,
    headline TEXT NOT NULL DEFAULT 'Together, We Can Make a Difference',
    description TEXT NOT NULL DEFAULT 'Every contribution directly supports free education, child development, women empowerment, and community welfare initiatives across Mumbai.',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

INSERT INTO public.fundraiser_settings (id, goal_amount)
VALUES (1, 500000)
ON CONFLICT (id) DO NOTHING;

-- 2. Fundraiser Campaigns
CREATE TABLE IF NOT EXISTS public.fundraiser_campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT,
    document_name TEXT,
    target_amount NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (target_amount >= 0),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused')),
    display_order INTEGER NOT NULL DEFAULT 0
);

-- 3. Fundraiser Donors (full record — ADMIN ONLY)
CREATE TABLE IF NOT EXISTS public.fundraiser_donors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    donor_name TEXT NOT NULL,
    donor_email TEXT,
    donor_phone TEXT,
    transaction_id TEXT,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    donation_date DATE NOT NULL DEFAULT CURRENT_DATE,
    category TEXT NOT NULL DEFAULT 'General',
    campaign_id UUID REFERENCES public.fundraiser_campaigns(id) ON DELETE SET NULL,
    message TEXT,
    is_anonymous BOOLEAN NOT NULL DEFAULT false,
    show_name_publicly BOOLEAN NOT NULL DEFAULT false,
    show_amount_publicly BOOLEAN NOT NULL DEFAULT true,
    supporter_type TEXT NOT NULL DEFAULT 'one_time' CHECK (supporter_type IN ('one_time', 'monthly', 'corporate')),
    status TEXT NOT NULL DEFAULT 'verified' CHECK (status IN ('verified', 'pending', 'rejected'))
);

-- Prevent duplicate verified transactions when a transaction_id is supplied
CREATE UNIQUE INDEX IF NOT EXISTS idx_fundraiser_donors_txn_unique
ON public.fundraiser_donors (transaction_id)
WHERE transaction_id IS NOT NULL AND transaction_id <> '';

-- 4. Privacy-Safe Public View (excludes email, phone, transaction_id)
CREATE OR REPLACE VIEW public.public_fundraiser_donors AS
SELECT
    id,
    CASE
        WHEN is_anonymous OR NOT show_name_publicly THEN 'Anonymous Donor'
        ELSE donor_name
    END AS display_name,
    CASE
        WHEN show_amount_publicly THEN amount
        ELSE NULL
    END AS display_amount,
    amount AS internal_verified_amount,
    donation_date,
    category,
    campaign_id,
    message,
    is_anonymous,
    show_name_publicly,
    show_amount_publicly,
    supporter_type,
    created_at
FROM public.fundraiser_donors
WHERE status = 'verified';

-- Wait: never expose internal_verified_amount to anonymous callers!
-- Instead, expose aggregate totals via a SECURITY DEFINER RPC function below.
DROP VIEW IF EXISTS public.public_fundraiser_donors;
CREATE VIEW public.public_fundraiser_donors AS
SELECT
    id,
    CASE
        WHEN is_anonymous OR NOT show_name_publicly THEN 'Anonymous Donor'
        ELSE donor_name
    END AS display_name,
    CASE
        WHEN show_amount_publicly THEN amount
        ELSE NULL
    END AS display_amount,
    donation_date,
    category,
    campaign_id,
    message,
    is_anonymous,
    show_name_publicly,
    show_amount_publicly,
    supporter_type,
    created_at
FROM public.fundraiser_donors
WHERE status = 'verified';

-- Aggregate stats RPC (returns ONLY totals, zero personal data)
CREATE OR REPLACE FUNCTION public.get_fundraiser_stats()
RETURNS JSON AS $$
  SELECT json_build_object(
    'total_raised', COALESCE(SUM(amount), 0),
    'donor_count', COUNT(*),
    'campaign_totals', COALESCE((
      SELECT json_object_agg(campaign_id, json_build_object('raised', raised, 'contributors', contributors))
      FROM (
        SELECT campaign_id, SUM(amount) AS raised, COUNT(*) AS contributors
        FROM public.fundraiser_donors
        WHERE status = 'verified' AND campaign_id IS NOT NULL
        GROUP BY campaign_id
      ) c
    ), '{}'::json)
  )
  FROM public.fundraiser_donors
  WHERE status = 'verified';
$$ LANGUAGE sql SECURITY DEFINER STABLE;

GRANT EXECUTE ON FUNCTION public.get_fundraiser_stats() TO anon, authenticated;

-- 5. Enable Row Level Security (RLS)
ALTER TABLE public.fundraiser_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fundraiser_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fundraiser_donors ENABLE ROW LEVEL SECURITY;

-- Public read access ONLY for settings and campaigns
DROP POLICY IF EXISTS "Public can read fundraiser settings" ON public.fundraiser_settings;
CREATE POLICY "Public can read fundraiser settings"
ON public.fundraiser_settings FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Public can read fundraiser campaigns" ON public.fundraiser_campaigns;
CREATE POLICY "Public can read fundraiser campaigns"
ON public.fundraiser_campaigns FOR SELECT
USING (true);

-- Grant SELECT on privacy-safe view only (NOT the raw donors table)
GRANT SELECT ON public.public_fundraiser_donors TO anon, authenticated;

-- Admin-only full management (requires authenticated role)
DROP POLICY IF EXISTS "Admins manage fundraiser settings" ON public.fundraiser_settings;
CREATE POLICY "Admins manage fundraiser settings"
ON public.fundraiser_settings FOR ALL
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins manage fundraiser campaigns" ON public.fundraiser_campaigns;
CREATE POLICY "Admins manage fundraiser campaigns"
ON public.fundraiser_campaigns FOR ALL
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins manage fundraiser donors" ON public.fundraiser_donors;
CREATE POLICY "Admins manage fundraiser donors"
ON public.fundraiser_donors FOR ALL
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- 6. Auto-update updated_at triggers
CREATE OR REPLACE FUNCTION public.set_fundraiser_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc', now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_fundraiser_settings_updated_at ON public.fundraiser_settings;
CREATE TRIGGER trg_fundraiser_settings_updated_at
BEFORE UPDATE ON public.fundraiser_settings
FOR EACH ROW EXECUTE PROCEDURE public.set_fundraiser_updated_at();

DROP TRIGGER IF EXISTS trg_fundraiser_campaigns_updated_at ON public.fundraiser_campaigns;
CREATE TRIGGER trg_fundraiser_campaigns_updated_at
BEFORE UPDATE ON public.fundraiser_campaigns
FOR EACH ROW EXECUTE PROCEDURE public.set_fundraiser_updated_at();

DROP TRIGGER IF EXISTS trg_fundraiser_donors_updated_at ON public.fundraiser_donors;
CREATE TRIGGER trg_fundraiser_donors_updated_at
BEFORE UPDATE ON public.fundraiser_donors
FOR EACH ROW EXECUTE PROCEDURE public.set_fundraiser_updated_at();

-- 7. Seed initial verified fundraiser cases (add image_url anytime via Admin Panel)
INSERT INTO public.fundraiser_campaigns (title, description, document_name, target_amount, status, display_order) VALUES
    ('Muzzafar Rafik Ahmed Arab', 'Urgent cancer treatment (mouth/oral cancer) and basic household/family survival support for a father of three.', 'Case 1 - Muzaffar Arab.docx', 0, 'active', 1),
    ('Shabnam Banu Abbas Khan', 'Medical support for continuous post-cardiac surgery medications and daily livelihood/ration support for a widow.', 'Case 2 - Shabnam Banu.docx', 0, 'active', 2),
    ('Kausar Jahan Mohd Shamim Shaikh', 'Education, housing, and ration support for a single mother following the passing of her husband.', 'Case 3 - Kausar Jahan.docx', 0, 'active', 3),
    ('Raziya Begum', 'Holistic family support including special care for her child, household rent/ration, and final-year college tuition support for her daughter.', 'Case 4 - Raziya Begum.docx', 0, 'active', 4),
    ('Mubarakunnisha Mukhtar Ahmad Shaikh', 'Housing rent assistance and essential monthly ration support for a single mother raising two sons.', 'Case 5 - Mubarakunnisha Shaikh.docx', 0, 'active', 5),
    ('Asif Yakub Khan', 'Higher education tuition sponsorship for First Year Computer Engineering to cover the remaining balance of ₹56,000 INR.', 'Case 6 - Asif Yakub', 56000, 'active', 6);
