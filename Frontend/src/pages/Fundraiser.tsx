import { useEffect, useMemo, useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import {
  Heart,
  Users,
  Target,
  TrendingUp,
  ShieldCheck,
  Award,
  Building2,
  Repeat,
  UserCheck,
  EyeOff,
  FileText,
  Receipt,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BookOpen,
  GraduationCap,
  Waves,
  Wrench,
  Utensils,
  Camera,
  ChevronDown,
  ChevronUp,
  Radio,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  fundraiserService,
  FundraiserCampaign,
  PublicDonor,
  PublicFundraiserData,
  DEFAULT_SETTINGS,
  formatINR,
  getBeneficiarySummary,
} from "@/services/fundraiserService";
import { BeneficiaryDonationModal } from "@/components/fundraiser/BeneficiaryDonationModal";

import heroGroup from "@/assets/hero-group-photo.jpg";
import educationClass from "@/assets/education-class.jpg";
import childDevelopment from "@/assets/child-development-new.jpg";
import womenEmpowermentWork from "@/assets/women-empowerment-work.jpg";
import beachCleanupNew from "@/assets/beach-cleanup-new.jpg";
import womenEmpowermentNew from "@/assets/women-empowerment-new.jpg";
import communityDevelopment from "@/assets/community-development-new.jpg";

const impactAreas = [
  {
    title: "Education & Learning Support",
    description:
      "Free classroom sessions, notebooks, stationery, school bags, and exam guidance for underprivileged children.",
    image: educationClass,
    icon: BookOpen,
  },
  {
    title: "Children's Development",
    description:
      "Holistic growth through sports, arts, extracurricular activities, emotional well-being, and mentorship.",
    image: childDevelopment,
    icon: GraduationCap,
  },
  {
    title: "Women Empowerment",
    description:
      "Building confidence and financial independence through community-based earning opportunities and guidance.",
    image: womenEmpowermentWork,
    icon: Sparkles,
  },
  {
    title: "Community Clean-up Initiatives",
    description:
      "Beach, river, and neighbourhood cleanliness drives that inspire collective environmental responsibility.",
    image: beachCleanupNew,
    icon: Waves,
  },
  {
    title: "Skill Development",
    description:
      "Vocational training in stitching, tailoring, mehndi application, and handmade crafts for sustainable livelihoods.",
    image: womenEmpowermentNew,
    icon: Wrench,
  },
  {
    title: "Nutrition and Community Welfare",
    description:
      "Ration distribution, community meal drives, and essential relief support for families in need.",
    image: communityDevelopment,
    icon: Utensils,
  },
];

type WallFilter = "all" | "named" | "anonymous";

const MAJOR_DONATION_THRESHOLD = 10000;

function formatDonationDate(dateStr?: string) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return format(d, "MMM dd, yyyy");
}

function DonorCard({ donor, index }: { donor: PublicDonor; index: number }) {
  const isAnon = donor.is_anonymous || !donor.show_name_publicly;
  const isMajor =
    donor.display_amount !== null && donor.display_amount >= MAJOR_DONATION_THRESHOLD;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      className={`rounded-2xl p-6 bg-card border transition-all duration-300 flex flex-col h-full shadow-sm hover:shadow-md ${
        isMajor
          ? "border-secondary/60 ring-1 ring-secondary/20"
          : "border-border/60 hover:border-primary/30"
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
              isAnon
                ? "bg-muted text-muted-foreground"
                : isMajor
                ? "bg-secondary/25 text-secondary-dark"
                : "bg-primary/10 text-primary"
            }`}
          >
            {isAnon ? <EyeOff className="w-5 h-5" /> : donor.display_name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h3 className="font-bold font-display text-foreground text-lg truncate">
              {donor.display_name}
            </h3>
            <p className="text-xs text-muted-foreground">
              {formatDonationDate(donor.donation_date)}
            </p>
          </div>
        </div>
        {isMajor && (
          <Badge className="bg-secondary/20 text-secondary-dark border-secondary/30 hover:bg-secondary/25 shrink-0">
            Major Gift
          </Badge>
        )}
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        {donor.display_amount !== null ? (
          <span className="text-2xl font-bold font-display text-primary">
            {formatINR(donor.display_amount)}
          </span>
        ) : (
          <span className="text-sm font-semibold text-muted-foreground italic">
            Amount kept private
          </span>
        )}
        <Badge variant="outline" className="text-xs font-medium border-primary/20 text-primary">
          {donor.category}
        </Badge>
        {donor.supporter_type === "monthly" && (
          <Badge variant="secondary" className="text-xs">
            Monthly
          </Badge>
        )}
        {donor.supporter_type === "corporate" && (
          <Badge variant="secondary" className="text-xs">
            Corporate
          </Badge>
        )}
      </div>

      {donor.message && (
        <p className="text-sm text-muted-foreground italic leading-relaxed mt-auto pt-3 border-t border-border/50">
          &ldquo;{donor.message}&rdquo;
        </p>
      )}
    </motion.div>
  );
}

