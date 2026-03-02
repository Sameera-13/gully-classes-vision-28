import { motion } from "framer-motion";
import { AtSign, MapPin } from "lucide-react";

// Placeholder data for 30 influencers (showing 8 in UI for brevity, or mapping over a larger array)
const influencers = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    name: `Influencer Name ${i + 1}`,
    handle: `@influencer${i + 1}`,
    location: ["Juhu Beach, Mumbai", "Marina Beach, Chennai", "Baga Beach, Goa", "Rushikonda, Vizag"][Math.floor(Math.random() * 4)],
    imageUrl: `https://i.pravatar.cc/150?u=safai-infl-${i + 1}`,
}));

const InfluencersGrid = () => {
    return (
        <section className="py-24 bg-white" id="influencers">
            <div className="container px-4 mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold tracking-wider text-emerald-600 uppercase bg-emerald-50 border border-emerald-200 rounded-full">
                        Voices of the Movement
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        Backed by 30+ Creators
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Top social media voices are stepping out from behind the screen and onto the sand to lead by example.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {influencers.map((infl, idx) => (
                        <motion.div
                            key={infl.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            className="group bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all text-center flex flex-col items-center"
                        >
                            <div className="w-24 h-24 mb-4 rounded-full overflow-hidden border-4 border-white shadow-sm ring-2 ring-orange-100 group-hover:ring-orange-500 transition-all">
                                <img src={infl.imageUrl} alt={infl.name} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 group-hover:text-orange-600 transition-colors">
                                {infl.name}
                            </h3>
                            <a href="#" className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-4">
                                <AtSign className="w-3.5 h-3.5 mr-1" />
                                {infl.handle.replace('@', '')}
                            </a>
                            <div className="flex items-center text-xs text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200 mt-auto">
                                <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                                {infl.location}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="#collaborate"
                        className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white transition-all bg-emerald-600 rounded-full hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/25"
                    >
                        Collaborate as an Influencer
                    </a>
                </div>
            </div>
        </section>
    );
};

export default InfluencersGrid;
