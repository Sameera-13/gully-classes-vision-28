import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";
import {
    X,
    MapPin,
    Users,
    IndianRupee,
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    Eye,
    Tag,
    CalendarDays,
    ShieldCheck,
    BadgeCheck,
    Search,
    Lock,
    FileText,
    Quote,
    ArrowLeft,
    ArrowRight,
} from "lucide-react";

// ── Asset imports ─────────────────────────────────────────────────────────────
import rationCover from "@/assets/poverty-alleviation-ration.jpg";
import rationGal1 from "@/assets/poverty-alleviation.jpg";
import rationGal2 from "@/assets/poverty-alleviation-new.jpg";
import rationGal3 from "@/assets/community-development-new.jpg";

import educationCover from "@/assets/education-class.jpg";
import educationGal1 from "@/assets/children-group-joy.jpg";

import medicalGal1 from "@/assets/child-development-new.jpg";
import medicalGal2 from "@/assets/menstrual-hygiene.jpg";
import medicalGal3 from "@/assets/community-visit-walk.jpg";

// ── Types ─────────────────────────────────────────────────────────────────────
interface UtilizationItem {
    label: string;
    amount: string;
    percent: number;
    color: string;
}

interface ImpactActivity {
    id: string;
    title: string;
    program: string;
    amountUtilized?: string;
    amountRaw?: number;
    beneficiaries?: string;
    beneficiariesRaw?: number;
    location: string;
    date: string;
    verificationStatus: string;
    coverImage: string;
    galleryImages: string[];
    galleryCaptions: string[];
    description: string;
    storyQuote: string;
    storyName: string;
    storyRole: string;
    utilizationBreakdown?: UtilizationItem[];
    programColor: string;
    programBg: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────
const activities: ImpactActivity[] = [
    {
        id: "ration",
        title: "Dry Ration Kit Distribution",
        program: "Poverty Relief",
        amountUtilized: "₹30,000",
        amountRaw: 30000,
        beneficiaries: "30 Families",
        beneficiariesRaw: 30,
        location: "Ghatkopar, Mumbai",
        date: "Feb 2026",
        verificationStatus: "Field Verified",
        coverImage: rationCover,
        galleryImages: [rationCover, rationGal1, rationGal2, rationGal3],
        galleryCaptions: [
            "Ration kits staged for distribution — Ghatkopar community centre",
            "Volunteers handing out kits to families",
            "Beneficiary families receiving monthly essentials",
            "Community gathering after distribution event",
        ],
        description:
            "We distributed ration to 30 families in amount of ₹30,000 in Ghatkopar near our Community Centre in Feb 2026.",
        storyQuote:
            "We had nothing left after my husband lost work. The ration kit fed my four children for the whole month. Allah bless the team.",
        storyName: "Taslim Shaikh",
        storyRole: "Beneficiary, Ghatkopar",
        utilizationBreakdown: [
            { label: "Food Supplies", amount: "₹30,000", percent: 100, color: "bg-amber-500" },
        ],
        programColor: "text-amber-700",
        programBg: "bg-amber-50 border-amber-200",
    },
    {
        id: "education",
        title: "Education Fees & Supplies",
        program: "Education",
        amountUtilized: "₹25,000",
        amountRaw: 25000,
        beneficiaries: "1 Child",
        beneficiariesRaw: 1,
        location: "Mumbai & Rajasthan",
        date: "March 2026",
        verificationStatus: "Audited & Certified",
        coverImage: educationCover,
        galleryImages: [educationCover, educationGal1],
        galleryCaptions: [
            "Classroom session at our Ghatkopar Gully Classes centre",
            "Children receiving education kits",
        ],
        description:
            "Your Zakat directly covered school admission fees for 1 underprivileged child across our Gully Classes centres in Mumbai and Rajasthan. This child would have dropped out without this support. The beneficiary was individually assessed and enrolled in our ongoing education program.",
        storyQuote:
            "I wanted to study but we could not afford books. Gully Classes gave me everything — now I am top of my class.",
        storyName: "Zaid A.",
        storyRole: "Student",
        utilizationBreakdown: [
            { label: "School Fees", amount: "₹25,000", percent: 100, color: "bg-blue-500" },
        ],
        programColor: "text-blue-700",
        programBg: "bg-blue-50 border-blue-200",
    },
    {
        id: "medical",
        title: "Medical & Health Support",
        program: "Health & Hygiene",
        location: "Mumbai and Rajasthan",
        date: "December 2024",
        verificationStatus: "Field Verified",
        coverImage: medicalGal1,
        galleryImages: [medicalGal1, medicalGal2, medicalGal3],
        galleryCaptions: [
            "Child development session underway",
            "Menstrual hygiene awareness session for adolescent girls",
            "Community health walk with our team",
        ],
        description:
            "We facilitated free medical consultations, health checkups, and hygiene kit distribution for over 200 individuals in underserved communities. Menstrual hygiene awareness sessions were also conducted for adolescent girls, breaking taboos and promoting health equity. All medical activities were supervised by certified healthcare professionals.",
        storyQuote:
            "No one had ever explained these things to us properly. The awareness session changed how I and my daughters think about our health.",
        storyName: "Saira J.",
        storyRole: "Community Member, Bandra",
        programColor: "text-emerald-700",
        programBg: "bg-emerald-50 border-emerald-200",
    },
];


// ── Count-Up Hook ─────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1200, active = false) {
    const [value, setValue] = useState(0);
    const raf = useRef<number | null>(null);

