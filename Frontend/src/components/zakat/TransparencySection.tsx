import { motion } from "framer-motion";

const allocations = [
    { label: "Education & Scholarships", percentage: 40, color: "bg-blue-500" },
    { label: "Women Empowerment & Hygiene", percentage: 30, color: "bg-pink-500" },
    { label: "Youth Development Programs", percentage: 20, color: "bg-amber-500" },
    { label: "Community Relief & Emergency", percentage: 10, color: "bg-emerald-500" },
];

export const TransparencySection = () => {
    return (
        <section id="transparency" className="py-24 bg-slate-50 border-y border-slate-100">
            <div className="container px-4 mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    <div>
                        <span className="text-emerald-600 font-semibold tracking-wider uppercase text-sm mb-3 block">
                            Allocation Strategy
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-6">
                            Where Every Rupee Goes
                        </h2>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            We follow a strict Zakat allocation policy to ensure balanced community development.
                            Our focus areas are chosen based on long-term impact analysis.
                        </p>

                        <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm inline-block">
                            <div className="text-4xl font-bold text-emerald-600 mb-1 font-display">100%</div>
                            <div className="text-slate-900 font-medium">Zakat Utilization Policy</div>
                            <p className="text-slate-500 text-sm mt-2">
                                Zero administrative fees are taken from Zakat funds.
                                <br />100% of your Zakat goes directly to beneficiaries.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-8 bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
                        {allocations.map((item, index) => (
                            <div key={index}>
                                <div className="flex justify-between mb-3 text-sm font-bold text-slate-700 tracking-wide uppercase">
                                    <span>{item.label}</span>
                                    <span>{item.percentage}%</span>
                                </div>
                                <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${item.percentage}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                                        className={`h-full rounded-full ${item.color}`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};
