import { HandCoins, SearchCheck, Users, Truck, FileText } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        icon: HandCoins,
        title: "Donate",
        description: "You make a secure Zakat contribution."
    },
    {
        icon: SearchCheck,
        title: "Verification",
        description: "We identify eligible beneficiaries."
    },
    {
        icon: Users,
        title: "Allocation",
        description: "Funds are allocated to specific programs."
    },
    {
        icon: Truck,
        title: "Distribution",
        description: "Aid reaches those in need directly."
    },
    {
        icon: FileText,
        title: "Impact Report",
        description: "You receive an update on the impact."
    }
];

export const ZakatJourney = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container px-4 mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <span className="text-emerald-600 font-semibold tracking-wider uppercase text-sm mb-3 block">
                        Transparency & Trust
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">
                        Your Zakat Journey
                    </h2>
                    <p className="text-slate-600 text-lg">
                        We ensure 100% transparency in how your Zakat reaches the most deserving.
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0" />

                    <div className="grid lg:grid-cols-5 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-20 h-20 rounded-2xl bg-white border-2 border-emerald-50 shadow-sm flex items-center justify-center mb-6 group-hover:border-emerald-500 group-hover:bg-emerald-50 transition-all duration-500 relative">
                                    <step.icon className="w-8 h-8 text-emerald-600/60 group-hover:text-emerald-700 transition-colors" />


                                </div>

                                <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-slate-500 leading-relaxed max-w-[180px]">
                                    {step.description}
                                </p>
                                <div className="md:hidden my-4 text-emerald-200">
                                    ▼
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
