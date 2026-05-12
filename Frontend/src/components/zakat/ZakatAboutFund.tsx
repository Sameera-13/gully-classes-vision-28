import { motion } from "framer-motion";
import { History, Users, ShieldCheck, HeartPulse } from "lucide-react";
import zakatImpact from "@/assets/children-group-joy.jpg";

export const ZakatAboutFund = () => {
    const features = [
        {
            icon: <History className="w-5 h-5 text-emerald-600" />,
            title: "Proven Track Record",
            description: "Over 5 years of dedicated service to Mumbai's underserved communities."
        },
        {
            icon: <Users className="w-5 h-5 text-emerald-600" />,
            title: "Community Driven",
            description: "Managed by local volunteers and professionals who know the ground reality."
        },
        {
            icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
            title: "100% Shariah Compliant",
            description: "Strict verification process ensuring Zakat reaches only eligible beneficiaries."
        },
        {
            icon: <HeartPulse className="w-5 h-5 text-emerald-600" />,
            title: "Zero Admin Deduction",
            description: "We ensure 100% of your Zakat goes directly into the hands of those in need."
        }
    ];

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container px-4 mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text Content */}
                    <div className="flex-1 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                                What is <span className="text-emerald-700">GCF Zakat Fund?</span>
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed mb-8">
                                Gully Classes Zakat Fund is a transparent and structured initiative dedicated to the ethical
                                collection and distribution of Zakat. We bridge the gap between Zakit givers and
                                deserving beneficiaries through technology, transparency, and deep-rooted community trust.
                            </p>

                            <div className="space-y-6">
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1, duration: 0.5 }}
                                        className="flex gap-4 group"
                                    >
                                        <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                                            {feature.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-900 mb-1">{feature.title}</h4>
                                            <p className="text-slate-500 leading-snug">{feature.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex-1 relative"
                    >
                        <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-emerald-900/10 border-8 border-white">
                            <img
                                src={zakatImpact}
                                alt="Zakat Distribution Impact"
                                className="w-full h-auto object-cover aspect-[4/3]"
                            />
                        </div>

                        {/* Decorative Background Element */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -z-10 opacity-60"></div>
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -z-10 opacity-60"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
