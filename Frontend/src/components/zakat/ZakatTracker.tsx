import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Users, TrendingUp, ChevronRight, User } from "lucide-react";

// Mock data for initial render until Supabase integration is fully live
// In a real app, replace with Supabase subscription
import { supabase } from "@/lib/supabase";
import { formatDistanceToNow } from "date-fns";

const TARGET_AMOUNT = 1000000; // 10 Lakhs Goal

export const ZakatTracker = () => {
    const [totalRaised, setTotalRaised] = useState(0);
    const [donorCount, setDonorCount] = useState(0);
    const [recentDonations, setRecentDonations] = useState<any[]>([]);

    useEffect(() => {
        const fetchZakatData = async () => {
            // 1. Get Total Amount & Donor Count
            const { data: allDonations, error: statsError } = await supabase
                .from('donations')
                .select('amount', { count: 'exact' })
                .eq('status', 'success');

            if (!statsError && allDonations) {
                const total = allDonations.reduce((sum, d) => sum + (d.amount || 0), 0);
                setTotalRaised(total);
                setDonorCount(allDonations.length);
            }

            // 2. Get Recent Visible Donations
            const { data: recent, error: recentError } = await supabase
                .from('donations')
                .select('*')
                .eq('status', 'success')
                .order('created_at', { ascending: false })
                .limit(1000); // Increased to show all recent history

            if (!recentError && recent) {
                setRecentDonations(recent.map(d => ({
                    id: d.id,
                    name: d.donor_name || "Anonymous",
                    amount: d.amount,
                    time: d.created_at ? formatDistanceToNow(new Date(d.created_at), { addSuffix: true }) : "Just now",
                    isAnonymous: !d.donor_name
                })));
            }
        };

        fetchZakatData();

        // 3. Realtime Subscription
        const subscription = supabase
            .channel('zakat-updates')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'donations',
                },
                (payload) => {
                    const newDonation = payload.new;
                    if (newDonation.status === 'success') {
                        setTotalRaised(prev => prev + (newDonation.amount || 0));
                        setDonorCount(prev => prev + 1);

                        const formattedDonation = {
                            id: newDonation.id,
                            name: newDonation.donor_name || "Anonymous",
                            amount: newDonation.amount,
                            time: "Just now",
                            isAnonymous: !newDonation.donor_name
                        };
                        setRecentDonations(prev => [formattedDonation, ...prev]);
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(subscription);
        };
    }, []);

    const percentage = Math.min(Math.round((totalRaised / TARGET_AMOUNT) * 100), 100);

    return (
        <section className="py-20 relative overflow-hidden bg-[#FDFBF7]">
            {/* Subtle Texture Background */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="max-w-5xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block"
                        >
                            <span className="py-1.5 px-4 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold tracking-widest uppercase mb-4 inline-block border border-emerald-100 shadow-sm">
                                Real-Time Impact
                            </span>
                            <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-800 mb-4 tracking-tight">
                                Tracking Our Collective Good
                            </h2>
                            <p className="text-slate-600 font-medium text-lg max-w-2xl mx-auto leading-relaxed">
                                See how your contribution contributes to a larger wave of change. Every rupee counts.
                            </p>
                        </motion.div>
                    </div>

                    {/* Main Dashboard Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100 overflow-hidden relative"
                    >
                        {/* Top Accent Line */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500"></div>

                        <div className="p-8 md:p-12">
                            <div className="grid md:grid-cols-12 gap-10 md:gap-16">

                                {/* Left Side: Stats & Progress */}
                                <div className="md:col-span-7 flex flex-col justify-center space-y-10">
                                    <div className="grid grid-cols-2 gap-8">
                                        <div className="text-left">
                                            <div className="flex items-center gap-2 mb-3 text-slate-500">
                                                <div className="p-1.5 bg-emerald-50 rounded-md text-emerald-600">
                                                    <TrendingUp className="w-4 h-4" />
                                                </div>
                                                <span className="text-sm font-semibold uppercase tracking-wider">Collected So Far</span>
                                            </div>
                                            <div className="text-4xl md:text-5xl font-bold text-slate-800 font-display tracking-tight">
                                                ₹{totalRaised.toLocaleString()}
                                            </div>
                                            <div className="text-sm text-emerald-600 font-medium mt-2 flex items-center gap-1">
                                                <span className="relative flex h-2 w-2 mr-1">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                                </span>
                                                Growing daily
                                            </div>
                                        </div>

                                        <div className="text-left border-l border-slate-100 pl-8">
                                            <div className="flex items-center gap-2 mb-3 text-slate-500">
                                                <div className="p-1.5 bg-amber-50 rounded-md text-amber-600">
                                                    <Users className="w-4 h-4" />
                                                </div>
                                                <span className="text-sm font-semibold uppercase tracking-wider">Community of Givers</span>
                                            </div>
                                            <div className="text-4xl md:text-5xl font-bold text-slate-800 font-display tracking-tight">
                                                {donorCount.toLocaleString()}
                                            </div>
                                            <div className="text-sm text-slate-400 font-medium mt-2">
                                                Generous souls
                                            </div>
                                        </div>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <span className="text-sm font-medium text-slate-500 uppercase tracking-wide">Monthly Goal Progress</span>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-3xl font-bold text-slate-700">
                                                    {percentage}%
                                                </div>
                                            </div>
                                        </div>
                                        <div className="h-6 bg-slate-50 rounded-full overflow-hidden shadow-inner border border-slate-100 p-[2px]">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${percentage}%` }}
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                                className="h-full bg-emerald-500 rounded-full relative overflow-hidden"
                                            >
                                                {/* Striped Pattern */}
                                                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(45deg,rgba(255,255,255,.15) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.15) 50%,rgba(255,255,255,.15) 75%,transparent 75%,transparent)', backgroundSize: '1rem 1rem' }}></div>
                                            </motion.div>
                                        </div>
                                        <div className="flex justify-between text-xs font-medium text-slate-400">
                                            <span>₹0</span>
                                            <span>Goal: ₹{TARGET_AMOUNT.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Side: Recent Donations Feed */}
                                <div className="md:col-span-5 relative">
                                    <div className="absolute inset-0 bg-slate-50 rounded-2xl transform rotate-3 scale-[0.98] z-0"></div>
                                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm relative z-10 h-[400px] flex flex-col">
                                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-50 z-20 bg-white">
                                            <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                                                Recent Contributions
                                            </h3>
                                        </div>

                                        <div className="flex-grow overflow-hidden relative mask-image-gradient-to-b">
                                            <motion.div
                                                animate={{ y: [0, -1000] }} // Adjust based on content height estimates or calculate dynamically if possible. simpler to just loop a long list
                                                transition={{
                                                    repeat: Infinity,
                                                    duration: Math.max(20, recentDonations.length * 2), // Adjust speed based on length
                                                    ease: "linear",
                                                    repeatType: "loop"
                                                }}
                                                className="space-y-4"
                                            >
                                                {/* Render List Duplicate for smooth loop if needed, for now just rendering all */}
                                                {[...recentDonations, ...recentDonations].map((donation, index) => (
                                                    <div
                                                        key={`${donation.id}-${index}`}
                                                        className="flex items-center justify-between group p-2 rounded-lg hover:bg-slate-50 transition-colors"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border ${donation.isAnonymous ? 'bg-slate-50 text-slate-400 border-slate-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}`}>
                                                                {donation.isAnonymous ? <User className="w-4 h-4" /> : (donation.name.charAt(0) || "D")}
                                                            </div>
                                                            <div>
                                                                <div className="font-semibold text-slate-700 text-sm group-hover:text-emerald-700 transition-colors">
                                                                    {donation.name}
                                                                </div>
                                                                <div className="text-xs text-slate-400">
                                                                    {donation.time}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="font-bold text-slate-800 text-sm bg-slate-50 px-2 py-1 rounded-md border border-slate-100 group-hover:border-emerald-200 transition-colors">
                                                            ₹{donation.amount.toLocaleString()}
                                                        </div>
                                                    </div>
                                                ))}
                                            </motion.div>

                                            {recentDonations.length === 0 && (
                                                <div className="text-center py-8 text-slate-400 italic text-sm absolute inset-0 flex items-center justify-center">
                                                    Be the first to donate today.
                                                </div>
                                            )}
                                        </div>

                                        <div className="mt-6 pt-4 border-t border-slate-50 text-center">
                                            <p className="text-xs text-slate-400">
                                                Your contribution inspires others.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom CTA Bar */}
                        <div className="bg-[#111827] p-5 text-center relative overflow-hidden">
                            {/* Subtle glow effect */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-emerald-500/10 blur-3xl"></div>

                            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
                                <p className="text-slate-300 text-sm font-medium">
                                    Every donation helps purify your wealth and cleanse your soul.
                                </p>
                                <Link to="/donate?type=zakat" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-6 rounded-full transition-all shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)] hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.7)] text-sm uppercase tracking-wide">
                                    Donate Zakat <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};
