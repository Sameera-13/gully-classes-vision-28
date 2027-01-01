-- =====================================================================
-- Gully Classes Foundation - Fundraiser & Donor Transparency Schema
-- (Beneficiary-Wise Live Donation Tracking Edition)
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

-- 2. Fundraiser Campaigns / Beneficiaries (each row has a unique ID)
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

-- 3. Fundraiser Donors (full record — ADMIN / SERVER ONLY)
-- Every donation stores a unique id, optional beneficiary campaign_id,
-- Razorpay order/payment IDs, payment status, and anonymous preference.
CREATE TABLE IF NOT EXISTS public.fundraiser_donors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    donor_name TEXT NOT NULL,
    donor_email TEXT,
    donor_phone TEXT,
    transaction_id TEXT,
    order_id TEXT,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    donation_date DATE NOT NULL DEFAULT CURRENT_DATE,
    category TEXT NOT NULL DEFAULT 'General',
    campaign_id UUID REFERENCES public.fundraiser_campaigns(id) ON DELETE SET NULL,
    message TEXT,
    is_anonymous BOOLEAN NOT NULL DEFAULT false,
    show_name_publicly BOOLEAN NOT NULL DEFAULT true,
    show_amount_publicly BOOLEAN NOT NULL DEFAULT true,
    supporter_type TEXT NOT NULL DEFAULT 'one_time' CHECK (supporter_type IN ('one_time', 'monthly', 'corporate')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('verified', 'pending', 'rejected')),
    payment_method TEXT DEFAULT 'razorpay',
    verified_at TIMESTAMPTZ,
    verified_by TEXT
);

-- Safe migrations for existing installations
ALTER TABLE public.fundraiser_donors ADD COLUMN IF NOT EXISTS order_id TEXT;
ALTER TABLE public.fundraiser_donors ADD COLUMN IF NOT EXISTS payment_method TEXT DEFAULT 'razorpay';
ALTER TABLE public.fundraiser_donors ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ;
ALTER TABLE public.fundraiser_donors ADD COLUMN IF NOT EXISTS verified_by TEXT;

-- Prevent duplicate verified transactions when a transaction_id is supplied
CREATE UNIQUE INDEX IF NOT EXISTS idx_fundraiser_donors_txn_unique
ON public.fundraiser_donors (transaction_id)
WHERE transaction_id IS NOT NULL AND transaction_id <> '';

CREATE UNIQUE INDEX IF NOT EXISTS idx_fundraiser_donors_order_unique
ON public.fundraiser_donors (order_id)
WHERE order_id IS NOT NULL AND order_id <> '';

CREATE INDEX IF NOT EXISTS idx_fundraiser_donors_campaign_status
ON public.fundraiser_donors (campaign_id, status);

