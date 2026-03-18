import { Link } from "react-router-dom";
import { ArrowRight, Heart } from "lucide-react";

const CampaignFooter = () => {
    return (
        <section className="relative py-12 lg:py-20 bg-emerald-900 text-white overflow-hidden">
            {/* Background design */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-full blur-3xl mix-blend-screen" />
            </div>

            <div className="container relative z-10 px-4 mx-auto text-center max-w-4xl">
                <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-emerald-200 uppercase bg-emerald-800/50 border border-emerald-700/50 rounded-full">
                    The Time Is Now
                </span>

                <h2 className="text-4xl md:text-6xl font-bold mb-8 font-display leading-tight">
                    Be Part of India's <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">Clean Coast Movement</span>
                </h2>

                <p className="text-xl text-emerald-100/80 mb-12">
                    Our oceans give us life. It's time we give them our protection. Join the Safai Yatra today.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <Link
                        to="/volunteer"
                        className="flex items-center gap-2 px-8 py-4 text-base font-bold text-slate-900 transition-all bg-emerald-400 rounded-full hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-500/25 group"
                    >
                        Join Safai Yatra
                        <ArrowRight className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <Link
                        to="/donate"
                        className="flex items-center gap-2 px-8 py-4 text-base font-bold text-white transition-all bg-orange-500 rounded-full hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25 group"
                    >
                        <Heart className="w-5 h-5" />
                        Donate
                    </Link>

                    <Link
                        to="/partners"
                        className="flex items-center gap-2 px-8 py-4 text-base font-bold transition-all border-2 rounded-full text-emerald-100 border-emerald-700 hover:bg-emerald-800/50 backdrop-blur-sm"
                    >
                        Partner With Us
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default CampaignFooter;
