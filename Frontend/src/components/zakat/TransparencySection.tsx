import { motion } from "framer-motion";
import { useState } from "react";
import { CopySlash as BowlRice, GraduationCap, Stethoscope } from "lucide-react";

const impactCategories = [
    {
        id: "ration",
        label: "Dry Ration Kit",
        percentage: 55,
        colorClass: "text-emerald-500",
        strokeClass: "stroke-emerald-500",
        bgClass: "bg-emerald-50",
        borderClass: "border-emerald-100",
        icon: BowlRice,
        description: "Supporting food security for vulnerable families with monthly essentials.",
    },
    {
        id: "education",
        label: "Education",
        percentage: 45,
        colorClass: "text-blue-500",
        strokeClass: "stroke-blue-500",
        bgClass: "bg-blue-50",
        borderClass: "border-blue-100",
        icon: GraduationCap,
        description: "Covering school fees, uniforms, and learning materials for children.",
    },
    {
        id: "medical",
        label: "Medical & Health",
        percentage: 0,
        colorClass: "text-rose-500",
        strokeClass: "stroke-rose-500",
        bgClass: "bg-rose-50",
        borderClass: "border-rose-100",
        icon: Stethoscope,
        description: "Providing free checkups, medicines, and hygiene awareness.",
    },
];

export const TransparencySection = () => {
    const [activeHover, setActiveHover] = useState<string | null>(null);

    // SVG Circle Math for Donut Chart
    const size = 320;
    const strokeWidth = 32;
    const center = size / 2;
    const radius = center - strokeWidth;
    const circumference = 2 * Math.PI * radius;

    // Calculate stroke offsets for the segments (skip 0% segments for chart)
    let cumulativePercent = 0;
    const segments = impactCategories
        .filter(cat => cat.percentage > 0)
        .map((cat) => {
            const strokeLength = (cat.percentage / 100) * circumference;
            const gap = 8; // gap between segments in SVG units

            // Offset starts from top (-90deg), moving clockwise
            const offsetPercent = cumulativePercent / 100;
            const rotation = (offsetPercent * 360) - 90;

            cumulativePercent += cat.percentage;

            return {
                ...cat,
                strokeLength: strokeLength - (cat.percentage === 100 ? 0 : gap), // No gap if single 100% segment
                strokeDasharray: circumference,
                rotation,
            };
        });

    return (
        <section id="our-impact" className="py-24 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
            {/* Background decorative blob */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container px-4 mx-auto relative z-10">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-3 block px-4 py-1.5 bg-emerald-100/50 rounded-full w-fit mx-auto border border-emerald-200/50">
                        Our Impact
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-6 tracking-tight">
                        How your contributions create meaningful change
                    </h2>
                    <p className="text-slate-500 text-lg leading-relaxed">
                        Every donation drives direct, on-the-ground impact. Here is how funds are distributed across our three core focus areas to empower communities.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">

                    {/* Left: Donut Chart Container */}
                    <div className="relative flex justify-center items-center p-8">
                        <div className="relative w-[320px] h-[320px]">
                            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform">
                                {/* Base track */}
                                <circle
                                    cx={center}
                                    cy={center}
                                    r={radius}
                                    className="stroke-slate-100"
                                    strokeWidth={strokeWidth}
                                    fill="transparent"
                                />

                                {/* Animated Segments */}
                                {segments.map((seg, i) => {
                                    const isHovered = activeHover === seg.id;
                                    const isDimmed = activeHover !== null && !isHovered;

                                    return (
                                        <motion.circle
                                            key={seg.id}
                                            cx={center}
                                            cy={center}
                                            r={radius}
                                            fill="transparent"
                                            strokeWidth={isHovered ? strokeWidth + 6 : strokeWidth}
                                            className={`${seg.strokeClass} transition-all duration-300 origin-center cursor-pointer`}
                                            style={{
                                                transform: `rotate(${seg.rotation}deg)`,
                                                opacity: isDimmed ? 0.3 : 1,
                                            }}
                                            strokeLinecap="round"
                                            strokeDasharray={seg.strokeDasharray}
                                            initial={{ strokeDashoffset: circumference }}
                                            whileInView={{ strokeDashoffset: circumference - seg.strokeLength }}
                                            viewport={{ once: true, margin: "-50px" }}
                                            transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
                                            onMouseEnter={() => setActiveHover(seg.id)}
                                            onMouseLeave={() => setActiveHover(null)}
                                        />
                                    );
                                })}
                            </svg>

                            {/* Center Text */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.8, duration: 0.5 }}
                                    className="text-center"
                                >
                                    <span className="text-4xl md:text-5xl font-bold text-slate-800 font-display block leading-none">
                                        100%
                                    </span>
                                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-2 block w-24 mx-auto leading-snug">
                                        Donation Impact
                                    </span>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Category Legend Cards */}
                    <div className="space-y-4">
                        {impactCategories.map((cat, i) => {
                            const isHovered = activeHover === cat.id;
                            const isDimmed = activeHover !== null && !isHovered;
                            const Icon = cat.icon;

                            return (
                                <motion.div
                                    key={cat.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.15 }}
                                    onMouseEnter={() => setActiveHover(cat.id)}
                                    onMouseLeave={() => setActiveHover(null)}
                                    className={`
                                        group bg-white p-5 rounded-2xl border-2 transition-all duration-300 cursor-pointer flex items-center gap-5
                                        ${isHovered ? cat.borderClass + ' shadow-lg scale-[1.02]' : 'border-slate-100 shadow-sm hover:border-slate-200'}
                                        ${isDimmed ? 'opacity-40 grayscale-[50%]' : 'opacity-100'}
                                    `}
                                >
                                    {/* Icon Box */}
                                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${isHovered ? cat.bgClass : 'bg-slate-50'}`}>
                                        <Icon className={`w-6 h-6 ${cat.colorClass}`} />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <h3 className={`font-bold text-lg transition-colors ${isHovered ? cat.colorClass : 'text-slate-800'}`}>
                                                {cat.label}
                                            </h3>
                                            <span className={`font-display text-2xl font-bold ${isHovered ? cat.colorClass : 'text-slate-300'}`}>
                                                {cat.percentage}%
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-500 leading-relaxed pr-6">
                                            {cat.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
};
