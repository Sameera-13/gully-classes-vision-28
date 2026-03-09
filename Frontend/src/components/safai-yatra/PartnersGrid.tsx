import { motion } from "framer-motion";
import oceanOweLogo from "@/assets/ocean-owe-logo.jpg";

type PartnerType = "Corporate CSR" | "NGO Partner" | "Local Community";

const partners: { id: number; name: string; type: PartnerType; logo?: string }[] = [
    { id: 1, name: "Ocean Owe Foundation", type: "NGO Partner", logo: oceanOweLogo },
    { id: 2, name: "For Future India", type: "NGO Partner" },
    { id: 3, name: "Sparkling wings", type: "NGO Partner" },
    { id: 4, name: "Junon Foundation", type: "NGO Partner" },
    { id: 5, name: "Gurukul and ISM School", type: "NGO Partner" },
    { id: 6, name: "Wagoba Foundation", type: "NGO Partner" },
    { id: 7, name: "Corporate CSR 1", type: "Corporate CSR" },
    { id: 8, name: "Corporate CSR 2", type: "Corporate CSR" },
    { id: 9, name: "Corporate CSR 3", type: "Corporate CSR" },
    { id: 10, name: "Corporate CSR 4", type: "Corporate CSR" },
    { id: 11, name: "Local Community 1", type: "Local Community" },
    { id: 12, name: "Local Community 2", type: "Local Community" },
    { id: 13, name: "Local Community 3", type: "Local Community" },
    { id: 14, name: "Local Community 4", type: "Local Community" },
];

const PartnersGrid = () => {
    return (
        <section className="py-24 bg-slate-50 border-y border-slate-200" id="partners">
            <div className="container px-4 mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        Our Clean Coast Coalition
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        A massive movement requires massive support. Meet the organizations powering the Safai Yatra.
                    </p>
                </div>

                {/* Categories */}
                {['Corporate CSR', 'NGO Partner', 'Local Community'].map((category, catIdx) => (
                    <div key={category} className="mb-12 last:mb-0">
                        <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest text-center mb-8">
                            {category}s
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {partners.filter(p => p.type === category).map((partner, idx) => (
                                <motion.div
                                    key={partner.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-center aspect-square grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
                                    title={partner.name}
                                >
                                    <span className="font-bold text-slate-800 text-sm">
                                        {partner.logo ? (
                                            <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain mix-blend-multiply" />
                                        ) : (
                                            partner.name
                                        )}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}

                <div className="mt-16 text-center">
                    <a
                        href="#get-involved"
                        className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-slate-700 transition-all bg-white border-2 border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300"
                    >
                        Partner With Us
                    </a>
                </div>
            </div>
        </section>
    );
};

export default PartnersGrid;
