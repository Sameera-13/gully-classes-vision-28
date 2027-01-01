import { supabase } from "@/lib/supabase";
import { getApiUrl } from "@/lib/api";

export type SupporterType = "one_time" | "monthly" | "corporate";
export type DonationStatus = "verified" | "pending" | "rejected";
export type CampaignStatus = "active" | "completed" | "paused";

export interface FundraiserSettings {
  id: number;
  goal_amount: number;
  headline: string;
  description: string;
  updated_at?: string;
}

export interface FundraiserCampaign {
  id: string;
  title: string;
  description: string;
  image_url?: string | null;
  document_name?: string | null;
  target_amount: number;
  status: CampaignStatus;
  display_order?: number;
  created_at?: string;
}

/** Public-safe donor representation (never includes email, phone, or transaction_id) */
export interface PublicDonor {
  id: string;
  display_name: string;
  display_amount: number | null;
  donation_date: string;
  category: string;
  campaign_id?: string | null;
  message?: string | null;
  is_anonymous: boolean;
  show_name_publicly: boolean;
  show_amount_publicly: boolean;
  supporter_type: SupporterType;
  created_at?: string;
}

/** Full admin-only donor record */
export interface FundraiserDonor {
  id: string;
  donor_name: string;
  donor_email?: string | null;
  donor_phone?: string | null;
  transaction_id?: string | null;
  order_id?: string | null;
  amount: number;
  donation_date: string;
  category: string;
  campaign_id?: string | null;
  message?: string | null;
  is_anonymous: boolean;
  show_name_publicly: boolean;
  show_amount_publicly: boolean;
  supporter_type: SupporterType;
  status: DonationStatus;
  payment_method?: string | null;
  verified_at?: string | null;
  verified_by?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface DonationAuditEntry {
  id: string;
  created_at: string;
  donation_id?: string | null;
  campaign_id?: string | null;
  action: string;
  previous_status?: string | null;
  new_status?: string | null;
  actor: string;
  details?: Record<string, unknown>;
}

export interface BeneficiarySummary {
  raised: number;
  target: number;
  remaining: number;
  percent: number;
  contributors: number;
}

export function getBeneficiarySummary(
  campaign: FundraiserCampaign,
  stats: FundraiserStats
): BeneficiarySummary {
  const entry = stats.campaign_totals[campaign.id] || { raised: 0, contributors: 0 };
  const raised = Math.max(0, Number(entry.raised || 0));
  const target = Math.max(0, Number(campaign.target_amount || 0));
  const remaining = target > 0 ? Math.max(0, target - raised) : 0;
  const percent = target > 0 ? Math.min(100, Math.round((raised / target) * 100)) : 0;
  const contributors = Number(entry.contributors || 0);
  return { raised, target, remaining, percent, contributors };
}

export interface FundraiserStats {
  total_raised: number;
  donor_count: number;
  campaign_totals: Record<string, { raised: number; contributors: number }>;
}

export interface PublicFundraiserData {
  settings: FundraiserSettings;
  campaigns: FundraiserCampaign[];
  donors: PublicDonor[];
  stats: FundraiserStats;
  source: "supabase" | "unavailable";
}

export const DONATION_CATEGORIES = [
  "Education & Learning",
  "Children's Development",
  "Women Empowerment",
  "Community Clean-up",
  "Skill Development",
  "Nutrition & Welfare",
  "Animal Welfare",
  "General",
];

export const DEFAULT_SETTINGS: FundraiserSettings = {
  id: 1,
  goal_amount: 500000,
  headline: "Together, We Can Make a Difference",
  description:
    "Every contribution directly supports free education, children's development, women empowerment, and community welfare initiatives across Mumbai.",
};

export const VERIFIED_FALLBACK_DONORS: PublicDonor[] = [];

const FALLBACK_STATS: FundraiserStats = {
  total_raised: 0,
  donor_count: 0,
  campaign_totals: {},
};

/** Verified fundraiser cases provided by GCF (add photo URLs via Admin Panel or assets) */
export const VERIFIED_FALLBACK_CAMPAIGNS: FundraiserCampaign[] = [
  {
    id: "case-1-muzaffar-arab",
    title: "Muzzafar Rafik Ahmed Arab",
    description:
      "Urgent cancer treatment (mouth/oral cancer) and basic household/family survival support for a father of three.",
    image_url: null,
    document_name: "Case 1 - Muzaffar Arab.docx",
    target_amount: 0,
    status: "active",
    display_order: 1,
  },
  {
    id: "case-2-shabnam-banu",
    title: "Shabnam Banu Abbas Khan",
    description:
      "Medical support for continuous post-cardiac surgery medications and daily livelihood/ration support for a widow.",
    image_url: null,
    document_name: "Case 2 - Shabnam Banu.docx",
    target_amount: 0,
    status: "active",
    display_order: 2,
  },
  {
    id: "case-3-kausar-jahan",
    title: "Kausar Jahan Mohd Shamim Shaikh",
    description:
      "Education, housing, and ration support for a single mother following the passing of her husband.",
    image_url: null,
    document_name: "Case 3 - Kausar Jahan.docx",
    target_amount: 0,
    status: "active",
    display_order: 3,
  },
  {
    id: "case-4-raziya-begum",
    title: "Raziya Begum",
    description:
      "Holistic family support including special care for her child, household rent/ration, and final-year college tuition support for her daughter.",
    image_url: null,
    document_name: "Case 4 - Raziya Begum.docx",
    target_amount: 0,
    status: "active",
    display_order: 4,
  },
  {
    id: "case-5-mubarakunnisha-shaikh",
    title: "Mubarakunnisha Mukhtar Ahmad Shaikh",
    description:
      "Housing rent assistance and essential monthly ration support for a single mother raising two sons.",
    image_url: null,
    document_name: "Case 5 - Mubarakunnisha Shaikh.docx",
    target_amount: 0,
    status: "active",
    display_order: 5,
  },
  {
    id: "case-6-asif-yakub-khan",
    title: "Asif Yakub Khan",
    description:
      "Higher education tuition sponsorship for First Year Computer Engineering to cover the remaining balance of ₹56,000 INR.",
    image_url: null,
    document_name: "Case 6 - Asif Yakub",
    target_amount: 56000,
    status: "active",
    display_order: 6,
  },
];

export const formatINR = (amount: number): string =>
  `₹${Math.round(amount).toLocaleString("en-IN")}`;

export const isMissingTableError = (err: unknown): boolean => {
  if (!err || typeof err !== "object") return false;
  const e = err as { code?: string; message?: string; status?: number };
  return (
    e.code === "PGRST205" ||
    e.code === "42P01" ||
    e.status === 404 ||
    (typeof e.message === "string" && e.message.toLowerCase().includes("could not find the table"))
  );
};

export const fundraiserService = {
  /** Safe public read — never selects email, phone, or transaction_id */
  async getPublicData(): Promise<PublicFundraiserData> {
    try {
      const [settingsRes, campaignsRes, donorsRes, statsRes] = await Promise.all([
        supabase.from("fundraiser_settings").select("*").eq("id", 1).maybeSingle(),
        supabase
          .from("fundraiser_campaigns")
          .select("id, title, description, image_url, document_name, target_amount, status, display_order, created_at")
          .order("display_order", { ascending: true })
          .order("created_at", { ascending: false }),
        supabase
          .from("public_fundraiser_donors")
          .select(
            "id, display_name, display_amount, donation_date, category, campaign_id, message, is_anonymous, show_name_publicly, show_amount_publicly, supporter_type, created_at"
          )
          .order("donation_date", { ascending: false })
          .order("created_at", { ascending: false }),
        supabase.rpc("get_fundraiser_stats"),
      ]);

      if (donorsRes.error && isMissingTableError(donorsRes.error)) {
        return {
          settings: DEFAULT_SETTINGS,
          campaigns: VERIFIED_FALLBACK_CAMPAIGNS,
          donors: VERIFIED_FALLBACK_DONORS,
          stats: FALLBACK_STATS,
          source: "supabase",
        };
      }

      const settings = settingsRes.data
        ? (settingsRes.data as FundraiserSettings)
        : DEFAULT_SETTINGS;

      const rawCampaigns = (campaignsRes.data || []) as FundraiserCampaign[];
      const campaigns = rawCampaigns.length > 0 ? rawCampaigns : VERIFIED_FALLBACK_CAMPAIGNS;
      const rawDonors = (donorsRes.data || []) as PublicDonor[];
      const donors = rawDonors.length > 0 ? rawDonors : VERIFIED_FALLBACK_DONORS;

      const rpcStats = statsRes.data as Partial<FundraiserStats> | null;
      const stats: FundraiserStats =
        rawDonors.length > 0
          ? {
              total_raised: Number(rpcStats?.total_raised || 0),
              donor_count: Number(rpcStats?.donor_count || 0),
              campaign_totals: rpcStats?.campaign_totals || {},
            }
          : FALLBACK_STATS;

      return { settings, campaigns, donors, stats, source: "supabase" };
    } catch (err) {
      console.warn("Fundraiser data unavailable:", err);
      return {
        settings: DEFAULT_SETTINGS,
        campaigns: VERIFIED_FALLBACK_CAMPAIGNS,
        donors: VERIFIED_FALLBACK_DONORS,
        stats: FALLBACK_STATS,
        source: "supabase",
      };
    }
  },

  // --- ADMIN OPERATIONS (authenticated admins only via RLS) ---
  async getAdminSettings(): Promise<{ data: FundraiserSettings; missingTable: boolean }> {
    const { data, error } = await supabase
      .from("fundraiser_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();
    if (error) {
      if (isMissingTableError(error)) {
        return { data: DEFAULT_SETTINGS, missingTable: true };
      }
      throw error;
    }
    return { data: (data as FundraiserSettings) || DEFAULT_SETTINGS, missingTable: false };
  },

  async saveSettings(settings: Omit<FundraiserSettings, "updated_at">) {
    const { data, error } = await supabase
      .from("fundraiser_settings")
      .upsert({ ...settings, id: 1 })
      .select()
      .single();
    if (error) throw error;
    return data as FundraiserSettings;
  },

  async getAdminCampaigns(): Promise<FundraiserCampaign[]> {
    const { data, error } = await supabase
      .from("fundraiser_campaigns")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []) as FundraiserCampaign[];
  },

  async upsertCampaign(campaign: Partial<FundraiserCampaign> & { title: string; description: string; target_amount: number }) {
    if (campaign.id) {
      const { id, ...rest } = campaign;
      const { data, error } = await supabase
        .from("fundraiser_campaigns")
        .update(rest)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data as FundraiserCampaign;
    }
    const { data, error } = await supabase
      .from("fundraiser_campaigns")
      .insert(campaign)
      .select()
      .single();
    if (error) throw error;
    return data as FundraiserCampaign;
  },

  async deleteCampaign(id: string) {
    const { error } = await supabase.from("fundraiser_campaigns").delete().eq("id", id);
    if (error) throw error;
  },

  async getAdminDonors(): Promise<FundraiserDonor[]> {
    const { data, error } = await supabase
      .from("fundraiser_donors")
      .select("*")
      .order("donation_date", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []) as FundraiserDonor[];
  },

  async addDonor(donor: Omit<FundraiserDonor, "id" | "created_at" | "updated_at">) {
    const payload = {
      ...donor,
      transaction_id: donor.transaction_id?.trim() || null,
      donor_email: donor.donor_email?.trim() || null,
      donor_phone: donor.donor_phone?.trim() || null,
      message: donor.message?.trim() || null,
    };
    const { data, error } = await supabase
      .from("fundraiser_donors")
      .insert(payload)
      .select()
      .single();
    if (error) throw error;
    return data as FundraiserDonor;
  },

  async updateDonor(id: string, updates: Partial<FundraiserDonor>) {
    const payload = {
      ...updates,
      transaction_id: updates.transaction_id !== undefined ? (updates.transaction_id?.trim() || null) : undefined,
      donor_email: updates.donor_email !== undefined ? (updates.donor_email?.trim() || null) : undefined,
      donor_phone: updates.donor_phone !== undefined ? (updates.donor_phone?.trim() || null) : undefined,
      message: updates.message !== undefined ? (updates.message?.trim() || null) : undefined,
    };
    const { data, error } = await supabase
      .from("fundraiser_donors")
      .update(payload)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data as FundraiserDonor;
  },

  async deleteDonor(id: string) {
    const { error } = await supabase.from("fundraiser_donors").delete().eq("id", id);
    if (error) throw error;
  },

  async getDonationAuditLog(): Promise<DonationAuditEntry[]> {
    const { data, error } = await supabase
      .from("fundraiser_donation_audit")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) {
      if (isMissingTableError(error)) return [];
      throw error;
    }
    return (data || []) as DonationAuditEntry[];
  },

