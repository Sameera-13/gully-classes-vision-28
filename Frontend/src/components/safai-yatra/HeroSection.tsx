import { motion } from "framer-motion";
import { ArrowRight, Download, Users, HeartHandshake, Mic } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg from "@/assets/beach-cleanup-new.jpg";

const HeroSection = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImg}
                    alt="Safai Yatra Coastline Cleanup"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />
            </div>

            <div className="container relative z-10 px-4 mx-auto text-white">
                <div className="max-w-4xl pt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex justify-center md:justify-start w-full"
                    >
                        <span className="inline-block w-fit max-w-[280px] md:max-w-none px-5 md:px-5 py-2.5 md:py-1.5 mb-6 text-[13px] md:text-sm font-semibold tracking-wider text-center md:text-left text-orange-400 uppercase bg-orange-500/10 border border-orange-500/20 rounded-[28px] md:rounded-full backdrop-blur-sm leading-[1.5]">
                            A Citywide Movement for Environmental Responsibility.
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mb-6 text-5xl font-extrabold tracking-tight md:text-7xl lg:text-8xl font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300"
                    >
                        SAFAI YATRA
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mb-10 text-xl font-medium md:text-2xl text-slate-200 lg:text-3xl max-w-3xl leading-relaxed"
                    >
                        <span className="text-orange-400">22 Days</span> • <span className="text-cyan-400">22 Locations</span> • <span className="text-emerald-400">22 Cleanups</span>
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-wrap gap-4"
                    >
                        <Link
                            to="/safai-yatra/register"
                            className="flex items-center gap-2 px-8 py-4 text-base font-bold text-white transition-all bg-orange-500 rounded-full hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25 group"
                        >
                            <Users className="w-5 h-5" />
                            Join as Volunteer
                            <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                        </Link>

                        <a
                            href="#partners"
                            className="flex items-center gap-2 px-8 py-4 text-base font-bold transition-all border-2 rounded-full text-slate-100 border-slate-100/30 hover:bg-slate-100/10 backdrop-blur-sm"
                        >
                            <HeartHandshake className="w-5 h-5" />
                            Become a Partner
                        </a>

                        <a
                            href="#influencers"
                            className="flex items-center gap-2 px-8 py-4 text-base font-bold transition-all border-2 rounded-full text-slate-100 border-slate-100/30 hover:bg-slate-100/10 backdrop-blur-sm"
                        >
                            <Mic className="w-5 h-5" />
                            Collaborate
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
