import { motion } from "framer-motion";
import { Award, Trophy, Medal, Scroll } from "lucide-react";

export const ImpactAwards = () => {
    return (
        <section className="py-12 lg:py-20 bg-slate-50 relative border-t border-slate-100" id="awards">
            <div className="container px-4 mx-auto max-w-6xl">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Left: Text Content */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-orange-100 text-orange-800 text-xs font-bold tracking-widest uppercase mb-4 border border-orange-200">
                                <Award className="w-3.5 h-3.5" /> Mission Recognition
                            </span>

                            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display leading-tight">
                                Safai Yatra <br /> Impact Awards
                            </h2>

                            <div className="space-y-6 text-lg text-slate-600 mb-8">
                                <p>
                                    At the conclusion of the 22-day mission, the total garbage collected across all 22 locations will be transparently measured and audited.
                                </p>
                                <p>
                                    To honor the incredible grassroots efforts spanning Mumbai, we will be recognizing our outstanding local partners who mobilize their communities for maximum impact.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Awards Structure */}
                    <div className="lg:w-1/2 w-full space-y-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white p-6 rounded-2xl border-2 border-orange-200 shadow-xl shadow-orange-500/5 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Trophy className="w-32 h-32 text-orange-500" />
                            </div>
                            <div className="relative z-10 flex items-start gap-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-inner flex-shrink-0">
                                    <Trophy className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-1">Top 3 Organizations</h3>
                                    <p className="text-slate-600 text-sm font-medium">
                                        The 3 partner organizations with the highest measurable impact will be honored with an official Safai Yatra Trophy and Special Recognition Award.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="bg-white p-6 rounded-2xl border-2 border-slate-200 shadow-md relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Scroll className="w-32 h-32 text-slate-500" />
                            </div>
                            <div className="relative z-10 flex items-start gap-4">
                                <div className="w-12 h-12 bg-slate-100 border border-slate-200 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Medal className="w-6 h-6 text-slate-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-1">Impact Certificates</h3>
                                    <p className="text-slate-600 text-sm font-medium">
                                        Every participating partner organization will receive an Official Participation Certificate detailing their specific contribution to the city's cleanliness.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImpactAwards;