-- 4. Audit History Table (tracks every verification/edit/webhook event)
CREATE TABLE IF NOT EXISTS public.fundraiser_donation_audit (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    donation_id UUID REFERENCES public.fundraiser_donors(id) ON DELETE CASCADE,
    campaign_id UUID REFERENCES public.fundraiser_campaigns(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    previous_status TEXT,
    new_status TEXT,
    actor TEXT NOT NULL DEFAULT 'system',
    details JSONB DEFAULT '{}'::jsonb
);

-- 5. Privacy-Safe Public View (excludes email, phone, transaction_id, order_id)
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

-- 6. Aggregate Stats RPC (ONLY counts verified donations per beneficiary ID)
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

-- 7. Enable Row Level Security (RLS)
ALTER TABLE public.fundraiser_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fundraiser_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fundraiser_donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fundraiser_donation_audit ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read fundraiser settings" ON public.fundraiser_settings;
CREATE POLICY "Public can read fundraiser settings"
ON public.fundraiser_settings FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Public can read fundraiser campaigns" ON public.fundraiser_campaigns;
CREATE POLICY "Public can read fundraiser campaigns"
ON public.fundraiser_campaigns FOR SELECT
USING (true);

-- Public can read ONLY the privacy-safe view
GRANT SELECT ON public.public_fundraiser_donors TO anon, authenticated;

-- Admin-only full management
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

DROP POLICY IF EXISTS "Admins manage fundraiser audit" ON public.fundraiser_donation_audit;
CREATE POLICY "Admins manage fundraiser audit"
ON public.fundraiser_donation_audit FOR ALL
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- 8. Auto-update updated_at triggers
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

-- 9. Automatic Audit Trigger when status changes or donation is verified
CREATE OR REPLACE FUNCTION public.log_fundraiser_donation_audit()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        INSERT INTO public.fundraiser_donation_audit (donation_id, campaign_id, action, new_status, actor, details)
        VALUES (NEW.id, NEW.campaign_id, 'created', NEW.status, COALESCE(NEW.verified_by, 'system'), jsonb_build_object('amount', NEW.amount, 'transaction_id', NEW.transaction_id));
    ELSIF TG_OP = 'UPDATE' AND (OLD.status IS DISTINCT FROM NEW.status OR OLD.amount IS DISTINCT FROM NEW.amount OR OLD.campaign_id IS DISTINCT FROM NEW.campaign_id) THEN
        INSERT INTO public.fundraiser_donation_audit (donation_id, campaign_id, action, previous_status, new_status, actor, details)
        VALUES (
            NEW.id,
            NEW.campaign_id,
            CASE WHEN OLD.status IS DISTINCT FROM NEW.status THEN 'status_changed' ELSE 'updated' END,
            OLD.status,
            NEW.status,
            COALESCE(NEW.verified_by, 'admin'),
            jsonb_build_object('old_amount', OLD.amount, 'new_amount', NEW.amount, 'transaction_id', NEW.transaction_id)
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_fundraiser_donor_audit ON public.fundraiser_donors;
CREATE TRIGGER trg_fundraiser_donor_audit
AFTER INSERT OR UPDATE ON public.fundraiser_donors
FOR EACH ROW EXECUTE PROCEDURE public.log_fundraiser_donation_audit();

-- 10. Enable Supabase Realtime for live automatic UI updates
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.fundraiser_donors;
        ALTER PUBLICATION supabase_realtime ADD TABLE public.fundraiser_campaigns;
    END IF;
EXCEPTION WHEN duplicate_object THEN
    NULL;
END $$;

-- 11. Seed initial verified fundraiser cases (add image_url anytime via Admin Panel)
-- Only inserts when table is empty to prevent duplicate beneficiary rows.
INSERT INTO public.fundraiser_campaigns (title, description, document_name, target_amount, status, display_order)
SELECT v.title, v.description, v.document_name, v.target_amount, v.status, v.display_order
FROM (VALUES
    ('Muzzafar Rafik Ahmed Arab', 'Urgent cancer treatment (mouth/oral cancer) and basic household/family survival support for a father of three.', 'Case 1 - Muzaffar Arab.docx', 0, 'active', 1),
    ('Shabnam Banu Abbas Khan', 'Medical support for continuous post-cardiac surgery medications and daily livelihood/ration support for a widow.', 'Case 2 - Shabnam Banu.docx', 0, 'active', 2),
    ('Kausar Jahan Mohd Shamim Shaikh', 'Education, housing, and ration support for a single mother following the passing of her husband.', 'Case 3 - Kausar Jahan.docx', 0, 'active', 3),
    ('Raziya Begum', 'Holistic family support including special care for her child, household rent/ration, and final-year college tuition support for her daughter.', 'Case 4 - Raziya Begum.docx', 0, 'active', 4),
    ('Mubarakunnisha Mukhtar Ahmad Shaikh', 'Housing rent assistance and essential monthly ration support for a single mother raising two sons.', 'Case 5 - Mubarakunnisha Shaikh.docx', 0, 'active', 5),
    ('Asif Yakub Khan', 'Higher education tuition sponsorship for First Year Computer Engineering to cover the remaining balance of ₹56,000 INR.', 'Case 6 - Asif Yakub', 56000, 'active', 6)
) AS v(title, description, document_name, target_amount, status, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.fundraiser_campaigns LIMIT 1);
