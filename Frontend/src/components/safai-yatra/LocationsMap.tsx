import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

// Placeholder data for 22 locations
const locations = Array.from({ length: 22 }, (_, i) => ({
    id: i + 1,
    city: ["Mumbai", "Goa", "Kochi", "Chennai", "Pondicherry", "Vizag", "Puri", "Mangalore"][Math.floor(Math.random() * 8)],
    beach: `Beach ${i + 1}`,
    date: `Day ${i + 1} - Oct ${i + 1}`,
    partner: `Local NGO ${i + 1}`,
    status: i < 12 ? "completed" : i === 12 ? "active" : "upcoming" // Simulated progress
}));

const LocationsMap = () => {
    return (
        <section className="py-12 lg:py-20 bg-white" id="locations">
            <div className="container px-4 mx-auto">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        22 Days. 22 Beaches.
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Follow the Yatra's journey across India's coastline. Join us at a location near you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {locations.map((loc, idx) => {
                        const isCompleted = loc.status === "completed";
                        const isActive = loc.status === "active";
                        const isUpcoming = loc.status === "upcoming";

                        let badgeColor = "bg-slate-100 text-slate-500";
                        let ringColor = "ring-slate-100";
                        if (isCompleted) {
                            badgeColor = "bg-emerald-100 text-emerald-700";
                            ringColor = "ring-emerald-500 border-emerald-500 shadow-md shadow-emerald-100";
                        } else if (isActive) {
                            badgeColor = "bg-orange-100 text-orange-700 animate-pulse";
                            ringColor = "ring-orange-500 border-orange-500 shadow-lg shadow-orange-200";
                        }

                        return (
                            <motion.div
                                key={loc.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: (idx % 8) * 0.05 }}
                                className={`relative p-6 rounded-2xl border-2 transition-all ${ringColor} ${isUpcoming ? 'bg-slate-50/50 border-slate-200' : 'bg-white'}`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className={`p-2 rounded-lg ${isActive ? 'bg-orange-500 text-white' : isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 text-lg leading-tight">{loc.city}</h3>
                                            <p className="text-sm font-medium text-slate-500">{loc.beach}</p>
                                        </div>
                                    </div>
                                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${badgeColor}`}>
                                        {isActive ? 'Today' : isCompleted ? 'Done' : 'Up Next'}
                                    </span>
                                </div>

                                <div className="space-y-2 mt-6">
                                    <div className="flex items-center text-sm text-slate-600">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        {loc.date}
                                    </div>
                                    <div className="flex items-center text-sm text-slate-600">
                                        <span className="font-semibold mr-1">Partner:</span> {loc.partner}
                                    </div>
                                </div>

                                {/* Link overlay for upcoming locations */}
                                {isUpcoming && (
                                    <div className="mt-4 pt-4 border-t border-slate-100">
                                        <a href="#volunteer" className="text-sm font-bold text-orange-500 hover:text-orange-600 hover:underline">
                                            Register for this drive &rarr;
                                        </a>
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default LocationsMap;