    useEffect(() => {
        if (!active) { setValue(0); return; }
        let start: number | null = null;
        const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const elapsed = timestamp - start;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) {
                raf.current = requestAnimationFrame(step);
            }
        };
        raf.current = requestAnimationFrame(step);
        return () => { if (raf.current) cancelAnimationFrame(raf.current); };
    }, [target, duration, active]);

    return value;
}

// ── Animated Stat Card ────────────────────────────────────────────────────────
const AnimatedAmountStat = ({ activity, open }: { activity: ImpactActivity; open: boolean }) => {
    if (activity.amountRaw === undefined || activity.amountUtilized === undefined) return null;
    const countedAmount = useCountUp(activity.amountRaw, 1200, open);
    const formatted = "₹" + countedAmount.toLocaleString("en-IN");

    return (
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl px-5 py-4 relative">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
                <IndianRupee className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">Amount Utilized</span>
                {/* Verification badges */}
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[9px] font-bold border border-emerald-200">
                    <BadgeCheck className="w-3 h-3" />
                    Audited
                </span>
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[9px] font-bold border border-teal-200">
                    <Search className="w-3 h-3" />
                    Field Verified
                </span>
            </div>
            <div className="text-2xl font-bold text-slate-800 tabular-nums">{formatted}</div>
        </div>
    );
};

const AnimatedBeneficiaryStat = ({ activity, open }: { activity: ImpactActivity; open: boolean }) => {
    if (activity.beneficiariesRaw === undefined || activity.beneficiaries === undefined) return null;
    const counted = useCountUp(activity.beneficiariesRaw, 1200, open);
    const label = activity.beneficiaries.replace(/\d[\d,+]*/, counted.toLocaleString("en-IN"));

    return (
        <div className="bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4">
            <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Beneficiaries</span>
            </div>
            <div className="text-2xl font-bold text-slate-800 tabular-nums">{label}</div>
        </div>
    );
};

