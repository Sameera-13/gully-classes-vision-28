import { motion } from "framer-motion";
import gcfLogo from "@/assets/g-c-f.jpg";
import oceanOweLogo from "@/assets/ocean-owe-logo.jpg";
import forFutureIndiaLogo from "@/assets/for-future-india.png";
import sparklingWingsLogo from "@/assets/sparkling-wings.png";
import junoonFoundationLogo from "@/assets/junoon-foundation.jpg";
import RootsLogo from "@/assets/Roots-logo.jpeg";
import jannahLogo from "@/assets/jannah-logo.png";

const InitiativeSection = () => {
    const partners = [
        { name: "Roots of Kindness", logo: RootsLogo },
    ];

    return (
        <section className="py-16 bg-slate-50 border-y border-slate-100 initiative-section">
            <div className="container px-4 mx-auto text-center">
                {/* Heading & Logo */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
                    <h2 className="text-2xl md:text-4xl font-bold text-slate-900 font-display leading-tight">
                        An Initiative by Gully Classes Foundation
                    </h2>
                    
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-block"
                    >
                        <div className="w-20 h-20 md:w-28 md:h-28 bg-white rounded-full p-2 shadow-md border border-slate-100 flex items-center justify-center overflow-hidden">
                            <img 
                                src={gcfLogo} 
                                alt="Gully Classes Foundation" 
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </motion.div>
                </div>

                {/* Subheading & Partner Logos */}
                <div className="flex flex-wrap items-center justify-center gap-6 mt-16 pt-8 border-t border-slate-100">
                    <div className="flex flex-col items-center sm:items-end">
                        <h3 className="text-xl md:text-2xl font-semibold text-slate-700 font-display italic">
                            supported by
                        </h3>
                        <div className="flex h-1.5 w-full max-w-[120px] mt-2 rounded-full overflow-hidden shadow-sm">
                            <div className="flex-1 bg-[#F97316]" />
                            <div className="flex-1 bg-white" />
                            <div className="flex-1 bg-[#10B981]" />
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
                        {partners.map((partner, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                whileHover={{ scale: 1.05 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center gap-2"
                            >
                                <div className="w-16 h-16 md:w-24 md:h-24 bg-white shadow-sm border border-slate-100 p-2 shrink-0 flex items-center justify-center rounded-full overflow-hidden">
                                    <img 
                                        src={partner.logo} 
                                        alt={partner.name} 
                                        className="max-w-full max-h-full object-contain"
                                        title={partner.name}
                                    />
                                </div>
                                <p className="text-[10px] md:text-xs font-bold text-slate-500 tracking-tight uppercase">
                                    {partner.name}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InitiativeSection;
