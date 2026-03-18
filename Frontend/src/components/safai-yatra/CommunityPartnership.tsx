import { motion } from "framer-motion";
import { Handshake, Scale, TrendingUp, Sparkles } from "lucide-react";

export const CommunityPartnership = () => {
    return (
        <section className="py-12 lg:py-20 bg-white relative overflow-hidden" id="partnership">
            {/* Soft Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-60 translate-y-1/2 -translate-x-1/3" />

            <div className="container px-4 mx-auto relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
                    <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-slate-100 text-slate-600 text-xs font-bold tracking-widest uppercase mb-4 border border-slate-200">
                        <Handshake className="w-3.5 h-3.5" /> Core Philosophy
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display leading-tight">
                        Community Partnership Model
                    </h2>
                    <p className="text-lg text-slate-600">
                        The Safai Yatra is built on collaboration. Every Local Area Cleanup is conducted hand-in-hand with a dedicated Partner Organization rooted in that community.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Step 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] text-center hover:shadow-xl hover:border-orange-200 transition-all group"
                    >
                        <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Sparkles className="w-8 h-8 text-orange-500" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Local Cleanups</h3>
                        <p className="text-slate-600">
                            We identify critical areas—beaches, gullies, mangroves—and partner with local heroes to mobilize grassroots volunteers for maximum impact.
                        </p>
                    </motion.div>

                    {/* Step 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] text-center hover:shadow-xl hover:border-slate-300 transition-all group"
                    >
                        <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Scale className="w-8 h-8 text-slate-600" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Garbage Measurement</h3>
                        <p className="text-slate-600">
                            After every cleanup drive, the collected waste is rigorously transported, sorted, and weighed in kilograms to capture the precise physical outcome.
                        </p>
                    </motion.div>

                    {/* Step 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] text-center hover:shadow-xl hover:border-emerald-200 transition-all group"
                    >
                        <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <TrendingUp className="w-8 h-8 text-emerald-600" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Impact Tracking</h3>
                        <p className="text-slate-600">
                            All data is recorded publicly. We maintain an open ledger of volunteers mobilized and waste removed, ensuring 100% transparency.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CommunityPartnership;
