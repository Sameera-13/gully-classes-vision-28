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
                .eq('donation_type', 'zakat');

            if (!statsError && allDonations) {
                const total = allDonations.reduce((sum, d) => sum + (d.amount || 0), 0);
                setTotalRaised(total);
                setDonorCount(allDonations.length);
            }

            // 2. Get Recent Visible Donations
            const { data: recent, error: recentError } = await supabase
                .from('donations')
                .select('*')
                .eq('donation_type', 'zakat')
                .eq('visibility', 'visible')
                .order('created_at', { ascending: false })
                .limit(5);

            if (!recentError && recent) {
                setRecentDonations(recent.map(d => ({
                    id: d.id,
                    name: d.is_anonymous ? "Anonymous" : d.donor_name || d.name || "Donor",
                    amount: d.amount,
                    time: d.created_at ? formatDistanceToNow(new Date(d.created_at), { addSuffix: true }) : "Just now",
                    isAnonymous: d.is_anonymous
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
                    filter: 'donation_type=eq.zakat'
                },
                (payload) => {
                    const newDonation = payload.new;
                    setTotalRaised(prev => prev + (newDonation.amount || 0));
                    setDonorCount(prev => prev + 1);

                    if (newDonation.visibility === 'visible') {
                        const formattedDonation = {
                            id: newDonation.id,
                            name: newDonation.is_anonymous ? "Anonymous" : newDonation.donor_name || newDonation.name || "Donor",
                            amount: newDonation.amount,
                            time: "Just now",
                            isAnonymous: newDonation.is_anonymous
                        };
                        setRecentDonations(prev => [formattedDonation, ...prev.slice(0, 4)]);
                    }
                }
            )
            .subscribe();

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const percentage = Math.min(Math.round((totalRaised / TARGET_AMOUNT) * 100), 100);

    return (
        <section className="py-12 bg-slate-50 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="max-w-5xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block"
                        >
                            <span className="py-1 px-3 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-wider uppercase mb-2 inline-block">
                                Live Updates
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-2">
                                Live Zakat Donation Tracker
                            </h2>
                            <p className="text-slate-500 font-medium">
                                Transparent Giving. Real Impact.
                            </p>
                        </motion.div>
                    </div>

                    {/* Main Dashboard Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 overflow-hidden"
                    >
                        <div className="p-6 md:p-10">
                            <div className="grid md:grid-cols-12 gap-8 md:gap-12">

                                {/* Left Side: Stats & Progress */}
                                <div className="md:col-span-7 flex flex-col justify-center space-y-8">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-100/50 shadow-sm">
                                            <div className="flex items-center gap-3 mb-2 text-emerald-600">
                                                <div className="p-2 bg-emerald-100 rounded-lg">
                                                    <TrendingUp className="w-5 h-5" />
                                                </div>
                                                <span className="text-sm font-bold uppercase tracking-wide">Total Collected</span>
                                            </div>
                                            <div className="text-3xl font-bold text-slate-900 font-display">
                                                ₹{totalRaised.toLocaleString()}
                                            </div>
                                            <div className="text-xs text-slate-500 mt-1">
                                                Updated in real-time
                                            </div>
                                        </div>

                                        <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-100/50 shadow-sm">
                                            <div className="flex items-center gap-3 mb-2 text-amber-600">
                                                <div className="p-2 bg-amber-100 rounded-lg">
                                                    <Users className="w-5 h-5" />
                                                </div>
                                                <span className="text-sm font-bold uppercase tracking-wide">Total Donors</span>
                                            </div>
                                            <div className="text-3xl font-bold text-slate-900 font-display">
                                                {donorCount.toLocaleString()}
                                            </div>
                                            <div className="text-xs text-slate-500 mt-1">
                                                Generous hearts
                                            </div>
                                        </div>
                                    </div>

                                    {/* Progress Bar */}
                                    <div>
                                        <div className="flex justify-between items-end mb-3">
                                            <div>
                                                <span className="text-sm font-semibold text-slate-700">Monthly Goal</span>
                                                <div className="text-2xl font-bold text-emerald-700">
                                                    {percentage}% <span className="text-sm font-normal text-slate-500">Achieved</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-sm text-slate-500">Goal: ₹{TARGET_AMOUNT.toLocaleString()}</span>
                                            </div>
                                        </div>
                                        <div className="h-4 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${percentage}%` }}
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full relative overflow-hidden"
                                            >
                                                <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Side: Recent Donations Feed */}
                                <div className="md:col-span-5 bg-slate-50/50 rounded-2xl p-6 border border-slate-100">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                            Recent Donations
                                        </h3>
                                        <span className="text-xs text-slate-400 font-medium cursor-pointer hover:text-emerald-600 transition-colors">View All</span>
                                    </div>

                                    <div className="space-y-3 max-h-[280px] overflow-y-auto pr-2 custom-scrollbar">
                                        {recentDonations.map((donation) => (
                                            <motion.div
                                                key={donation.id}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-emerald-100 hover:shadow-md transition-all group"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${donation.isAnonymous ? 'bg-slate-100 text-slate-400' : 'bg-emerald-100 text-emerald-600'}`}>
                                                        <User className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <div className="font-semibold text-slate-800 text-sm">
                                                            {donation.name}
                                                        </div>
                                                        <div className="text-xs text-slate-400">
                                                            {donation.time}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="font-bold text-emerald-600 text-sm group-hover:scale-105 transition-transform">
                                                    ₹{donation.amount.toLocaleString()}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-slate-200 text-center">
                                        <p className="text-xs text-slate-500 italic">
                                            Join {donorCount} others in making a difference today.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom CTA Bar */}
                        <div className="bg-emerald-600 p-4 text-center">
                            <p className="text-white/90 text-sm font-medium flex items-center justify-center gap-2">
                                Your Zakat has the power to change lives.
                                <Link to="/donate?type=zakat" className="text-white font-bold underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white transition-all flex items-center">
                                    Donate Now <ChevronRight className="w-4 h-4" />
                                </Link>
                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};
