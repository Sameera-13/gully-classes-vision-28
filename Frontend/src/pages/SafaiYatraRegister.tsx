import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useSearchParams, Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Users, ArrowLeft, CheckCircle2, Loader2, Navigation, ExternalLink } from "lucide-react";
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
            let total = 0;
            let locCount = 0;

            // 1. Try primary table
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

            setTotalCount(total);
            setRegistrationCount(locCount);
        } catch (err) {
            console.error("Error fetching counts:", err);
        }
    };

    const handleLocationChange = (locationName: string) => {
        const dayData = safaiJourneyData.find(
            (d) => d.locationName === locationName
        );
        setFormData({
            ...formData,
            location: locationName,
            day: dayData ? dayData.day : 0,
        });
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

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Failed to process registration");
            }

            console.log("Registration response:", result);

            setIsSuccess(true);
            fetchCounts();
            toast({
                title: "Registration Successful! 🎉",
                description: `You have been registered for the cleanup at ${formData.location}.`,
            });
        } catch (err: unknown) {
            console.error("Registration error:", err);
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
        (d) => d.locationName === formData.location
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
                <script type="application/ld+json">
                    {`
                        {
                            "@context": "https://schema.org",
                            "@type": "Event",
                            "name": "Safai Yatra 2026",
                            "startDate": "2026-05-01T08:00",
                            "endDate": "2026-05-22T14:00",
                            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
                            "eventStatus": "https://schema.org/EventScheduled",
                            "location": {
                                "@type": "Place",
                                "name": "Mumbai, Navi Mumbai, and Thane",
                                "address": {
                                    "@type": "PostalAddress",
                                    "addressLocality": "Mumbai",
                                    "addressRegion": "Maharashtra",
                                    "addressCountry": "IN"
                                }
                            },
                            "description": "Join the Safai Yatra, a citywide movement for environmental responsibility across 22 days, 22 locations, and 22 cleanups.",
                            "organizer": {
                                "@type": "Organization",
                                "name": "Gully Classes Foundation",
                                "url": "https://www.gcfindia.in"
                            }
                        }
                    `}
                </script>
            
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
                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
                            Join thousands of volunteers in the biggest environmental movement across Mumbai, Navi Mumbai, and Thane.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Strip */}
            <div className="bg-[#0F172A] py-4">
                <div className="container px-4 mx-auto flex items-center justify-center gap-8 md:gap-16 text-white">
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-extrabold text-orange-400">{totalCount}</div>
                        <div className="text-xs md:text-sm uppercase tracking-wider text-slate-400 font-semibold">Total Registrations</div>
                    </div>
                    <div className="w-px h-10 bg-slate-700" />
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-extrabold text-emerald-400">22</div>
                        <div className="text-xs md:text-sm uppercase tracking-wider text-slate-400 font-semibold">Locations</div>
                    </div>
                    <div className="w-px h-10 bg-slate-700" />
                    <div className="text-center">
                        <div className="text-2xl md:text-3xl font-extrabold text-cyan-400">22</div>
                        <div className="text-xs md:text-sm uppercase tracking-wider text-slate-400 font-semibold">Days</div>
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
                                    <p className="text-slate-600 mb-2">
                                        Thank you, <strong>{formData.full_name}</strong>!
                                    </p>
                                    <p className="text-slate-500 mb-6">
                                        You've been registered for the cleanup at{" "}
                                        <strong className="text-orange-600">{formData.location}</strong>
                                        {selectedDayInfo && (
                                            <> on <strong>{selectedDayInfo.date}</strong></>
                                        )}
                                        . We'll send details to <strong>{formData.email}</strong>.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                        <Link
                                            to="/safai-yatra"
                                            className="px-6 py-3 bg-[#0F172A] hover:bg-slate-800 text-white font-bold rounded-xl transition-colors"
                                        >
                                            Back to Safai Yatra
                                        </Link>
                                        <button
                                            onClick={() => {
                                                setIsSuccess(false);
                                                setFormData({ full_name: "", email: "", phone: "", location: "", day: 0, message: "" });
                                            }}
                                            className="px-6 py-3 border-2 border-slate-200 hover:border-orange-300 text-slate-700 font-bold rounded-xl transition-colors"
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
                                    <p className="text-slate-500 mb-8">
                                        Fill in your details to join the cleanup drive
                                    </p>

                                    {/* Location Selector */}
                                    <div className="mb-6">
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Cleanup Location <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            value={formData.location}
                                            onChange={(e) => handleLocationChange(e.target.value)}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                                            required
                                        >
                                            <option value="">Select a location</option>
                                            {safaiJourneyData.map((day) => (
                                                <option key={day.day} value={day.locationName}>
                                                    Day {day.day} — {day.locationName} ({day.date})
                                                </option>
                                            ))}
                                        </select>
                                        {formData.location && (
                                            <p className="mt-2 text-sm text-emerald-600 font-medium flex items-center gap-1">
                                                <Users className="w-3.5 h-3.5" />
                                                {registrationCount} volunteer{registrationCount !== 1 ? "s" : ""} registered for this location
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
                                            placeholder="Any message or questions..."
                                            rows={3}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
                                        />
                                    </div>

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-orange-500/25 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
                                            <h3 className="font-bold text-slate-900">
                                                {selectedDayInfo.locationName}
                                            </h3>
                                            <p className="text-sm text-slate-500">
                                                Day {selectedDayInfo.day}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-3 text-sm mb-4">
                                        <div className="flex justify-between py-2 border-b border-slate-100">
                                            <span className="text-slate-500">Date</span>
                                            <span className="font-semibold text-slate-900">
                                                {selectedDayInfo.date}
                                            </span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-slate-100">
                                            <span className="text-slate-500">Category</span>
                                            <span className="font-semibold text-slate-900">
                                                {selectedDayInfo.category}
                                            </span>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-slate-100">
                                            <span className="text-slate-500">Partner</span>
                                            <span className="font-semibold text-slate-900">
                                                {selectedDayInfo.partner}
                                            </span>
                                        </div>
                                        <div className="flex justify-between py-2">
                                            <span className="text-slate-500">Registered</span>
                                            <span className="font-bold text-emerald-600">
                                                {registrationCount} volunteer{registrationCount !== 1 ? "s" : ""}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="pt-4 border-t border-slate-100 space-y-3">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Location Actions</h4>
                                        <a
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selectedDayInfo.locationName}, Mumbai, Maharashtra, India`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-2.5 px-4 bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 border border-orange-100"
                                        >
                                            <MapPin className="w-4 h-4" />
                                            View Location on Map
                                        </a>
                                        <a
                                            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${selectedDayInfo.locationName}, Mumbai, Maharashtra, India`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-2.5 px-4 border border-slate-200 hover:border-orange-300 hover:bg-slate-50 text-slate-700 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2"
                                        >
                                            <Navigation className="w-4 h-4" />
                                            Get Directions
                                            <ExternalLink className="w-3 h-3 ml-1 text-slate-400" />
                                        </a>
                                    </div>
                                </div>
                            )}

                            {/* Why Join Card */}
                            <div className="bg-gradient-to-br from-[#0F172A] to-slate-800 rounded-2xl shadow-lg p-6 text-white">
                                <h3 className="font-bold text-lg mb-4">Why Join Safai Yatra?</h3>
                                <ul className="space-y-3 text-sm text-slate-300">
                                    <li className="flex items-start gap-2">
                                        <span className="text-orange-400 mt-0.5">✦</span>
                                        Be part of the largest environmental movement
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-emerald-400 mt-0.5">✦</span>
                                        Get a volunteer certificate
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-cyan-400 mt-0.5">✦</span>
                                        Connect with like-minded changemakers
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-orange-400 mt-0.5">✦</span>
                                        Make a real impact in your city
                                    </li>
                                </ul>
                            </div>

                            {/* Contact Card */}
                            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
                                <h3 className="font-bold text-slate-900 mb-2">Need Help?</h3>
                                <p className="text-sm text-slate-500 mb-3">
                                    Have questions about the cleanup drive? Reach out to us.
                                </p>
                                <Link
                                    to="/contact"
                                    className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                                >
                                    Contact Us →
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
