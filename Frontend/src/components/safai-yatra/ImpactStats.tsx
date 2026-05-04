import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { getApiUrl } from "@/lib/api";
import { fetchTotalVolunteerCount } from "@/services/volunteerService";

const StatCounter = ({ end, label, suffix = "", duration = 2 }: { end: number, label: string, suffix?: string, duration?: number }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            let startTime: number;
            const animateCount = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = timestamp - startTime;
                const percentage = Math.min(progress / (duration * 1000), 1);

                // Ease out quad
                const easeOut = percentage * (2 - percentage);

                setCount(Math.floor(easeOut * end));

                if (percentage < 1) {
                    requestAnimationFrame(animateCount);
                }
            };
            requestAnimationFrame(animateCount);
        }
    }, [isInView, end, duration]);

    return (
        <div ref={ref} className="text-center p-6 bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
            <span className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-2 font-display">
                {count}{suffix}
            </span>
            <span className="text-slate-600 font-medium">{label}</span>
        </div>
    );
};

const ImpactStats = () => {
    const [volunteerCount, setVolunteerCount] = useState(0);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Hardcode volunteer count to 1500+ as requested
                setVolunteerCount(1500 as any);

                // Sync with DOM elements for instant header updates
                const topEl = document.getElementById('vol-count-top');
                const mainEl = document.getElementById('vol-count-main');
                if (topEl) topEl.innerText = "1500+";
                if (mainEl) mainEl.innerText = "1500+";
            } catch (error) {
                console.error("Error fetching Safai Yatra stats:", error);
            }
        };
        fetchStats();
    }, []);

    return (
        <section className="py-12 lg:py-20 bg-orange-50 relative">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-300 rounded-full blur-3xl mix-blend-multiply" />
                <div className="absolute top-1/2 -left-24 w-72 h-72 bg-emerald-300 rounded-full blur-3xl mix-blend-multiply" />
            </div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        The Power of Collective Action
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        In just under a month, we are mobilizing communities across the city to achieve a cleaner, greener environment.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    <StatCounter end={22} label="Locations" suffix="+" duration={1.5} />
                    <StatCounter end={22} label="Days Drive" duration={1.5} />
                    <div className="relative">
                        <StatCounter end={1500} label="Volunteers" suffix="+" duration={2.5} />
                        <span id="vol-count-main" className="sr-only text-transparent opacity-0 pointer-events-none">1500+</span>
                    </div>
                    <StatCounter end={12000} label="KG Waste" suffix="+" duration={2.5} />
                    <StatCounter end={43} label="Organisations" duration={2} />
                    <StatCounter end={36} label="NGO Partners" duration={2} />
                    <StatCounter end={7} label="Educational Institutions" duration={2} />
                    <StatCounter end={10} label="Influencers" suffix="+" duration={2} />
                </div>
            </div>
        </section>
    );
};

export default ImpactStats;