  /** Live Supabase Realtime subscription for automatic beneficiary tracker updates */
  subscribeToFundraiserUpdates(onUpdate: () => void): () => void {
    const channel = supabase
      .channel("gcf-fundraiser-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "fundraiser_donors" },
        () => onUpdate()
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "fundraiser_campaigns" },
        () => onUpdate()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  },

  /** Create a server-validated Razorpay order bound strictly to a Beneficiary ID */
  async createBeneficiaryOrder(payload: {
    beneficiary_id: string;
    amount: number;
    donor_name: string;
    donor_email?: string;
    donor_phone?: string;
    message?: string;
    is_anonymous: boolean;
    show_name_publicly: boolean;
    show_amount_publicly: boolean;
  }) {
    const res = await fetch(getApiUrl("/api/fundraiser/order"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || "Unable to create payment order.");
    }
    return data as {
      order_id: string;
      amount: number;
      currency: string;
      key_id: string;
      beneficiary_id: string;
      beneficiary_name: string;
    };
  },

  /** Server-side signature verification & authoritative order reconciliation */
  async verifyBeneficiaryPayment(payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }) {
    const res = await fetch(getApiUrl("/api/fundraiser/verify"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.status !== "success") {
      throw new Error(data.message || data.error || "Payment verification failed.");
    }
    return data as {
      status: "success";
      beneficiary_id: string;
      amount: number;
      transaction_id?: string;
      duplicate?: boolean;
    };
  },
};

