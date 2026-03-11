import { motion } from "framer-motion";
import { AtSign, MapPin, User } from "lucide-react";
import salehaImg from "@/assets/saleh-fatma-influncer.jpg";

const influencersData = [
    {
        id: 1,
        name: "Syed Saleha Fatma",
        handle: "salehasyeddd",
        location: "Malad, Mumbai",
        image: salehaImg
    }
];

const InfluencersGrid = () => {
    return (
        <section className="py-24 bg-white" id="influencers">
            <div className="max-w-[1500px] mx-auto">
                <div className="text-center mb-16 px-4">
                    <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold tracking-wider text-emerald-600 uppercase bg-emerald-50 border border-emerald-200 rounded-full">
                        Voices of the Movement
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        Influencer Partners
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Top social media voices are stepping out from behind the screen and onto the sand to lead by example.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-6 px-4 py-8">
                    {influencersData.map((infl) => (
                        <div
                            key={infl.id}
                            className="w-[280px] sm:w-[300px] flex-shrink-0"
                        >
                            <div className="h-full group bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 hover:scale-[1.02] transition-all duration-300 text-center flex flex-col items-center">
                                <div className="w-24 h-24 mb-4 rounded-full flex items-center justify-center bg-white border-4 border-white shadow-sm ring-2 ring-orange-100 group-hover:ring-orange-500 transition-all text-slate-300 overflow-hidden">
                                    {infl.image ? (
                                        <img src={infl.image} alt={infl.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-12 h-12" />
                                    )}
                                </div>
                                <h3 className="font-bold text-lg text-slate-900 group-hover:text-orange-600 transition-colors">
                                    {infl.name}
                                </h3>
                                <a
                                    href={`https://instagram.com/${infl.handle.replace('@', '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-4 cursor-pointer"
                                >
                                    <AtSign className="w-3.5 h-3.5 mr-1" />
                                    {infl.handle.replace('@', '')}
                                </a>
                                <div className="flex items-center text-xs text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200 mt-auto">
                                    <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                                    {infl.location}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center px-4">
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