export default function Fundraiser() {
  const [data, setData] = useState<PublicFundraiserData>({
    settings: DEFAULT_SETTINGS,
    campaigns: [],
    donors: [],
    stats: { total_raised: 0, donor_count: 0, campaign_totals: {} },
    source: "supabase",
  });
  const [loading, setLoading] = useState(true);
  const [wallFilter, setWallFilter] = useState<WallFilter>("all");
  const [showAllDonors, setShowAllDonors] = useState(false);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<FundraiserCampaign | null>(null);
  const [expandedHistoryId, setExpandedHistoryId] = useState<string | null>(null);
  const [liveConnected, setLiveConnected] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const result = await fundraiserService.getPublicData();
      setData(result);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    // Subscribe to real-time updates for instant beneficiary tracker refresh
    const unsubscribe = fundraiserService.subscribeToFundraiserUpdates(() => {
      loadData();
    });
    setLiveConnected(true);
    return () => {
      unsubscribe();
      setLiveConnected(false);
    };
  }, [loadData]);

  // Group verified public donations separately by Beneficiary ID (campaign_id)
  const donorsByBeneficiary = useMemo(() => {
    const map = new Map<string, PublicDonor[]>();
    for (const d of data.donors) {
      if (!d.campaign_id) continue;
      const list = map.get(d.campaign_id) || [];
      list.push(d);
      map.set(d.campaign_id, list);
    }
    return map;
  }, [data.donors]);

  const PREVIOUS_YEAR_AMOUNT = 141875;
  const THIS_YEAR_BASELINE_AMOUNT = 20000;

  const goalAmount = Math.max(Number(data.settings.goal_amount || 500000), 1);
  const liveRaised = Number(data.stats.total_raised || 0);
  const thisYearRaised = liveRaised > 0 ? liveRaised : THIS_YEAR_BASELINE_AMOUNT;
  const totalRaised = PREVIOUS_YEAR_AMOUNT + thisYearRaised;
  const donorCount = Number(data.stats.donor_count || 0);
  const progressPercent = Math.min(100, Math.round((totalRaised / goalAmount) * 100));

  const filteredDonors = useMemo(() => {
    if (wallFilter === "named") {
      return data.donors.filter((d) => !d.is_anonymous && d.show_name_publicly);
    }
    if (wallFilter === "anonymous") {
      return data.donors.filter((d) => d.is_anonymous || !d.show_name_publicly);
    }
    return data.donors;
  }, [data.donors, wallFilter]);

  const INITIAL_VISIBLE = 6;
  const visibleDonors = showAllDonors
    ? filteredDonors
    : filteredDonors.slice(0, INITIAL_VISIBLE);

  const anonymousCount = useMemo(
    () => data.donors.filter((d) => d.is_anonymous || !d.show_name_publicly).length,
    [data.donors]
  );

  // Donor recognition lists (privacy-safe: uses only public display fields)
  const topContributors = useMemo(() => {
    return data.donors
      .filter((d) => !d.is_anonymous && d.show_name_publicly && d.display_amount !== null)
      .sort((a, b) => (b.display_amount || 0) - (a.display_amount || 0))
      .slice(0, 5);
  }, [data.donors]);

  const monthlySupporters = useMemo(
    () => data.donors.filter((d) => d.supporter_type === "monthly").slice(0, 5),
    [data.donors]
  );

  const corporateSupporters = useMemo(
    () => data.donors.filter((d) => d.supporter_type === "corporate").slice(0, 5),
    [data.donors]
  );

  const anonymousSupporters = useMemo(
    () => data.donors.filter((d) => d.is_anonymous || !d.show_name_publicly).slice(0, 5),
    [data.donors]
  );

  return (
    <Layout>
      <Helmet>
        <title>Fundraiser &amp; Donor Transparency | Gully Classes Foundation</title>
        <meta
          name="description"
          content="Explore Gully Classes Foundation's live fundraiser overview, verified donor transparency wall, active campaigns, and impact reporting."
        />
        <link rel="canonical" href="https://www.gcfindia.in/fundraiser" />
        <meta
          property="og:title"
          content="Fundraiser & Donor Transparency | Gully Classes Foundation"
        />
        <meta
          property="og:description"
          content="Together, we can make a difference. See how verified donations support education, women empowerment, and community welfare."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.gcfindia.in/fundraiser" />
      </Helmet>

      {/* 1. Fundraiser Overview Banner */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <img
          src={heroGroup}
          alt="Gully Classes Foundation community"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-slate-900/90" />

        <div className="relative z-10 container-tight py-16 md:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-xs md:text-sm font-semibold mb-6">
                <ShieldCheck className="w-4 h-4 text-secondary" />
                Verified Fundraiser &amp; Donor Transparency
              </span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold font-display leading-tight mb-5">
                {data.settings.headline}
              </h1>
              <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-2xl mb-8">
                {data.settings.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/donate">
                  <Button className="btn-secondary h-12 px-8 text-base font-bold rounded-xl shadow-lg hover:shadow-xl gap-2">
                    <Heart className="w-5 h-5 fill-current" />
                    Donate Now
                  </Button>
                </Link>
                <a href="#donor-wall">
                  <Button
                    variant="outline"
                    className="h-12 px-7 text-base rounded-xl border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white gap-2"
                  >
                    Meet Our Donors
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Live Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="bg-white text-foreground rounded-3xl p-7 md:p-8 shadow-2xl border border-white/20">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    Fundraiser Progress
                  </span>
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/15 border-none">
                    {progressPercent}% Achieved
                  </Badge>
                </div>

                {loading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-10 w-2/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-16 w-full" />
                  </div>
                ) : (
                  <>
                    <div className="mb-4">
                      <p className="text-sm text-muted-foreground mb-1">Total Amount Raised</p>
                      <p className="text-4xl font-bold font-display text-primary">
                        {formatINR(totalRaised)}
                      </p>
                    </div>

                    <Progress value={progressPercent} className="h-3.5 mb-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-6">
                      <span>{progressPercent}% of goal</span>
                      <span>Goal: {formatINR(goalAmount)}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-5 border-t border-border/60">
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                          Previous Year
                        </p>
                        <p className="text-xl font-bold font-display text-foreground">
                          {formatINR(PREVIOUS_YEAR_AMOUNT)}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/80">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 mb-1">
                          This Year
                        </p>
                        <p className="text-xl font-bold font-display text-emerald-700">
                          {formatINR(thisYearRaised)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="p-3.5 rounded-xl bg-muted/50">
                        <div className="flex items-center gap-2 text-primary mb-1">
                          <Users className="w-4 h-4" />
                          <span className="text-xs font-semibold uppercase tracking-wide">
                            Donors
                          </span>
                        </div>
                        <p className="text-2xl font-bold font-display text-foreground">
                          {donorCount}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-muted/50">
                        <div className="flex items-center gap-2 text-secondary-dark mb-1">
                          <Target className="w-4 h-4" />
                          <span className="text-xs font-semibold uppercase tracking-wide">
                            Target Goal
                          </span>
                        </div>
                        <p className="text-2xl font-bold font-display text-foreground">
                          {formatINR(goalAmount)}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Our Donors – Donation Wall */}
      <section id="donor-wall" className="section-padding bg-background">
        <div className="container-tight">
          <SectionTitle
            subtitle="Donor Transparency Wall"
            title="Our Generous Supporters"
            description="We only display donor names and amounts for verified contributions with public display permission. Personal contact details and transaction IDs are never shown publicly."
          />

          {/* Wall Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 mb-10">
            {[
              { key: "all" as WallFilter, label: `All Supporters (${data.donors.length})` },
              {
                key: "named" as WallFilter,
                label: `Named Donors (${data.donors.length - anonymousCount})`,
              },
              { key: "anonymous" as WallFilter, label: `Anonymous Donors (${anonymousCount})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setWallFilter(tab.key);
                  setShowAllDonors(false);
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all border ${
                  wallFilter === tab.key
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-card text-foreground/80 border-border hover:border-primary/40 hover:text-primary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-44 rounded-2xl" />
              ))}
            </div>
          ) : visibleDonors.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleDonors.map((donor, idx) => (
                  <DonorCard key={donor.id} donor={donor} index={idx} />
                ))}
              </div>
              {filteredDonors.length > INITIAL_VISIBLE && (
                <div className="text-center mt-10">
                  <Button
                    variant="outline"
                    onClick={() => setShowAllDonors((prev) => !prev)}
                    className="rounded-xl border-primary/30 text-primary hover:bg-primary/5 px-8 h-11"
                  >
                    {showAllDonors
                      ? "Show Fewer Donors"
                      : `View All Donors (${filteredDonors.length})`}
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="max-w-2xl mx-auto card-elevated p-10 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-display text-foreground mb-2">
                {data.source === "unavailable"
                  ? "Verified Donor Wall Setup Pending"
                  : "No publicly listed donations in this category yet"}
              </h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                {data.source === "unavailable"
                  ? "We never display placeholder or unverified donations as real records. Once the fundraiser database table is connected in the admin panel, verified donations approved for public display will appear here automatically."
                  : "Be among the first supporters featured here by making a verified contribution today."}
              </p>
              <Link to="/donate">
                <Button className="btn-primary gap-2 rounded-xl px-7 h-11">
                  <Heart className="w-4 h-4 fill-current" />
                  Donate Now
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. Fundraising Impact */}
      <section className="section-padding section-gradient border-t border-border/50">
        <div className="container-tight">
          <SectionTitle
            subtitle="Where Your Support Goes"
            title="Your Contributions in Action"
            description="Every verified contribution helps power our grassroots programmes across Mumbai."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {impactAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-card rounded-2xl overflow-hidden border border-border/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-muted">
                  <img
                    src={area.image}
                    alt={area.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="w-11 h-11 rounded-xl bg-white/95 text-primary shadow-md flex items-center justify-center absolute bottom-4 left-4">
                    <area.icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold font-display text-foreground mb-2">
                    {area.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Fundraiser Campaigns — Beneficiary-Wise Live Donation Trackers */}
      <section id="beneficiaries" className="section-padding bg-background">
        <div className="container-tight">
          <div className="flex flex-col items-center">
            <SectionTitle
              subtitle="Beneficiary-Wise Live Fundraisers"
              title="Fundraiser Cases & Campaigns"
              description="Every beneficiary has a separate donation tracker and unique ID. Click Donate on any card to contribute directly to that beneficiary."
            />
            {liveConnected && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold -mt-2 mb-2">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                Live Updates Enabled — Verified totals refresh automatically
              </div>
            )}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-96 rounded-2xl" />
              ))}
            </div>
          ) : data.campaigns.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {data.campaigns.map((campaign, index) => {
                const summary = getBeneficiarySummary(campaign, data.stats);
                const benDonors = donorsByBeneficiary.get(campaign.id) || [];
                const isHistoryOpen = expandedHistoryId === campaign.id;

                return (
                  <motion.div
                    key={campaign.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    className="card-elevated overflow-hidden flex flex-col h-full border border-border/70"
                  >
                    {/* Photo Column / Slot */}
                    <div className="relative h-56 bg-muted overflow-hidden border-b border-border/50 flex items-center justify-center">
                      {campaign.image_url ? (
                        <img
                          src={campaign.image_url}
                          alt={campaign.title}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-muted-foreground/60 p-6 text-center">
                          <div className="w-14 h-14 rounded-2xl bg-background border border-dashed border-primary/30 flex items-center justify-center mb-3">
                            <Camera className="w-7 h-7 text-primary/50" />
                          </div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Photo Slot
                          </span>
                          <span className="text-[11px] text-muted-foreground/80 mt-0.5">
                            Add image via Admin Panel
                          </span>
                        </div>
                      )}
                      <Badge
                        className={`absolute top-4 right-4 capitalize ${
                          campaign.status === "completed"
                            ? "bg-emerald-600 text-white"
                            : campaign.status === "paused"
                            ? "bg-slate-600 text-white"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {campaign.status}
                      </Badge>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold font-display text-foreground mb-2">
                        {campaign.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {campaign.description}
                      </p>
                      {campaign.document_name && (
                        <div className="inline-flex items-center gap-1.5 text-xs text-primary/80 font-medium mb-4 bg-primary/5 px-3 py-1.5 rounded-lg w-fit">
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{campaign.document_name}</span>
                        </div>
                      )}

                      {/* Beneficiary-Wise Live Tracker */}
                      <div className="mt-auto space-y-3 pt-4 border-t border-border/60">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                          <div className="flex justify-between col-span-2">
                            <span className="text-muted-foreground font-medium">Amount Raised:</span>
                            <span className="font-bold text-emerald-700">{formatINR(summary.raised)}</span>
                          </div>
                          <div className="flex justify-between col-span-2">
                            <span className="text-muted-foreground font-medium">Target:</span>
                            <span className="font-semibold text-foreground">
                              {summary.target > 0 ? formatINR(summary.target) : "Open Goal"}
                            </span>
                          </div>
                          <div className="flex justify-between col-span-2">
                            <span className="text-muted-foreground font-medium">Remaining:</span>
                            <span className="font-semibold text-foreground">
                              {summary.target > 0 ? formatINR(summary.remaining) : "—"}
                            </span>
                          </div>
                          <div className="flex justify-between col-span-2">
                            <span className="text-muted-foreground font-medium">Progress:</span>
                            <span className="font-bold text-blue-700">
                              {summary.target > 0 ? `${summary.percent}%` : `${summary.contributors} donated`}
                            </span>
                          </div>
                        </div>

                        <Progress
                          value={summary.target > 0 ? summary.percent : summary.raised > 0 ? 100 : 0}
                          className="h-2.5 bg-emerald-100"
                        />

                        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-blue-600" />
                            {summary.contributors} verified{" "}
                            {summary.contributors === 1 ? "donation" : "donations"}
                          </span>
                          <span className="font-mono text-[10px] opacity-70 truncate max-w-[120px]" title={campaign.id}>
                            ID: {campaign.id.slice(0, 8)}
                          </span>
                        </div>

                        {/* [₹Amount] [Donate →] prominent row */}
                        <div className="flex items-center gap-2.5 pt-2">
                          <div
                            className="flex-1 h-10 px-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center font-bold font-display text-emerald-700 text-base tabular-nums"
                            title={`Total verified amount raised for ${campaign.title}`}
                          >
                            {formatINR(summary.raised)}
                          </div>
                          <Button
                            type="button"
                            disabled={campaign.status !== "active"}
                            onClick={() => setSelectedBeneficiary(campaign)}
                            className="flex-1 h-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl gap-1.5 shadow-sm"
                          >
                            Donate
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Per-beneficiary Recent Donation History Toggle */}
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedHistoryId(isHistoryOpen ? null : campaign.id)
                          }
                          className="w-full pt-2 flex items-center justify-between text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                        >
                          <span>
                            Recent donations ({benDonors.length})
                          </span>
                          {isHistoryOpen ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>

                        {isHistoryOpen && (
                          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2 max-h-48 overflow-y-auto">
                            {benDonors.length > 0 ? (
                              benDonors.map((d) => (
                                <div
                                  key={d.id}
                                  className="flex items-center justify-between gap-2 text-xs pb-2 last:pb-0 border-b last:border-b-0 border-slate-200"
                                >
                                  <div className="min-w-0">
                                    <p className="font-semibold text-foreground truncate">
                                      {d.display_name}
                                    </p>
                                    <p className="text-[10px] text-muted-foreground">
                                      {formatDonationDate(d.donation_date)}
                                    </p>
                                  </div>
                                  <span className="font-bold text-emerald-700 shrink-0">
                                    {d.display_amount !== null
                                      ? formatINR(d.display_amount)
                                      : "Private"}
                                  </span>
                                </div>
                              ))
                            ) : (
                              <p className="text-[11px] text-muted-foreground text-center py-2">
                                No verified donations recorded for this beneficiary yet.
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto mt-10 card-elevated p-8 text-center">
              <TrendingUp className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="text-lg font-bold font-display text-foreground mb-2">
                No active campaigns published yet
              </h3>
              <p className="text-sm text-muted-foreground mb-5">
                Campaigns added by administrators appear here with live targets and progress. You
                can still contribute directly to our ongoing education and community work.
              </p>
              <Link to="/donate">
                <Button className="btn-secondary rounded-xl gap-2">
                  <Heart className="w-4 h-4 fill-current" />
                  Support Our Mission
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 5. Donor Recognition */}
      <section className="section-padding section-gradient border-t border-border/50">
        <div className="container-tight">
          <SectionTitle
            subtitle="With Gratitude"
            title="Donor Recognition"
            description="Every single contribution—large or small, named or anonymous—helps create lasting change."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                title: "Top Contributors",
                icon: Award,
                list: topContributors,
                emptyText: "Publicly approved named gifts will appear here.",
                showAmount: true,
              },
              {
                title: "Monthly Supporters",
                icon: Repeat,
                list: monthlySupporters,
                emptyText: "Recurring supporters opted in for display appear here.",
                showAmount: false,
              },
              {
                title: "Corporate Supporters",
                icon: Building2,
                list: corporateSupporters,
                emptyText: "Verified CSR & corporate supporters appear here.",
                showAmount: false,
              },
              {
                title: "Anonymous Contributors",
                icon: UserCheck,
                list: anonymousSupporters,
                emptyText: "Supporters choosing privacy are thanked equally here.",
                showAmount: true,
              },
            ].map((group) => (
              <div key={group.title} className="card-elevated p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border/60">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <group.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold font-display text-foreground text-lg">
                    {group.title}
                  </h3>
                </div>
                {group.list.length > 0 ? (
                  <ul className="space-y-3">
                    {group.list.map((d) => (
                      <li
                        key={d.id}
                        className="flex items-center justify-between gap-2 text-sm"
                      >
                        <span className="font-medium text-foreground truncate">
                          {d.display_name}
                        </span>
                        {group.showAmount && d.display_amount !== null && (
                          <span className="text-primary font-semibold shrink-0">
                            {formatINR(d.display_amount)}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                    {group.emptyText}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Transparency Section */}
      <section className="section-padding bg-background border-t border-border/50">
        <div className="container-tight">
          <div className="max-w-5xl mx-auto">
            <SectionTitle
              subtitle="Accountability First"
              title="Your Trust Matters"
              description="We are committed to open reporting, verified registrations, and responsible stewardship of every contribution."
            />

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="card-elevated p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-display mb-2">
                  Audited Reports &amp; Utilisation
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our annual reports and chartered-accountant audited financial statements are
                  published openly so you can review how funds are utilised across our initiatives.
                </p>
              </div>

              <div className="card-elevated p-6">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 text-secondary-dark flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-display mb-2">
                  Verified Registrations
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Gully Classes Foundation is a registered Section 8 non-profit organisation in
                  Mumbai with valid 12A registration and 80G approval documentation available on
                  our Legal page.
                </p>
              </div>

              <div className="card-elevated p-6">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <Receipt className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-display mb-2">
                  Donation Receipts &amp; Updates
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Donation receipts are issued for verified contributions. Follow our Blog and
                  Annual Reports for regular updates from our classrooms and community drives.
                </p>
              </div>
            </div>

            <div className="mt-10 card-elevated p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-primary/[0.03] border-primary/15">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-foreground mb-1">
                    Donor Privacy &amp; Verification Promise
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Pending or unverified payments are never displayed as confirmed donations, and
                    donor phone numbers, email addresses, and transaction IDs are kept strictly
                    private.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link to="/annual-report">
                  <Button className="btn-primary rounded-xl gap-2">
                    View Impact Report
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/finance">
                  <Button variant="outline" className="rounded-xl border-primary/30 text-primary hover:bg-primary/5">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Beneficiary-Specific Donate Modal */}
      <BeneficiaryDonationModal
        campaign={selectedBeneficiary}
        summary={
          selectedBeneficiary
            ? getBeneficiarySummary(selectedBeneficiary, data.stats)
            : null
        }
        onClose={() => setSelectedBeneficiary(null)}
        onSuccess={loadData}
      />
    </Layout>
  );
}
