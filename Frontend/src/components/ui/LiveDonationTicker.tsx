import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface Donation {
    id: string;
    donor_name: string;
    amount: number;
    created_at: string;
    is_zakat: boolean;
    status: string;
}

export const LiveDonationTicker = () => {
    const [donations, setDonations] = useState<Donation[]>([]);

    useEffect(() => {
        // Initial fetch
        const fetchDonations = async () => {
            const { data } = await supabase
                .from("donations")
                .select("id, donor_name, amount, created_at, is_zakat, status")
                .order("created_at", { ascending: false })
                .limit(50);

            if (data) setDonations(data);
        };

        fetchDonations();

        // Subscribe to real-time changes
        const channel = supabase
            .channel("public:donations")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "donations" },
                (payload) => {
                    if (payload.eventType === "INSERT") {
                        const newDonation = payload.new as Donation;
                        if (newDonation.status === 'success') {
                            setDonations((prev) => [newDonation, ...prev].slice(0, 50));
                        }
                    } else if (payload.eventType === "UPDATE") {
                        const updatedDonation = payload.new as Donation;
                        setDonations((prev) =>
                            prev.map(d => d.id === updatedDonation.id ? updatedDonation : d)
                        );
                    } else if (payload.eventType === "DELETE") {
                        const deletedId = payload.old.id;
                        setDonations((prev) => prev.filter(d => d.id !== deletedId));
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    if (donations.length === 0) return null;

    return (
        <div className="w-full bg-black/90 text-white overflow-hidden py-2 border-b border-white/10 relative z-40">
            <div className="flex items-center">
                <div className="px-4 font-bold text-emerald-400 text-sm whitespace-nowrap z-10 bg-black/90 flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    LIVE DONATIONS
                </div>
                <div className="flex-1 overflow-hidden relative">
                    <motion.div
                        className="flex gap-8 items-center whitespace-nowrap pr-8"
                        animate={{ x: ["0%", "-50%"] }} // Proper seamless loop
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: Math.max(20, donations.length * 5), // Slower speed
                            repeatType: "loop"
                        }}
                        style={{ width: "fit-content" }}
                    >
                        {/* Duplicate for seamless loop */}
                        {[...donations, ...donations].map((d, i) => (
                            <div key={`${d.id}-${i}`} className="flex items-center gap-2 text-sm">
                                <Heart className={`w-3 h-3 ${d.is_zakat ? 'text-emerald-500 fill-emerald-500' : 'text-pink-500 fill-pink-500'}`} />
                                <span className="font-semibold text-white/90">{d.donor_name || "Anonymous"}</span>
                                <span className="text-white/60">donated</span>
                                <span className="font-bold text-yellow-400">₹{d.amount}</span>
                                {d.is_zakat && <span className="text-xs bg-emerald-900/50 text-emerald-300 px-1 py-0.5 rounded border border-emerald-800">Zakat</span>}
                                <span className="text-white/30">•</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