export function exportDonorsToCSV(donors: FundraiserDonor[], campaigns: FundraiserCampaign[]) {
  const campaignMap = new Map(campaigns.map((c) => [c.id, c.title]));
  const escape = (val: unknown) => {
    const str = val === null || val === undefined ? "" : String(val);
    return `"${str.replace(/"/g, '""')}"`;
  };

  const headers = [
    "Donor Name",
    "Email",
    "Phone",
    "Amount (INR)",
    "Donation Date",
    "Category",
    "Campaign",
    "Supporter Type",
    "Status",
    "Anonymous",
    "Show Name Publicly",
    "Show Amount Publicly",
    "Transaction ID",
    "Message",
  ];

  const rows = donors.map((d) => [
    escape(d.donor_name),
    escape(d.donor_email),
    escape(d.donor_phone),
    escape(d.amount),
    escape(d.donation_date),
    escape(d.category),
    escape(d.campaign_id ? campaignMap.get(d.campaign_id) || "" : ""),
    escape(d.supporter_type),
    escape(d.status),
    escape(d.is_anonymous ? "Yes" : "No"),
    escape(d.show_name_publicly ? "Yes" : "No"),
    escape(d.show_amount_publicly ? "Yes" : "No"),
    escape(d.transaction_id),
    escape(d.message),
  ]);

  const csvContent = [headers.map(escape).join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `gcf-fundraiser-donors-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
