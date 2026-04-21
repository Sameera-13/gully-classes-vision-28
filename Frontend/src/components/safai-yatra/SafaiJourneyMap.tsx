import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Trash2, Calendar, MapPin, X, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { safaiJourneyData, categoryColors, SafaiJourneyDay } from "@/data/safaiJourneyData";
import mumbaiMap from "@/assets/mumbai-map.png";


const SelectedDayPanel = ({ day, onClose }: { day: SafaiJourneyDay; onClose: () => void }) => {
    const colors = categoryColors[day.category];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="absolute bottom-4 left-4 right-4 md:bottom-auto md:left-auto md:top-6 md:right-6 md:w-[340px] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden ring-1 ring-slate-100"
        >
            {/* Perfect Seamless Top Gradient Border */}
            <div className="absolute top-0 inset-x-0 w-full h-1.5 bg-gradient-to-r from-orange-500 to-emerald-500 z-20" />

            <div className={`pt-6 pb-5 px-6 ${colors.bg} relative`}>
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-white/60 hover:bg-white text-slate-700 transition shadow-sm z-20"
                >
                    <X className="w-4 h-4" />
                </button>
                
                {/* Day -> Date -> Location Hierarchy */}
                <div className="flex flex-col gap-2.5 relative z-10 mt-1">
                    <div className="flex items-center gap-2">
                        <div className="bg-orange-500 text-white px-2.5 py-1 rounded-md shadow-sm flex items-baseline gap-1">
                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-90">Day</span>
                            <span className="text-sm font-black leading-none">{day.day}</span>
                        </div>
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-white/90 backdrop-blur-sm ${colors.text} shadow-sm border border-white/50 leading-none`}>
                            {day.category}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600 font-bold mt-1.5">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm tracking-wide leading-none">{day.date}</span>
                    </div>

                    <h3 className="text-[26px] font-black text-slate-900 leading-tight mt-1 tracking-tight">
                        {day.locationName}
                    </h3>
                    {day.locationLink && (
                        <a 
                            href={day.locationLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[13px] text-[#F97316] hover:underline font-bold flex items-center gap-1 mt-1"
                        >
                            <MapPin className="w-3.5 h-3.5" />
                            View on Google Maps
                        </a>
                    )}
                </div>
            </div>

            <div className="p-6">
                <div className="mb-6">
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" /> NGO Partner
                    </p>
                    <p className="text-slate-800 font-bold text-sm bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-100 shadow-sm inline-block">
                        {day.partner}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-1">
                    <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 flex flex-col justify-between">
                        <div>
                            <Users className="w-4.5 h-4.5 text-emerald-600 mb-1.5" />
                            <p className="text-[10px] text-emerald-800/60 font-black uppercase tracking-wider mb-1">Volunteers</p>
                        </div>
                        <p className="text-2xl font-black text-emerald-700 tabular-nums leading-none">{day.volunteers || '--'}</p>
                    </div>
                    <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 flex flex-col justify-between">
                        <div>
                            <Trash2 className="w-4.5 h-4.5 text-orange-600 mb-1.5" />
                            <p className="text-[10px] text-orange-800/60 font-black uppercase tracking-wider mb-1">Waste Goal</p>
                        </div>
                        <p className="text-2xl font-black text-orange-700 tabular-nums leading-none">TBD</p>
                    </div>
                </div>

                {day.status === 'upcoming' && (
                    <Link
                        to={`/safai-yatra/day/${day.day}`}
                        className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-orange-500/25 active:scale-[0.98]"
                    >
                        <ExternalLink className="w-4.5 h-4.5" />
                        Register for this Drive
                    </Link>
                )}
            </div>
        </motion.div>
    );
};

// Accurate geographic coordinates — browser-verified against the Mumbai map image
// Calibrated against visible landmarks: Borivali, Dahisar, Thane, Juhu Beach,
// Bandra, Dadar, Marine Drive, Colaba, Vashi, Navi Mumbai
const adjustedCoordinates: Record<number, { x: number; y: number }> = {
    1: { x: 42.5, y: 9.0 },  // Velankanni Beach (Uttan) — north-west coast peninsula
    2: { x: 42.0, y: 16.5 }, // Gorai Beach — Borivali west coastal area
    3: { x: 48.0, y: 11.5 }, // Dahisar — north Mumbai, east of Gorai
    4: { x: 44.5, y: 14.0 }, // Borivali — Borivali West area
    5: { x: 42.5, y: 27.5 }, // Malwani, Malad — Malad West coastal area
    6: { x: 40.0, y: 32.5 }, // Versova Beach — Andheri West coast
    7: { x: 41.5, y: 38.5 }, // Juhu Beach — Juhu coastal strip
    8: { x: 54.0, y: 24.5 }, // Aarey Colony — Smashan Bhumi area near Powai Lake
    9: { x: 62.5, y: 33.5 }, // Powai Lake — Powai area lake
    10: { x: 67.5, y: 45.5 }, // Ghatkopar — east of Powai Lake
    11: { x: 65.0, y: 14.5 }, // Thane Lake / Thane city area
    12: { x: 76.5, y: 23.5 }, // Mumbra — east of Thane creek
    13: { x: 78.5, y: 55.5 }, // Vashi Mangrove — Navi Mumbai, Vashi area
    14: { x: 71.5, y: 63.5 }, // Mankhurd — Mumbai harbour line area
    15: { x: 67.5, y: 59.5 }, // Govandi — south of Mankhurd
    16: { x: 61.5, y: 49.5 }, // Kurla Railway Track — central Mumbai corridor
    17: { x: 55.5, y: 62.5 }, // Wadala — Wadala East harbour area
    18: { x: 44.0, y: 93.5 }, // Geeta Nagar — Colaba / Cuffe Parade side south Mumbai
    19: { x: 43.0, y: 80.5 }, // Girgaon Chowpatty — Marine Drive beach
    20: { x: 42.5, y: 56.5 }, // Dadar Beach — north of Mahim Bay
    21: { x: 46.5, y: 51.5 }, // Mahim / Dharavi area — Mahim Bay region
    22: { x: 41.5, y: 45.5 }, // Carter Road — Bandra West coastal promenade
};

// Category legend data
const categories = [
    { name: "Beach", color: "bg-[#F97316]" },
    { name: "Gully", color: "bg-[#FB923C]" },
    { name: "Garden", color: "bg-[#10B981]" },
    { name: "Lake", color: "bg-[#3B82F6]" },
    { name: "Mangrove", color: "bg-[#10B981]" },
    { name: "Railway", color: "bg-[#64748B]" },
];

export const SafaiJourneyMap = () => {
    const [selectedDay, setSelectedDay] = useState<SafaiJourneyDay | null>(null);

    return (
        <section className="py-12 lg:py-20 bg-gradient-to-b from-white via-slate-50/50 to-white" id="map">
            <div className="container px-4 mx-auto">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
                    <div className="flex h-1.5 w-32 mx-auto mb-6 rounded-full overflow-hidden shadow-sm">
                        <div className="flex-1 bg-[#F97316]" />
                        <div className="flex-1 bg-slate-200" />
                        <div className="flex-1 bg-[#10B981]" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        Interactive <span className="text-[#F97316]">Impact Map</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Explore our 22-day journey across Mumbai, Navi Mumbai, and Thane. Tap any pin to see details.
                    </p>
                </div>

                {/* Map Container */}
                <div className="w-full max-w-4xl mx-auto">

                    {/* Map Card */}
                    <div className="relative bg-white rounded-3xl shadow-[0_8px_40px_rgb(0,0,0,0.08)] border border-slate-200/80">

                        {/* Top gradient accent */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F97316] via-[#3B82F6] to-[#10B981] z-10" />

                        {/* Map Image + Pins */}
                        <div className="relative">
                            <img
                                src={mumbaiMap}
                                alt="Mumbai City Map showing Safai Yatra cleanup locations"
                                className="w-full h-auto block rounded-3xl"
                            />

                            {/* Dark overlay for better pin visibility */}
                            <div className="absolute inset-0 bg-slate-900/[0.03] rounded-3xl" />

                            {/* Map Pins */}
                            <div className="absolute inset-0 z-10">
                                {safaiJourneyData.map((day) => {
                                    const colors = categoryColors[day.category];
                                    const isSelected = selectedDay?.day === day.day;
                                    const coords = adjustedCoordinates[day.day] || day.coordinates;

                                    return (
                                        <motion.div
                                            key={day.day}
                                            initial={{ scale: 0, opacity: 0 }}
                                            whileInView={{ scale: 1, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ type: "spring", delay: day.day * 0.04, stiffness: 300, damping: 20 }}
                                            className="absolute z-20 group"
                                            style={{
                                                left: `${coords.x}%`,
                                                top: `${coords.y}%`,
                                                transform: "translate(-50%, -50%)",
                                            }}
                                        >
                                            <div className="relative group">
                                                {/* Pin Shape Container */}
                                                <motion.button
                                                    onClick={() => setSelectedDay(day)}
                                                    className={`relative flex flex-col items-center transition-all duration-300 cursor-pointer z-20
                                                        ${isSelected ? 'scale-125 -translate-y-2' : 'hover:scale-110 hover:-translate-y-1'}
                                                    `}
                                                    aria-label={`Day ${day.day}: ${day.locationName}`}
                                                >
                                                    {/* Pin Body (Circle) */}
                                                    <div className={`
                                                        relative flex items-center justify-center rounded-full border-2 border-white shadow-lg overflow-hidden
                                                        ${isSelected
                                                            ? 'w-10 h-10 md:w-12 md:h-12 ring-4 ring-orange-500/20'
                                                            : 'w-8 h-8 md:w-10 md:h-10'
                                                        }
                                                        ${colors.pin}
                                                    `}>
                                                        <span className={`font-black text-white leading-none ${isSelected ? 'text-sm md:text-base' : 'text-xs md:text-sm'}`}>
                                                            {day.day}
                                                        </span>

                                                        {/* Shine effect */}
                                                        <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-white/20 pointer-events-none" />
                                                    </div>

                                                    {/* Pin Tip (Triangle/Diamond) */}
                                                    <div className={`
                                                        w-3 h-3 md:w-4 md:h-4 -mt-1.5 md:-mt-2 rotate-45 border-r-2 border-b-2 border-white shadow-[2px_2px_5px_rgba(0,0,0,0.1)]
                                                        ${colors.pin}
                                                    `} />

                                                    {/* Selected Pulse */}
                                                    {isSelected && (
                                                        <span className="absolute top-0 left-0 w-full h-full rounded-full border-2 border-orange-400 animate-ping opacity-30 -z-10" />
                                                    )}
                                                </motion.button>

                                                {/* Base Shadow (on the map) */}
                                                <div className={`
                                                    absolute left-1/2 -bottom-1 -translate-x-1/2 w-4 h-1.5 bg-black/20 blur-[2px] rounded-full transition-all duration-300
                                                    ${isSelected ? 'scale-150 opacity-40' : 'scale-100 opacity-20'}
                                                `} />
                                            </div>

                                            {/* Hover tooltip */}
                                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-[#0F172A] text-white text-[10px] md:text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none shadow-xl z-40">
                                                {day.locationName}
                                                <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-[#0F172A] rotate-45 -mt-1" />
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Selection Panel */}
                            <AnimatePresence>
                                {selectedDay && (
                                    <SelectedDayPanel day={selectedDay} onClose={() => setSelectedDay(null)} />
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Legend Bar */}
                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                            {categories.map((cat) => (
                                <div key={cat.name} className="flex items-center gap-2">
                                    <span className={`w-3 h-3 rounded-full ${cat.color} shadow-sm`} />
                                    <span className="text-xs font-semibold text-slate-500">{cat.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Helper text */}
                    <p className="text-center text-sm text-slate-400 mt-4 font-medium">
                        <MapPin className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                        Tap any pin to view cleanup details & register
                    </p>
                </div>
            </div>
        </section>
    );
};

export default SafaiJourneyMap;
