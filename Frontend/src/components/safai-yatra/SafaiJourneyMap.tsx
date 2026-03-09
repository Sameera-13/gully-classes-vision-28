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
            className={`absolute bottom-4 left-4 right-4 md:bottom-auto md:left-auto md:top-6 md:right-6 md:w-80 bg-white rounded-2xl shadow-2xl border z-50 overflow-hidden ${colors.border}`}
        >
            <div className={`p-4 ${colors.bg} relative`}>
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 hover:bg-white text-slate-700 transition shadow-sm"
                >
                    <X className="w-4 h-4" />
                </button>
                <div className="flex gap-2 items-center mb-2">
                    <span className="w-7 h-7 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center shadow-md">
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

                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Users className="w-4 h-4 text-emerald-500 mb-1" />
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Volunteers</p>
                        <p className="text-lg font-bold text-slate-800 tabular-nums">{day.volunteers || '--'}</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Trash2 className="w-4 h-4 text-orange-500 mb-1" />
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Waste Goal</p>
                        <p className="text-lg font-bold text-slate-800 tabular-nums">TBD</p>
                    </div>
                </div>

                {day.status === 'upcoming' && (
                    <Link
                        to={`/safai-yatra/register?location=${encodeURIComponent(day.locationName)}&day=${day.day}`}
                        className="mt-4 w-full flex items-center justify-center gap-2 bg-[#F97316] hover:bg-orange-600 text-white py-3 rounded-xl font-bold text-sm transition-all shadow-md active:scale-[0.98]"
                    >
                        <ExternalLink className="w-4 h-4" />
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
    1: { x: 43, y: 10 },  // Velankanni Beach — northwest coast peninsula
    2: { x: 42, y: 16 },  // Gorai Beach — Gorai headland, west of Borivali
    3: { x: 48, y: 14 },  // Dahisar — labeled on map upper-center
    4: { x: 44, y: 14 },  // Borivali — labeled on map upper-center
    5: { x: 42, y: 28 },  // Malwani (Malad) — Malad west coast
    6: { x: 40, y: 32 },  // Versova Beach — Andheri west coast sandy strip
    7: { x: 41, y: 38 },  // Juhu Beach — Juhu sandy strip (labeled on map)
    8: { x: 54, y: 24 },  // Aarey — large green forest zone east of Borivali
    9: { x: 62, y: 34 },  // Powai Lake — lake east of Andheri/Hiranandani
    10: { x: 67, y: 45 },  // Ghatkopar — east Mumbai, below Powai
    11: { x: 65, y: 14 },  // Thane — labeled top-right of map
    12: { x: 76, y: 22 },  // Mumbra — northeast of Thane
    13: { x: 77, y: 56 },  // Vashi Mangrove — Vashi creek/mangrove area
    14: { x: 71, y: 63 },  // Mankhurd — east Mumbai near Thane Creek mouth
    15: { x: 67, y: 59 },  // Govandi — between Ghatkopar and Mankhurd
    16: { x: 61, y: 50 },  // Kurla Railway Track — central east Mumbai
    17: { x: 55, y: 62 },  // Wadala — between Dadar and eastern suburbs
    18: { x: 44, y: 92 },  // Geeta Nagar — southern tip near Colaba
    19: { x: 43, y: 80 },  // Girgaon Chowpatty — Marine Drive north end
    20: { x: 43, y: 56 },  // Dadar Beach — Dadar, west coast
    21: { x: 47, y: 52 },  // Mahim / Dharavi — Mahim Bay area
    22: { x: 42, y: 46 },  // Carter Road Mangrove — Bandra west, Carter Road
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
        <section className="py-20 md:py-28 bg-gradient-to-b from-white via-slate-50/50 to-white" id="map">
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
                    <div className="relative bg-white rounded-3xl shadow-[0_8px_40px_rgb(0,0,0,0.08)] border border-slate-200/80 overflow-hidden">

                        {/* Top gradient accent */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F97316] via-[#3B82F6] to-[#10B981] z-10" />

                        {/* Map Image + Pins */}
                        <div className="relative">
                            <img
                                src={mumbaiMap}
                                alt="Mumbai City Map showing Safai Yatra cleanup locations"
                                className="w-full h-auto block"
                            />

                            {/* Dark overlay for better pin visibility */}
                            <div className="absolute inset-0 bg-slate-900/[0.03]" />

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
