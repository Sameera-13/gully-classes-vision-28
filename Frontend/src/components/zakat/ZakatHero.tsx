
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";

import { IslamicPatternBackground } from "./IslamicPatternBackground";
import { Link } from "react-router-dom";

import ramadanHeroFull from "@/assets/ramadan-main-hero.png";

export const ZakatHero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={ramadanHeroFull}
                    alt="Ramadan Background"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
            </div>
            <IslamicPatternBackground />

            <div className="container relative z-10 px-4 pt-20 pb-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 mb-8 text-sm font-medium tracking-widest text-emerald-100 uppercase bg-emerald-900/30 rounded-full border border-emerald-500/30 backdrop-blur-md shadow-lg"
                    >
                        <span className="font-arabic text-xl leading-none pt-1 drop-shadow-md">بسم الله الرحمن الرحيم</span>
                    </motion.div>

                    <h1 className="mb-8 text-4xl md:text-6xl font-bold tracking-tight text-white font-display leading-[1.1] drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
                        Safaiyatra 2026 <span className="text-emerald-400">Mumbai</span> - <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-emerald-100 to-white relative inline-block filter drop-shadow-lg">
                            Trusted Zakat & Charity
                            {/* Decorative underline */}
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-emerald-400 opacity-80" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.00025 6.99997C2.00025 6.99997 59.5471 -0.575084 120.359 3.0002C181.17 6.57548 214.359 8.99997 214.359 8.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto mb-12 text-xl md:text-2xl text-emerald-50/90 leading-relaxed font-light drop-shadow-md">
                        Through this campaign, empower Mumbai's underserved communities through your
                        <span className="text-emerald-300 font-semibold block">Zakat, Fitra, and Sadaqah al-Fitr.</span>
                        <span className="block mt-4 text-emerald-400 font-bold tracking-wide text-lg text-glow">100% Transparency • 100% Local Impact</span>
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full px-4 sm:px-0">
                        <Link to="/donate?type=zakat" className="w-full sm:w-auto">
                            <Button
                                size="lg"
                                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 md:px-10 py-6 md:py-7 text-base md:text-lg font-bold shadow-[0_0_40px_-5px_rgba(5,150,105,0.4)] hover:shadow-[0_0_60px_-10px_rgba(5,150,105,0.6)] border border-emerald-500/50 transition-all duration-300 transform hover:-translate-y-1"
                            >
                                Donate زكاة <Heart className="w-5 h-5 ml-2 fill-white" />
                            </Button>
                        </Link>
                        <a href="#zakat-impact" className="w-full sm:w-auto">
                            <Button
                                variant="outline"
                                size="lg"
                                className="w-full sm:w-auto text-white border-white/20 bg-white/5 hover:bg-white/10 hover:border-emerald-400 hover:text-emerald-200 rounded-full px-8 py-6 md:py-7 text-base md:text-lg font-medium backdrop-blur-sm transition-all duration-300"
                            >
                                View Impact <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
