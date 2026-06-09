import { motion } from "framer-motion";
import { ArrowRight, Download, Users, HeartHandshake, Mic } from "lucide-react";
import { Link } from "react-router-dom";
import heroImg from "@/assets/beach-cleanup-group.jpg";

import safaiYatraLogo from "@/assets/safai-yatra-logo - Copy.jpg";
import { safaiJourneyData } from "@/data/safaiJourneyData";

const HeroSection = () => {
    // Calculate total volunteers and total waste collected from all completed days
    const totalVolunteers = "1500+";
    const totalWasteKg = "12000";

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pb-16 md:pb-24">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImg}
                    alt="Safai Yatra Coastline Cleanup"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />
            </div>

            <div className="container relative z-10 px-4 mx-auto text-white flex flex-col items-center text-center">
                <div className="max-w-4xl pt-12 md:pt-24 flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col items-center"
                    >
                        <motion.img
                            src={safaiYatraLogo}
                            alt="Safai Yatra Logo"
                            className="w-24 h-24 md:w-32 md:h-32 mb-5 md:mb-8 rounded-full shadow-2xl border-4 border-white/30 object-cover"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        />

                        {/* UPCOMING CLEANUP ANNOUNCEMENT */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="mb-6 px-4 py-2.5 sm:px-6 sm:py-4 bg-orange-500/20 backdrop-blur-lg border border-orange-500/30 rounded-full sm:rounded-3xl flex flex-row items-center justify-center gap-2 sm:gap-4 shadow-[0_8px_32px_rgba(249,115,22,0.15)] ring-1 ring-orange-500/10 max-w-full overflow-hidden"
                        >
                            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                                <div className="flex h-3 w-3 sm:h-4 sm:w-4 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 sm:h-4 sm:w-4 bg-orange-500"></span>
                                </div>
                                <span className="text-orange-400 font-black text-[10px] min-[400px]:text-xs sm:text-lg md:text-2xl uppercase tracking-[0.02em] font-display whitespace-nowrap">
                                    Next Cleanup: Tomorrow!
                                </span>
                            </div>
                            <div className="h-4 sm:h-6 w-[2px] bg-orange-500/20 shrink-0" />
                            <p className="text-orange-50 font-semibold text-[9px] min-[400px]:text-[11px] sm:text-base md:text-lg tracking-tight whitespace-nowrap">
                                 Join us at <span className="text-orange-400 font-black">Wadala</span>. 
                                 <Link to="/safai-yatra/day/23" className="ml-2 px-3 py-1 bg-orange-500 text-white rounded-full text-[10px] sm:text-xs font-black hover:bg-orange-600 transition-colors uppercase tracking-wider">
                                    Register Now
                                 </Link>
                            </p>
                        </motion.div>

                        {/* SUCCESS ANNOUNCEMENT BANNER */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="mb-6 px-4 py-2.5 sm:px-6 sm:py-4 bg-emerald-500/20 backdrop-blur-lg border border-emerald-500/30 rounded-full sm:rounded-3xl flex flex-row items-center justify-center gap-2 sm:gap-4 shadow-[0_8px_32px_rgba(16,185,129,0.15)] ring-1 ring-emerald-500/10 max-w-full overflow-hidden"
                        >
                            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                                <div className="flex h-3 w-3 sm:h-4 sm:w-4 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 sm:h-4 sm:w-4 bg-emerald-500"></span>
                                </div>
                                <span className="text-emerald-400 font-black text-[10px] min-[400px]:text-xs sm:text-lg md:text-2xl uppercase tracking-[0.02em] font-display whitespace-nowrap">
                                    22 Days Completed!
                                </span>
                            </div>
                            <div className="h-4 sm:h-6 w-[2px] bg-emerald-500/20 shrink-0" />
                            <p className="text-emerald-50 font-semibold text-[9px] min-[400px]:text-[11px] sm:text-base md:text-lg tracking-tight whitespace-nowrap">
                                 22 Days Successful! Thank you for joining us on this amazing journey!
                            </p>
                        </motion.div>

                        <span className="inline-block max-w-[260px] sm:max-w-none px-3 py-1.5 sm:px-4 md:py-1.5 mb-4 md:mb-6 text-[11px] sm:text-sm leading-snug font-semibold tracking-wider text-center text-orange-400 uppercase bg-orange-500/10 border border-orange-500/20 rounded-full backdrop-blur-sm">
                            A Citywide Movement for Environmental Responsibility.
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mb-4 md:mb-6 text-5xl font-extrabold tracking-tight md:text-7xl lg:text-8xl font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300"
                    >
                        SAFAI YATRA
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mb-6 md:mb-8 text-[13px] min-[375px]:text-sm sm:text-xl font-medium md:text-2xl text-slate-200 lg:text-3xl max-w-5xl flex-wrap justify-center flex items-center gap-x-3 gap-y-2 text-center"
                    >
                        <span className="text-orange-400">22 Days</span>
                        <span className="hidden sm:inline-block text-slate-400">•</span>
                        <span className="text-cyan-400">22 Locations</span>
                        <span className="hidden sm:inline-block text-slate-400">•</span>
                        <span className="text-emerald-400">{totalVolunteers} Volunteers</span>
                        <span className="hidden sm:inline-block text-slate-400">•</span>
                        <span className="text-pink-400">{totalWasteKg} KG Waste</span>
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center w-full sm:w-auto px-6 sm:px-0 relative -top-2"
                    >
                        <Link
                            to="/safai-yatra/register"
                            className="flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-4 text-base font-bold text-white transition-all bg-orange-500 rounded-full hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25 group"
                        >
                            <Users className="w-5 h-5" />
                            Join as Volunteer
                            <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                        </Link>

                        <a
                            href="#partners"
                            className="flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-4 text-base font-bold transition-all border-2 rounded-full text-slate-100 border-slate-100/30 hover:bg-slate-100/10 backdrop-blur-sm"
                        >
                            <HeartHandshake className="w-5 h-5" />
                            Become a Partner
                        </a>

                        <a
                            href="#ambassadors"
                            className="flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-4 text-base font-bold transition-all border-2 rounded-full text-slate-100 border-slate-100/30 hover:bg-slate-100/10 backdrop-blur-sm"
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