// ── Modal Component ───────────────────────────────────────────────────────────
const ImpactModal = ({
    activity,
    onClose,
    onPrev,
    onNext,
    hasPrev,
    hasNext,
}: {
    activity: ImpactActivity;
    onClose: () => void;
    onPrev: () => void;
    onNext: () => void;
    hasPrev: boolean;
    hasNext: boolean;
}) => {
    const [activeImg, setActiveImg] = useState(0);
    const [open, setOpen] = useState(false);

    // Reset gallery index when activity changes
    useEffect(() => { setActiveImg(0); }, [activity.id]);

    // Trigger count-up after mount
    useEffect(() => {
        const t = setTimeout(() => setOpen(true), 100);
        return () => clearTimeout(t);
    }, [activity.id]);

    const prev = useCallback(() => setActiveImg((i) => Math.max(0, i - 1)), []);
    const next = useCallback(
        () => setActiveImg((i) => Math.min(activity.galleryImages.length - 1, i + 1)),
        [activity.galleryImages.length]
    );

    // Keyboard navigation
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [onClose, prev, next]);

    // Prevent body scroll
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = ""; };
    }, []);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                onClick={(e) => e.target === e.currentTarget && onClose()}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 24 }}
                    transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                    className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-y-auto"
                >
                    {/* ── Hero image with nav ── */}
                    <div className="relative aspect-video bg-slate-100">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={activeImg}
                                initial={{ opacity: 0, scale: 1.04 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.4 }}
                                src={activity.galleryImages[activeImg]}
                                alt={activity.title}
                                className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
                            />
                        </AnimatePresence>

                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

                        {/* Photo Caption */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`caption-${activeImg}`}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.3 }}
                                className="absolute bottom-10 left-4 right-14 pointer-events-none"
                            >
                                <p className="text-white text-xs font-medium drop-shadow-md leading-snug bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full inline-block">
                                    {activity.galleryCaptions[activeImg]}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors backdrop-blur-sm z-10"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Program badge */}
                        <div className="absolute top-4 left-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${activity.programBg} ${activity.programColor}`}>
                                {activity.program}
                            </span>
                        </div>

                        {/* Image counter */}
                        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm">
                            {activeImg + 1} / {activity.galleryImages.length}
                        </div>

                        {/* Nav arrows */}
                        {activity.galleryImages.length > 1 && (
                            <>
                                <button
                                    onClick={prev}
                                    disabled={activeImg === 0}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center disabled:opacity-30 backdrop-blur-sm transition-all"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={next}
                                    disabled={activeImg === activity.galleryImages.length - 1}
                                    className="absolute right-14 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center disabled:opacity-30 backdrop-blur-sm transition-all"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </>
                        )}
                    </div>

                    {/* ── Thumbnail strip ── */}
                    <div className="flex gap-2 px-5 pt-4 overflow-x-auto scrollbar-hide">
                        {activity.galleryImages.map((img, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveImg(i)}
                                className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all duration-200 ${i === activeImg
                                    ? "border-emerald-500 shadow-md shadow-emerald-200"
                                    : "border-transparent opacity-60 hover:opacity-90"
                                    }`}
                            >
                                <img
                                    src={img}
                                    alt={`Gallery ${i + 1}`}
                                    className="w-full h-full object-cover object-[center_35%]"
                                />
                            </button>
                        ))}
                    </div>

                    {/* ── Scrollable Content ── */}
                    <div className="px-6 py-5 space-y-5">

                        {/* Title */}
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-2">{activity.title}</h2>

                            {/* ── 1. Impact Summary Strip ── */}
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-full px-3 py-1">
                                    <MapPin className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                                    {activity.location}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-full px-3 py-1">
                                    <CalendarDays className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                                    {activity.date}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full px-3 py-1 font-semibold">
                                    <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
                                    {activity.verificationStatus}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-full px-3 py-1">
                                    <Tag className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                                    {activity.program}
                                </span>
                            </div>
                        </div>

                        {/* ── 6. Stats with Count-Up + 5. Verification Badges ── */}
                        {(activity.amountRaw !== undefined || activity.beneficiariesRaw !== undefined) && (
                            <div className="grid grid-cols-2 gap-3">
                                <AnimatedAmountStat activity={activity} open={open} />
                                <AnimatedBeneficiaryStat activity={activity} open={open} />
                            </div>
                        )}

                        {/* ── 3. Fund Utilization Breakdown ── */}
                        {activity.utilizationBreakdown && activity.utilizationBreakdown.length > 0 && (
                            <div className="bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <IndianRupee className="w-4 h-4 text-slate-500" />
                                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Fund Utilization Breakdown</span>
                                </div>
                                <div className="space-y-3">
                                    {activity.utilizationBreakdown.map((item, i) => (
                                        <div key={i}>
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs font-medium text-slate-600">{item.label}</span>
                                                <span className="text-xs font-bold text-slate-700">{item.amount}</span>
                                            </div>
                                            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${item.percent}%` }}
                                                    transition={{ duration: 0.9, delay: i * 0.15, ease: "easeOut" }}
                                                    className={`h-full rounded-full ${item.color}`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-[10px] text-slate-400 mt-3 leading-snug">
                                    Breakdown is based on actual expenditure reported by our field team and cross-verified by our accounts office.
                                </p>
                            </div>
                        )}

                        {/* Description */}
                        <p className="text-slate-600 leading-relaxed text-sm">{activity.description}</p>

                        {/* ── 4. Beneficiary Story Block ── */}
                        <div className="relative bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl px-5 py-4">
                            <Quote className="w-8 h-8 text-emerald-200 absolute top-3 right-4 flex-shrink-0" />
                            <p className="text-slate-700 text-sm italic leading-relaxed pr-8 mb-3">
                                "{activity.storyQuote}"
                            </p>
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-800 font-bold text-xs flex-shrink-0">
                                    {activity.storyName.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-800 leading-none">{activity.storyName}</p>
                                    <p className="text-[10px] text-slate-500 mt-0.5">{activity.storyRole}</p>
                                </div>
                            </div>
                        </div>

                        <div className="h-px bg-slate-100" />

                        {/* ── 7. Prev / Next Navigation ── */}
                        <div className="flex items-center justify-between gap-3">
                            <button
                                onClick={onPrev}
                                disabled={!hasPrev}
                                className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors group"
                            >
                                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                                Previous Impact
                            </button>
                            <button
                                onClick={onNext}
                                disabled={!hasNext}
                                className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-emerald-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors group"
                            >
                                Next Impact
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        </div>
                    </div>

                    {/* ── 8. Transparency Trust Footer ── */}
                    <div className="flex-shrink-0 bg-slate-50 border-t border-slate-100 px-6 py-3">
                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                                100% Zakat Compliant
                            </span>
                            <span className="w-px h-4 bg-slate-200 hidden sm:block" />
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                                Field Verified Records
                            </span>
                            <span className="w-px h-4 bg-slate-200 hidden sm:block" />
                            <a
                                href="/annual-report"
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 hover:underline underline-offset-2 transition"
                            >
                                <FileText className="w-3.5 h-3.5" />
                                View Annual Report
                            </a>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

// ── Impact Card ───────────────────────────────────────────────────────────────
const ImpactCard = ({
    activity,
    index,
    onClick,
}: {
    activity: ImpactActivity;
    index: number;
    onClick: () => void;
}) => (
    <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        onClick={onClick}
        className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-emerald-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
    >
        {/* Cover photo */}
        <div className="relative h-56 overflow-hidden bg-slate-100">
            <img
                src={activity.coverImage}
                alt={activity.title}
                className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-500"
            />
            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none z-20" />
            {/* Program badge */}
            <div className="absolute top-3 left-3 z-30">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border shadow-sm ${activity.programBg} ${activity.programColor}`}>
                    {activity.program}
                </span>
            </div>
            {/* View icon */}
            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 z-30">
                <Eye className="w-4 h-4 text-white" />
            </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
            <h3 className="font-bold text-slate-900 text-base leading-snug mb-2 group-hover:text-emerald-700 transition-colors">
                {activity.title}
            </h3>

            <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-4">
                <MapPin className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <span>{activity.location}</span>
            </div>

            {/* Divider */}
            <div className="h-px bg-slate-100 mb-4" />

            {/* Stats */}
            {(activity.amountUtilized || activity.beneficiaries) ? (
                <div className="grid grid-cols-2 gap-3 mt-auto">
                    {activity.amountUtilized && (
                        <div>
                            <div className="flex items-center gap-1 mb-0.5">
                                <IndianRupee className="w-3 h-3 text-emerald-600" />
                                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Utilized</span>
                            </div>
                            <div className="font-bold text-slate-800 text-sm">{activity.amountUtilized}</div>
                        </div>
                    )}
                    {activity.beneficiaries && (
                        <div>
                            <div className="flex items-center gap-1 mb-0.5">
                                <Users className="w-3 h-3 text-slate-400" />
                                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Reached</span>
                            </div>
                            <div className="font-bold text-slate-800 text-sm">{activity.beneficiaries}</div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="mt-auto" />
            )}

            {/* CTA */}
            <div className="mt-4 flex items-center gap-1.5 text-emerald-600 text-xs font-semibold group-hover:gap-2.5 transition-all duration-200">
                <ExternalLink className="w-3.5 h-3.5" />
                View Full Impact
            </div>
        </div>
    </motion.div>
);

// ── Main Section ──────────────────────────────────────────────────────────────
export const ZakatImpact = () => {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const selectedActivity = selectedIndex !== null ? activities[selectedIndex] : null;

    const openAt = (index: number) => setSelectedIndex(index);
    const closeModal = () => setSelectedIndex(null);
    const goPrev = () => setSelectedIndex((i) => (i !== null && i > 0 ? i - 1 : i));
    const goNext = () => setSelectedIndex((i) => (i !== null && i < activities.length - 1 ? i + 1 : i));

    return (
        <section className="py-20 bg-slate-50 relative overflow-hidden">
            {/* Subtle background pattern */}
            <div
                className="absolute inset-0 opacity-[0.025]"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at 1px 1px, rgb(0,0,0) 1px, transparent 0)",
                    backgroundSize: "28px 28px",
                }}
            />

            <div className="container px-4 mx-auto relative z-10">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold tracking-widest uppercase mb-4 border border-emerald-100 shadow-sm">
                            Fund Utilization
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-800 mb-4 tracking-tight leading-tight">
                            Zakat in Action —{" "}
                            <span className="text-emerald-700">Real Impact</span>
                        </h2>
                        <p className="text-slate-500 text-lg leading-relaxed">
                            Every rupee of your Zakat is accounted for and directed toward real, verified
                            activities. Click any card to see photos, beneficiaries, and full details.
                        </p>
                    </motion.div>
                </div>

                {/* Card grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activities.map((activity, index) => (
                        <ImpactCard
                            key={activity.id}
                            activity={activity}
                            index={index}
                            onClick={() => openAt(index)}
                        />
                    ))}
                </div>

                {/* Bottom transparency note */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-12 text-center"
                >
                    <p className="text-slate-400 text-sm">
                        All utilization figures are published in our{" "}
                        <a
                            href="/annual-report"
                            className="text-emerald-600 font-semibold hover:underline underline-offset-2"
                        >
                            Annual Impact Report
                        </a>
                        . 100% of Zakat reaches verified beneficiaries — zero admin deduction.
                    </p>
                </motion.div>
            </div>

            {/* Modal */}
            {selectedActivity && (
                <ImpactModal
                    activity={selectedActivity}
                    onClose={closeModal}
                    onPrev={goPrev}
                    onNext={goNext}
                    hasPrev={selectedIndex !== null && selectedIndex > 0}
                    hasNext={selectedIndex !== null && selectedIndex < activities.length - 1}
                />
            )}
        </section>
    );
};
