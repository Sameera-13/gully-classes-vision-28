import { motion } from "framer-motion";
import { MapPin, Users, ExternalLink, Calendar, CheckCircle2 } from "lucide-react";
import { SafaiJourneyDay, categoryColors } from "@/data/safaiJourneyData";

interface SafaiEventCardProps {
    dayData: SafaiJourneyDay;
    totalDays?: number;
}

const SafaiEventCard = ({ dayData, totalDays = 22 }: SafaiEventCardProps) => {
    const { day, locationName, date, partner, category, locationLink, partnerLogo } = dayData;

    // Dynamic Labels based on day range
    const getDynamicLabel = (d: number) => {
        if (d === 1) return "🚀 Journey Begins";
        if (d >= 2 && d <= 10) return "🔥 Momentum Building";
        if (d >= 11 && d <= 20) return "💪 Strong Impact";
        if (d === 21) return "⚡ Final Push";
        if (d === 22) return "🏁 Grand Finale";
        return "✨ Special Mission";
    };

    // Emotional / Motivational Text
    const getMotivationalText = (d: number) => {
        if (d >= 1 && d <= 5) return "Every small step matters 💚";
        if (d >= 6 && d <= 10) return "We are gaining momentum 🚀";
        if (d >= 11 && d <= 15) return "Together, we are making impact ♻️";
        if (d >= 16 && d <= 20) return "The city is changing because of you 🌍";
        if (d >= 21 && d <= 22) return "This is the final push! Join now 🔥";
        return "Be the change you want to see.";
    };

    const label = getDynamicLabel(day);
    const motivationalText = getMotivationalText(day);
    const colors = categoryColors[category] || categoryColors['Gully'];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full relative group"
        >
            {/* Main Card Container */}
            <div className="relative bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-slate-100 overflow-hidden group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)] transition-all duration-500">
                
                {/* DYNAMIC TOP BANNER / HERO AREA */}
                <div className="relative h-48 overflow-hidden">
                    {/* Background with blurred effect or pattern */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-emerald-500 to-emerald-400">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent animate-pulse" />
                        
                        {/* Floating Leaves (Simplified SVG placeholders or icons) */}
                        <motion.div 
                            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute top-4 left-6 text-emerald-200/40"
                        >
                            <svg className="w-12 h-12 fill-current" viewBox="0 0 24 24">
                                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L11,15.5C11,15.5 11.5,16 13,16C16,16 20,9 22,2C20,2 18,3 16,5C15,6 17,8 17,8Z" />
                            </svg>
                        </motion.div>
                        <motion.div 
                            animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                            className="absolute bottom-4 right-10 text-emerald-100/30"
                        >
                            <svg className="w-16 h-16 fill-current" viewBox="0 0 24 24">
                                <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L11,15.5C11,15.5 11.5,16 13,16C16,16 20,9 22,2C20,2 18,3 16,5C15,6 17,8 17,8Z" />
                            </svg>
                        </motion.div>
                    </div>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
                        <div className="px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30 mb-3">
                            <span className="text-xs font-black uppercase tracking-[0.2em]">{label}</span>
                        </div>
                        <h2 className="text-5xl font-black mb-1 drop-shadow-md">DAY {day}</h2>
                        <div className="absolute top-4 right-6 px-3 py-1 bg-black/20 backdrop-blur-md rounded-lg text-[10px] font-black tracking-widest uppercase border border-white/10">
                            {date}
                        </div>
                    </div>
                </div>

                {/* PROGRESS TRACKER SECTION */}
                <div className="px-8 pt-8 pb-4">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Journey Progress</span>
                        <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                            Day {day} of {totalDays}
                        </span>
                    </div>
                    
                    <div className="relative h-2 bg-slate-100 rounded-full flex items-center mb-2 overflow-hidden">
                        {/* Static track dots */}
                        <div className="absolute inset-0 flex items-center justify-between px-1">
                            {[...Array(totalDays)].map((_, i) => (
                                <div 
                                    key={i} 
                                    className={`w-1 h-1 rounded-full ${i + 1 <= day ? 'bg-emerald-300' : 'bg-slate-300'} opacity-50`} 
                                />
                            ))}
                        </div>
                        {/* Active Progress */}
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(day / totalDays) * 100}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="absolute h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                        />
                        {/* Current Day Glow/Pulse Marker */}
                        <motion.div 
                            style={{ left: `${(day / totalDays) * 100}%` }}
                            animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute w-4 h-4 bg-emerald-500 border-2 border-white rounded-full -ml-2 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                        />
                    </div>
                </div>

                {/* CONTENT SECTION */}
                <div className="px-8 pb-8 space-y-6">
                    {/* Location Info */}
                    <div className="flex flex-col items-center text-center">
                        <div className="inline-flex items-center gap-2 mb-2">
                            <MapPin className="w-5 h-5 text-orange-500" />
                            <h3 className="text-2xl font-black text-slate-900 tracking-tight">{locationName}</h3>
                        </div>
                        
                        <div className={`px-3 py-1 rounded-full border ${colors.border} ${colors.bg} ${colors.text} text-[10px] font-black uppercase tracking-[0.15em] mb-4`}>
                            {category} MISSION
                        </div>

                        {locationLink && (
                            <a 
                                href={locationLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors group/link"
                            >
                                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                                VIEW ON MAP
                            </a>
                        )}
                    </div>

                    {/* Collaboration Info */}
                    {partner && (
                        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 p-2 flex items-center justify-center shrink-0">
                                {partnerLogo ? (
                                    <img src={partnerLogo} alt={partner} className="w-full h-full object-contain" />
                                ) : (
                                    <Users className="w-6 h-6 text-slate-300" />
                                )}
                            </div>
                            <div className="min-w-0">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">In Collaboration With</p>
                                <p className="text-sm font-black text-slate-800 truncate">{partner}</p>
                            </div>
                        </div>
                    )}

                    {/* Emotional/Motivational Line */}
                    <div className="text-center italic">
                        <p className="text-slate-500 font-bold text-sm">
                            "{motivationalText}"
                        </p>
                    </div>

                    {/* SUBMIT BUTTON is handled by the parent form, but we can show a placeholder or visual cue here if needed */}
                </div>
            </div>
        </motion.div>
    );
};

export default SafaiEventCard;
