import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Trash2, Calendar, MapPin, X, ExternalLink } from "lucide-react";
import { safaiJourneyData, categoryColors, SafaiJourneyDay } from "@/data/safaiJourneyData";
import mumbaiMap from "@/assets/mumbai-map.png";


const SelectedDayPanel = ({ day, onClose }: { day: SafaiJourneyDay; onClose: () => void }) => {
    const colors = categoryColors[day.category];

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`absolute top-4 right-4 md:top-8 md:right-8 w-[calc(100%-2rem)] md:w-80 bg-white rounded-2xl shadow-2xl border-2 z-50 overflow-hidden ${colors.border}`}
        >
            <div className={`p-4 ${colors.bg} relative`}>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1 rounded-full bg-white/50 hover:bg-white text-slate-700 transition"
                >
                    <X className="w-4 h-4" />
                </button>
                <div className="flex gap-2 items-center mb-2">
                    <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                        {day.day}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white ${colors.text} border border-slate-100`}>
                        {day.category}
                    </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 leading-tight mb-1">{day.locationName}</h3>
                <p className="text-sm font-semibold text-slate-600 flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-orange-500" /> {day.date}</p>
            </div>

            <div className="p-5">
                <div className="mb-4">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5"><Users className="w-3 h-3" /> NGO Partner</p>
                    <p className="text-slate-800 font-medium text-sm border-b border-slate-100 pb-3">{day.partner}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Users className="w-5 h-5 text-emerald-500 mb-1" />
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Volunteers</p>
                        <p className="text-lg font-bold text-slate-800 tabular-nums">{day.volunteers || '--'}</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Trash2 className="w-5 h-5 text-orange-500 mb-1" />
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Waste Goal</p>
                        <p className="text-lg font-bold text-slate-800 tabular-nums">TBD</p>
                    </div>
                </div>

                {day.status === 'upcoming' && (
                    <a href="#volunteer" className="mt-5 w-full flex items-center justify-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white py-3 rounded-xl font-bold text-sm transition-all shadow-md active:scale-[0.98]">
                        <ExternalLink className="w-4 h-4" />
                        Join this Drive
                    </a>
                )}
            </div>
        </motion.div>
    );
};

export const SafaiJourneyMap = () => {
    const [selectedDay, setSelectedDay] = useState<SafaiJourneyDay | null>(null);

    return (
        <section className="py-24 bg-white" id="map">
            <div className="container px-4 mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="flex h-1.5 w-32 mx-auto mb-6 rounded-full overflow-hidden shadow-sm">
                        <div className="flex-1 bg-[#F97316]" />
                        <div className="flex-1 bg-slate-200" />
                        <div className="flex-1 bg-[#10B981]" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        Interactive <span className="text-[#F97316]">Impact Map</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Explore our 22-day journey across the city. Click any pin to see the cleanup category and partner organization.
                    </p>
                </div>

                <div className="bg-slate-50 rounded-[2.5rem] shadow-inner border border-slate-100 w-full max-w-5xl mx-auto overflow-hidden relative min-h-[700px] flex items-center justify-center p-8 md:p-12">

                    {/* The Map Graphic Container */}
                    <div className="relative w-full max-w-xl md:max-w-2xl mx-auto bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden">

                        {/* Map exactly dictates the width and height of the relative container */}
                        <img
                            src={mumbaiMap}
                            alt="Premium Mumbai City Map"
                            className="w-full h-auto block pointer-events-none"
                        />

                        {/* Map Pins container perfectly covering the image */}
                        <div className="absolute inset-0 z-10">
                            {safaiJourneyData.map((day) => {
                                const colors = categoryColors[day.category];
                                const isSelected = selectedDay?.day === day.day;

                                return (
                                    <motion.div
                                        key={day.day}
                                        initial={{ scale: 0, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", delay: day.day * 0.03 }}
                                        className="absolute z-20 group -translate-x-1/2 -translate-y-1/2"
                                        style={{ left: `${day.coordinates.x}%`, top: `${day.coordinates.y}%` }}
                                    >
                                        <button
                                            onClick={() => setSelectedDay(day)}
                                            className={`relative w-7 h-7 md:w-9 md:h-9 rounded-full border-2 shadow-xl flex items-center justify-center transition-all cursor-pointer hover:scale-110 active:scale-95
                                            ${isSelected ? 'border-white ring-4 ring-orange-100 scale-110 z-30' : 'border-white scale-100 rotate-0'} 
                                            ${colors.pin}`}
                                            aria-label={`View ${day.locationName} info`}
                                        >
                                            <span className="text-[10px] md:text-xs font-black text-white leading-none">
                                                {day.day}
                                            </span>

                                            {/* Label Tag on small screens / always if needed */}
                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-white border border-slate-100 text-slate-800 text-[8px] md:text-[9px] font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-sm z-40">
                                                {day.locationName}
                                            </div>
                                        </button>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Active Selection Panel */}
                    <AnimatePresence>
                        {selectedDay && (
                            <SelectedDayPanel day={selectedDay} onClose={() => setSelectedDay(null)} />
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default SafaiJourneyMap;
