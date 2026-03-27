import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { getApiUrl } from "@/lib/api";

const StickyProgress = () => {
    const [vCount, setVCount] = useState(0);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const statsUrl = getApiUrl("/api/volunteer-count");
                const response = await fetch(statsUrl);
                const data = await response.json();
                if (data.total !== undefined) {
                    setVCount(data.total);
                    // Sync manually in case multiple bars exist
                    const el = document.getElementById('vol-count-top');
                    if (el) el.innerText = data.total;
                }
            } catch (err) {
                console.error("StickyProgress fetch failed:", err);
            }
        };
        fetchStats();
        const interval = setInterval(fetchStats, 5000);
        return () => clearInterval(interval);
    }, []);

    // Campaign Live Stats (could be fetched from API)
    const stats = {
        daysCompleted: 10,
        totalDays: 100,
        wasteCollected: "0 KG",
    };

    const completionPercent = (stats.daysCompleted / stats.totalDays) * 100;

    return (
        <div className="sticky top-16 md:top-20 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm">
            <div className="container px-4 mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

                {/* Left: Global Progress Bar */}
                <div className="flex-1 w-full flex items-center gap-4">
                    <span className="text-sm font-bold text-slate-900 whitespace-nowrap">
                        Yatra Progress: {Math.round(completionPercent)}%
                    </span>
                    <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden relative">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${completionPercent}%` }}
                            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                        />
                    </div>
                </div>

                {/* Right: Live Counters */}
                <div className="flex items-center justify-between w-full md:w-auto px-2 md:px-0 gap-4 md:gap-8 text-sm sm:text-base mt-2 md:mt-0">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-0.5 md:gap-2">
                        <span className="text-slate-500 text-xs md:text-sm uppercase tracking-wider font-semibold">Waste Collected</span>
                        <span className="font-bold text-emerald-600 leading-tight">{stats.wasteCollected}</span>
                    </div>
                    <div className="w-px h-6 bg-slate-200 hidden md:block" />
                    <div className="flex flex-col md:flex-row items-end md:items-center gap-0.5 md:gap-2">
                        <span className="text-slate-500 text-xs md:text-sm uppercase tracking-wider font-semibold">Volunteers</span>
                        <span id="vol-count-top" className="font-bold text-cyan-600 leading-tight">{vCount}</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StickyProgress;
