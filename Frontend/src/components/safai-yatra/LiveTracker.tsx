import { motion } from "framer-motion";
import { Handshake, MapPin, CalendarClock, Activity } from "lucide-react";

export const LiveTracker = () => {
    // Campaign Live Stats (Pre-launch state)
    const stats = [
        { label: "Locations Planned", value: "22", unit: "", icon: MapPin, color: "orange" },
        { label: "Days of Mission", value: "22", unit: "Days", icon: CalendarClock, color: "slate" },
        { label: "Partner Orgs", value: "22", unit: "+", icon: Handshake, color: "emerald" },
    ];

    return (
        <section className="py-12 lg:py-20 bg-slate-900 text-white relative overflow-hidden" id="tracker">
            {/* Background elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-500 to-transparent blur-3xl mix-blend-screen" />
            </div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="text-center mb-10 md:mb-16">
                    <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-slate-800 text-slate-300 text-xs font-bold tracking-widest uppercase mb-4 border border-slate-700">
                        <Activity className="w-3.5 h-3.5" /> Live Impact Tracker
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 font-display">
                        Mission <span className="text-emerald-400">Target Metrics</span>
                    </h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
                        Track our real-time progress as we move across the country making our beaches cleaner.
                    </p>

                    {/* Pre-launch Status Banner */}
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-orange-500/20 via-slate-800/80 to-emerald-500/20 border border-slate-700 rounded-2xl shadow-xl shadow-black/50 backdrop-blur-md animate-pulse">
                        <div className="w-3 h-3 bg-orange-500 rounded-full animate-ping absolute" />
                        <div className="w-3 h-3 bg-orange-500 rounded-full relative" />
                        <span className="font-bold text-lg md:text-xl tracking-wide text-white">Status: Mission Starting Soon</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto auto-rows-fr">
                    {stats.map((stat, idx) => {
                        const colorMap = {
                            orange: "from-orange-400 to-orange-600 bg-orange-500/10 text-orange-400 border-orange-500/30",
                            slate: "from-slate-300 to-slate-500 bg-slate-500/10 text-slate-300 border-slate-500/30",
                            emerald: "from-emerald-400 to-emerald-600 bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
                        };

                        const selectedColors = colorMap[stat.color as keyof typeof colorMap];

                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="bg-slate-800/50 backdrop-blur-md p-8 rounded-3xl border border-slate-700 flex flex-col justify-center items-center text-center hover:border-slate-500 transition-colors"
                            >
                                <div className={`p-4 rounded-2xl mb-6 ring-1 ${selectedColors.split(' ').filter(c => c.startsWith('bg') || c.startsWith('text') || c.startsWith('border') || c.startsWith('ring')).join(' ')}`}>
                                    <stat.icon className="w-8 h-8" />
                                </div>
                                <h3 className="font-bold text-xl text-slate-300 mb-2">{stat.label}</h3>
                                <div className="text-5xl font-black font-display tracking-tight text-white flex items-end justify-center gap-1">
                                    {stat.value} <span className={`text-2xl font-bold ${selectedColors.split(' ').find(c => c.startsWith('text-'))}`}>{stat.unit}</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default LiveTracker;
