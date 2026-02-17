import { motion } from "framer-motion";
import { UserCheck, Users, GraduationCap, HeartHandshake } from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
    {
        id: 1,
        label: "Children Educated",
        value: 1250,
        suffix: "+",
        icon: GraduationCap,
        color: "text-blue-600",
        bg: "bg-blue-50"
    },
    {
        id: 2,
        label: "Women Supported",
        value: 850,
        suffix: "+",
        icon: UserCheck,
        color: "text-pink-600",
        bg: "bg-pink-50"
    },
    {
        id: 3,
        label: "Communities Served",
        value: 12,
        suffix: "",
        icon: Users,
        color: "text-emerald-600",
        bg: "bg-emerald-50"
    },
    {
        id: 4,
        label: "Programs Active",
        value: 8,
        suffix: "",
        icon: HeartHandshake,
        color: "text-amber-600",
        bg: "bg-amber-50"
    }
];

const Counter = ({ value, duration = 2 }: { value: number, duration?: number }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / (duration * 1000), 1);

            // Ease out quart
            const ease = 1 - Math.pow(1 - percentage, 4);

            setCount(Math.floor(value * ease));

            if (percentage < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [value, duration]);

    return <span>{count.toLocaleString()}</span>;
};

export const ZakatStats = () => {
    return (
        <section id="zakat-impact" className="py-12 bg-white relative z-20 -mt-10">
            <div className="container px-4 mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-white/60 backdrop-blur-md rounded-2xl p-6 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] border border-slate-100/50 hover:shadow-lg transition-all duration-300 text-center group"
                        >
                            <div className={`w-12 h-12 mx-auto mb-4 rounded-xl ${stat.bg} flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-1 font-display">
                                <Counter value={stat.value} />{stat.suffix}
                            </div>
                            <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-16 max-w-4xl mx-auto text-center"
                >
                    <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-emerald-100 overflow-hidden group hover:shadow-emerald-900/5 transition-all duration-500">
                        {/* Decorative Background Elements */}
                        <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-50 rounded-br-full opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-amber-50 rounded-tl-full opacity-50 group-hover:scale-110 transition-transform duration-700"></div>

                        <div className="relative z-10">
                            <span className="inline-block py-1 px-3 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold tracking-wider uppercase mb-6 border border-emerald-100">
                                Divine Wisdom
                            </span>

                            <h3 className="text-3xl md:text-5xl font-arabic text-slate-800 mb-6 leading-relaxed dir-rtl" style={{ direction: 'rtl' }}>
                                خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا
                            </h3>

                            <div className="w-16 h-1 bg-gradient-to-r from-emerald-200 via-emerald-400 to-emerald-200 mx-auto rounded-full mb-6 opacity-60"></div>

                            <p className="text-lg md:text-xl text-slate-600 font-display italic leading-relaxed max-w-2xl mx-auto">
                                "Take charity from their wealth to purify and cleanse them by it."
                            </p>

                            <p className="text-sm text-slate-400 mt-4 font-medium uppercase tracking-widest">
                                Surah At-Tawbah [9:103]
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
