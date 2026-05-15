import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams, Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Users, ArrowLeft, CheckCircle2, Loader2, Navigation, ExternalLink, Instagram } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import { safaiJourneyData } from "@/data/safaiJourneyData";
import { useToast } from "@/hooks/use-toast";
import { getApiUrl } from "@/lib/api";
import heroImg from "@/assets/beach-cleanup-group.jpg";

const SafaiYatraRegister = () => {
    const { dayNumber } = useParams();
    const [searchParams] = useSearchParams();
    const { toast } = useToast();

    // Determine initial location and day from URL params or search params
    const getInitialData = () => {
        if (dayNumber) {
            const dayInt = parseInt(dayNumber);
            const dayData = safaiJourneyData.find(d => d.day === dayInt);
            if (dayData) {
                return { location: dayData.locationName, day: dayData.day };
            }
        }
        
        const prefilledLocation = searchParams.get("location") || "";
        const prefilledDay = searchParams.get("day") || "";
        return {
            location: prefilledLocation,
            day: prefilledDay ? parseInt(prefilledDay) : 0
        };
    };

    const initialData = getInitialData();

    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone: "",
        location: initialData.location,
        day: initialData.day,
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [registrationCount, setRegistrationCount] = useState<number>(0);
    const [totalCount, setTotalCount] = useState<number>(0);

    // Fetch registration counts
    useEffect(() => {
        fetchCounts();
    }, [formData.location]);

    const fetchCounts = async () => {
        try {
            console.log("Fetching registration counts...");
            let total = 0;
            let locCount = 0;

            // 1. Try primary table (direct Supabase)
            const { count: pTotal, error: pErr } = await supabase
                .from("safai_yatra_registrations")
                .select("*", { count: "exact", head: true });

            if (!pErr) {
                total += (pTotal || 0);
                if (formData.location) {
                    const { count: pLoc } = await supabase
                        .from("safai_yatra_registrations")
                        .select("*", { count: "exact", head: true })
                        .eq("location", formData.location);
                    locCount += (pLoc || 0);
                }
            } else {
                console.warn("Direct Supabase query failed (possibly RLS):", pErr);
            }

            // 2. Try fallback table (volunteers)
            const { count: fTotal, error: fErr } = await supabase
                .from("volunteers")
                .select("*", { count: "exact", head: true })
                .ilike("interest", "%Safai Yatra%");

            if (!fErr) {
                total += (fTotal || 0);
                if (formData.location) {
                    const { count: fLoc } = await supabase
                        .from("volunteers")
                        .select("*", { count: "exact", head: true })
                        .ilike("interest", `%Safai Yatra%${formData.location}%`);
                    locCount += (fLoc || 0);
                }
            }

            // 3. ═══ API FALLBACK (Critical for live site where RLS blocks SELECT) ═══
            // If direct Supabase returned zero or failed, try the backend API
            if (total === 0) {
                console.log("Supabase direct count returned 0, attempting API fallback...");
                try {
                    const statsUrl = getApiUrl("/api/safai-yatra-stats");
                    const response = await fetch(statsUrl);
                    if (response.ok) {
                        const statsData = await response.json();
                        console.log("API Stats data received:", statsData);
                        if (statsData.success) {
                            total = statsData.total;
                        }
                    }
                } catch (apiErr) {
                    console.error("API count fallback failed:", apiErr);
                }
            }

            console.log(`Final counts: total=${total}, location=${locCount}`);
            setTotalCount(total);
            setRegistrationCount(locCount);
        } catch (err) {
            console.error("Error fetching counts:", err);
        }
    };

    const handleDayChange = (dayNum: number) => {
        const dayData = safaiJourneyData.find((d) => d.day === dayNum);
        if (dayData) {
            setFormData({
                ...formData,
                location: dayData.locationName,
                day: dayData.day,
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.full_name || !formData.email || !formData.phone || !formData.location) {
            toast({
                title: "Missing Fields",
                description: "Please fill in all required fields.",
                variant: "destructive",
            });
            return;
        }

        setIsSubmitting(true);

        try {
            const url = getApiUrl("/api/safai-yatra-register");
            let success = false;
            let resultData: any = null;

            // 1. Primary Attempt: Use Serverless API
            try {
                const response = await fetch(url, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                });

                if (response.ok) {
                    resultData = await response.json();
                    success = true;
                    console.log("Registered via API:", resultData);
                } else {
                    console.warn(`API responded with ${response.status}. Trying frontend fallback...`);
                }
            } catch (apiErr) {
                console.warn("API registration failed, attempting frontend fallback:", apiErr);
            }

            // 2. Fallback Attempt: Direct Supabase Insert (only if API failed)
            if (!success) {
                console.log("Directing registration to Supabase from frontend...");
                const { error: pErr } = await supabase
                    .from("safai_yatra_registrations")
                    .insert([{
                        full_name: formData.full_name.trim(),
                        email: formData.email.trim(),
                        phone: formData.phone.trim(),
                        location: formData.location,
                        day: formData.day,
                        message: formData.message || "Public Registration (Frontend Fallback)"
                    }]);

                if (pErr) {
                    console.warn("Primary Supabase table failed, trying volunteers table...");
                    const names = formData.full_name.trim().split(/\s+/);
                    const { error: fErr } = await supabase
                        .from("volunteers")
                        .insert([{
                            first_name: names[0] || "Volunteer",
                            last_name: names.slice(1).join(" ") || "User",
                            email: formData.email.trim(),
                            phone: formData.phone.trim(),
                            interest: `Safai Yatra: ${formData.location}`,
                            message: formData.message || "Safai Yatra Registration (Manual Fallback)",
                            status: 'pending'
                        }]);

                    if (fErr) throw new Error("Could not connect to registration server. Please check your internet or try again later.");
                    console.log("Registered via frontend volunteers fallback");
                } else {
                    console.log("Registered via frontend primary fallback");
                }
                success = true;
            }

            if (success) {
                setIsSuccess(true);
                fetchCounts();
                toast({
                    title: "Registration Successful! 🎉",
                    description: `You have been registered for the cleanup at ${formData.location}.`,
                });
            }
        } catch (err: unknown) {
            console.error("Critical registration error:", err);
            const errorMsg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
            toast({
                title: "Registration Failed",
                description: errorMsg,
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    // Find day info for display
    const selectedDayInfo = safaiJourneyData.find(
        (d) => d.day === formData.day
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <Helmet>
                <title>Register for Safai Yatra | Gully Classes Foundation</title>
                <meta
                    name="description"
                    content="Register as a volunteer for the Safai Yatra environmental movement. Join the journey for a cleaner Mumbai, Navi Mumbai, and Thane."
                />
                <meta name="keywords" content="Volunteer Mumbai, Safai Yatra Registration, Clean Mumbai, NGO Volunteer, Beach Cleanup Volunteer" />
                <link rel="canonical" href="https://www.gcfindia.in/safai-yatra/register" />
                <meta property="og:title" content="Register for Safai Yatra | Gully Classes Foundation" />
                <meta property="og:description" content="Register as a volunteer for the Safai Yatra environmental movement. Join the journey for a cleaner Mumbai, Navi Mumbai, and Thane." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.gcfindia.in/safai-yatra/register" />
                <meta property="og:image" content="https://www.gcfindia.in/og-image.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Register for Safai Yatra | Gully Classes Foundation" />
                <meta name="twitter:description" content="Register as a volunteer for the Safai Yatra environmental movement. Join the journey for a cleaner Mumbai, Navi Mumbai, and Thane." />
                <meta name="twitter:image" content="https://www.gcfindia.in/og-image.png" />
                <meta property="og:site_name" content="Gully Classes Foundation" />
            </Helmet>

            <Header />

            {/* Hero Banner */}
            <section className="relative h-[300px] md:h-[350px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroImg}
                        alt="Safai Yatra Registration"
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/75 to-slate-900/50" />
                </div>
                <div className="container relative z-10 px-4 mx-auto text-white text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 font-display">
                            Register for{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-emerald-400">
                                Safai Yatra
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-max-2xl mx-auto">
                            Join thousands of volunteers in the biggest environmental movement across Mumbai, Navi Mumbai, and Thane.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Strip */}
            <div className="bg-[#0F172A] py-6 md:py-4">
                <div className="container px-4 mx-auto flex items-center justify-center gap-4 sm:gap-8 md:gap-16 text-white text-center">
                    <div className="flex-1 md:flex-none flex flex-col items-center">
                        <div className="text-2xl md:text-3xl font-extrabold text-orange-400 leading-tight">{totalCount}</div>
                        <div className="text-[10px] sm:text-xs md:text-sm uppercase tracking-wider text-slate-400 font-semibold mt-1">Total Registrations</div>
                    </div>
                    <div className="w-px h-8 md:h-10 bg-slate-700 shrink-0" />
                    <div className="flex-1 md:flex-none flex flex-col items-center">
                        <div className="text-2xl md:text-3xl font-extrabold text-emerald-400 leading-tight">22</div>
                        <div className="text-[10px] sm:text-xs md:text-sm uppercase tracking-wider text-slate-400 font-semibold mt-1">Locations</div>
                    </div>
                    <div className="w-px h-8 md:h-10 bg-slate-700 shrink-0" />
                    <div className="flex-1 md:flex-none flex flex-col items-center">
                        <div className="text-2xl md:text-3xl font-extrabold text-cyan-400 leading-tight">22</div>
                        <div className="text-[10px] sm:text-xs md:text-sm uppercase tracking-wider text-slate-400 font-semibold mt-1">Days</div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 py-12 md:py-16">
                <div className="container px-4 mx-auto">
                    <Link
                        to="/safai-yatra"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-orange-500 transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Safai Yatra
                    </Link>

                    <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-8">
                        {/* Form - 3 columns */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="md:col-span-3"
                        >
                            {isSuccess ? (
                                <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-10 text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                    >
                                        <CheckCircle2 className="w-20 h-20 text-emerald-500 mx-auto mb-6" />
                                    </motion.div>
                                    <h2 className="text-2xl font-bold text-slate-900 mb-3">
                                        You're Registered! 🎉
                                    </h2>
                                    <p className="text-slate-600 mb-2 font-bold">
                                        Thank you, {formData.full_name}!
                                    </p>
                                    <p className="text-slate-500 mb-8 leading-relaxed max-w-sm mx-auto">
                                        You've been successfully registered for the cleanup drive at <strong>{formData.location}</strong>.
                                    </p>

                                    {/* ── WhatsApp Join Section (Requested) ── */}
                                    <div className="mb-10 p-6 bg-emerald-50 rounded-[28px] border border-emerald-100 ring-4 ring-white shadow-xl shadow-emerald-500/5 relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200/20 rounded-full -translate-y-16 translate-x-16 blur-2xl group-hover:bg-emerald-300/30 transition-colors" />
                                        
                                        <div className="flex flex-col items-center gap-5 text-center relative z-10">
                                            <div className="w-16 h-16 bg-[#25D366] rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200/50 group-hover:scale-105 transition-transform rotate-3 group-hover:rotate-0">
                                                <svg viewBox="0 0 24 24" className="w-10 h-10 fill-white"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.2l-.794 2.337 2.396-.77c.808.455 1.763.706 2.717.731 3.193.001 5.769-2.587 5.77-5.767 0-3.18-2.587-5.767-5.77-5.767zm3.387 8.355c-.154.434-.891.79-1.233.843-.342.053-1.666.195-2.71-.24-1.045-.434-2.115-1.573-2.67-2.316-.554-.741-.856-1.543-.856-2.457a3.006 3.006 0 011.046-2.148c.28-.242.483-.284.646-.284h.412c.162 0 .393.033.541.345.163.345.541 1.345.592 1.444.053.099.083.214.016.347-.066.133-.102.215-.201.33-.099.115-.221.258-.313.345-.106.106-.215.222-.092.429.122.208.544.891 1.166 1.442.798.71 1.472.93 1.682 1.041.209.112.332.093.456-.046.126-.14.542-.628.687-.843.146-.215.297-.183.498-.106.202.077 1.282.604 1.503.714.22.111.369.164.422.257.054.1.054.568-.1.936zM12.015 2c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10z"/></svg>
                                            </div>
                                            <div>
                                                <h4 className="text-2xl font-black text-emerald-950 mb-1.5 tracking-tight">Stay Updated on WhatsApp!</h4>
                                                <p className="text-emerald-700 text-sm font-bold opacity-80 max-w-xs mx-auto">Join the official volunteer group for real-time updates and live location pins.</p>
                                            </div>
                                            <a 
                                                href="https://chat.whatsapp.com/HX2R03L1zq89tjq59SJApr?mode=gi_t"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full py-4.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-black rounded-2xl shadow-lg shadow-emerald-200/50 transition-all flex items-center justify-center gap-3 text-lg active:scale-95"
                                            >
                                                Join Volunteer Group
                                                <ExternalLink className="w-5 h-5" />
                                            </a>

                                            {/* ── Instagram Section ── */}
                                            <a 
                                                href="https://www.instagram.com/safaiyatra?igsh=NWdxOWY1d3FrZDlx"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full py-4 bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-100 font-black rounded-xl transition-all flex items-center justify-center gap-3 text-lg active:scale-95 group/ig"
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center shadow-sm group-hover/ig:scale-110 transition-transform">
                                                    <Instagram className="w-5 h-5 text-white" />
                                                </div>
                                                Follow on Instagram
                                                <ExternalLink className="w-5 h-5 text-slate-300" />
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
                                        <Link
                                            to="/safai-yatra"
                                            className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all shadow-lg shadow-slate-200"
                                        >
                                            Back to Journey
                                        </Link>
                                        <button
                                            onClick={() => {
                                                setIsSuccess(false);
                                                setFormData({ ...formData, full_name: "", email: "", phone: "", message: "" });
                                            }}
                                            className="px-6 py-3.5 border-2 border-slate-200 hover:border-orange-200 hover:bg-orange-50 text-slate-700 font-bold rounded-xl transition-all"
                                        >
                                            Register Another
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-10"
                                >
                                    <h2 className="text-2xl font-bold text-slate-900 mb-1">
                                        Volunteer Registration
                                    </h2>
                                    <p className="text-slate-500 mb-8 font-medium">
                                        Fill in your details to join the cleanup drive
                                    </p>

                                    {/* Location Selector */}
                                    <div className="mb-6">
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Cleanup Location <span className="text-red-500">*</span>
                                        </label>
                                            <select
                                                value={formData.day}
                                                onChange={(e) => handleDayChange(parseInt(e.target.value))}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                                required
                                            >
                                                <option value={0}>Select a location</option>
                                                {safaiJourneyData.map((day) => (
                                                    <option key={day.day} value={day.day}>
                                                        Day {day.day} — {day.locationName} ({day.date})
                                                    </option>
                                                ))}
                                            </select>
                                        {formData.location && (
                                            <p className="mt-2 text-sm text-emerald-600 font-bold flex items-center gap-1.5 animate-pulse">
                                                <Users className="w-4 h-4" />
                                                {registrationCount} volunteer{registrationCount !== 1 ? "s" : ""} registered for this spot
                                            </p>
                                        )}
                                    </div>

                                    {/* Full Name */}
                                    <div className="mb-5">
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Full Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.full_name}
                                            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                            placeholder="Enter your full name"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                            required
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="mb-5">
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Email Address <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="you@example.com"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                            required
                                        />
                                    </div>

                                    {/* Phone */}
                                    <div className="mb-5">
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Phone Number <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            placeholder="+91 9876543210"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                            required
                                        />
                                    </div>

                                    {/* Message */}
                                    <div className="mb-8">
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Message <span className="text-slate-400 font-normal">(Optional)</span>
                                        </label>
                                        <textarea
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            placeholder="Any message or questions for the team..."
                                            rows={3}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
                                        />
                                    </div>

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-black text-lg rounded-xl shadow-lg shadow-orange-500/25 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-[0.98]"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Registering...
                                            </>
                                        ) : (
                                            <>
                                                <Users className="w-5 h-5" />
                                                Register as Volunteer
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </motion.div>

                        {/* Sidebar - 2 columns */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="md:col-span-2 space-y-6"
                        >
                            {/* Selected Location Card */}
                            {selectedDayInfo && (
                                <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                                            <MapPin className="w-5 h-5 text-orange-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 uppercase tracking-tight">
                                                {selectedDayInfo.locationName}
                                            </h3>
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                                Day {selectedDayInfo.day} Cleanup
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-3 text-sm mb-4">
                                        <div className="flex justify-between py-2 border-b border-slate-100">
                                            <span className="text-slate-500 font-medium">Date</span>
                                            <span className="font-bold text-slate-900">
                                                {selectedDayInfo.date}
                                            </span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-slate-100">
                                            <span className="text-slate-500 font-medium">Type</span>
                                            <span className="font-bold text-slate-900">
                                                {selectedDayInfo.category}
                                            </span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-slate-100">
                                            <span className="text-slate-500 font-medium">Partner</span>
                                            <span className="font-bold text-slate-900">
                                                {selectedDayInfo.partner}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="pt-4 border-t border-slate-100 space-y-3">
                                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Location Tools</h4>
                                        <a
                                            href={selectedDayInfo.locationLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selectedDayInfo.locationName}, Mumbai, Maharashtra, India`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-3 px-4 bg-orange-50 hover:bg-orange-100 text-orange-600 font-black text-xs rounded-xl transition-all flex items-center justify-center gap-2 border border-orange-100 uppercase tracking-wider"
                                        >
                                            <MapPin className="w-4 h-4" />
                                            Open Map Location
                                        </a>
                                        <a
                                            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${selectedDayInfo.locationName}, Mumbai, Maharashtra, India`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-3 px-4 border-2 border-slate-100 hover:border-orange-200 hover:bg-slate-50 text-slate-700 font-black text-xs rounded-xl transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
                                        >
                                            <Navigation className="w-4 h-4" />
                                            Get Directions
                                        </a>
                                    </div>
                                </div>
                            )}

                            {/* Why Join Card */}
                            <div className="bg-gradient-to-br from-[#0F172A] to-slate-800 rounded-2xl shadow-xl p-7 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full -translate-y-8 translate-x-8 blur-2xl" />
                                <h3 className="font-black text-xl mb-5 tracking-tight">Why Volunteer?</h3>
                                <ul className="space-y-4 text-sm font-medium">
                                    <li className="flex items-start gap-3">
                                        <div className="w-5 h-5 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-400 shrink-0 mt-0.5">✓</div>
                                        <span className="text-slate-300">Join Mumbai's largest eco-movement</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-5 h-5 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">✓</div>
                                        <span className="text-slate-300">Receive an official volunteer certificate</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-5 h-5 bg-cyan-500/20 rounded-full flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">✓</div>
                                        <span className="text-slate-300">Network with local changemakers</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Need Help Card */}
                            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
                                <h3 className="font-black text-slate-900 mb-2">Need Help?</h3>
                                <p className="text-sm text-slate-500 font-medium mb-4 leading-relaxed">
                                    Have specific questions? Our team is active 24/7 on WhatsApp.
                                </p>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 text-sm font-black text-orange-500 hover:text-orange-600 transition-all group"
                                >
                                    Contact Support 
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default SafaiYatraRegister;
