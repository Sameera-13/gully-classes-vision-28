import { motion } from "framer-motion";
import { Trash2, Users, MapPin, CalendarClock } from "lucide-react";

const LiveTracker = () => {
    // Campaign Live Stats (could be fetched from API)
    const stats = [
        { label: "Waste Collected", value: "5,420", unit: "KG", icon: Trash2, color: "orange", percent: 65, goal: "8,000 KG" },
        { label: "Volunteers Joined", value: "2,150", unit: "", icon: Users, color: "cyan", percent: 45, goal: "5,000+" },
        { label: "Locations Completed", value: "12", unit: "/22", icon: MapPin, color: "emerald", percent: 55, goal: "22" },
        { label: "Days Completed", value: "12", unit: "Days", icon: CalendarClock, color: "violet", percent: 55, goal: "22 Days" },
    ];

    return (
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden" id="tracker">
            {/* Background elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-500 to-transparent blur-3xl mix-blend-screen" />
            </div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 font-display">
                        Live Impact Tracker
                    </h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        Track our real-time progress as we move across the country making our beaches cleaner.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {stats.map((stat, idx) => {
                        const colorMap = {
                            orange: "from-orange-400 to-orange-600 bg-orange-500/10 text-orange-400 ring-orange-500/30",
                            cyan: "from-cyan-400 to-cyan-600 bg-cyan-500/10 text-cyan-400 ring-cyan-500/30",
                            emerald: "from-emerald-400 to-emerald-600 bg-emerald-500/10 text-emerald-400 ring-emerald-500/30",
                            violet: "from-violet-400 to-violet-600 bg-violet-500/10 text-violet-400 ring-violet-500/30",
                        };

                        const selectedColors = colorMap[stat.color as keyof typeof colorMap];

                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="bg-slate-800/50 backdrop-blur-md p-8 rounded-3xl border border-slate-700"
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-4 rounded-2xl ring-1 ${selectedColors.split(' ').filter(c => c.startsWith('bg') || c.startsWith('text') || c.startsWith('ring')).join(' ')}`}>
                                            <stat.icon className="w-8 h-8" />
                                        </div>
                                        <h3 className="font-bold text-xl text-slate-200">{stat.label}</h3>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-black font-display tracking-tight text-white mb-1">
                                            {stat.value} <span className="text-base font-bold text-slate-400">{stat.unit}</span>
                                        </div>
                                        <div className="text-sm font-medium text-slate-500">Goal: {stat.goal}</div>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="h-4 bg-slate-950 rounded-full overflow-hidden relative shadow-inner">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${stat.percent}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, delay: 0.2 + (idx * 0.1), ease: "easeOut" }}
                                        className={`absolute top-0 left-0 h-full bg-gradient-to-r rounded-full ${selectedColors.split(' ').find(c => c.startsWith('from-'))} ${selectedColors.split(' ').find(c => c.startsWith('to-'))}`}
                                    />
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
