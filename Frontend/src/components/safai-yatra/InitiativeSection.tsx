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
        { name: "Jannah: Home At Last", logo: jannahLogo },
    ];

    return (
        <section className="py-16 bg-slate-50 border-y border-slate-100 initiative-section">
            <div className="container px-4 mx-auto text-center">
                
                {/* Heading */}
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 font-display">
                    An Initiative by Gully Classes Foundation
                </h2>

                {/* Main Logo */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 inline-block"
                >
                    <div className="w-32 h-32 md:w-44 md:h-44 bg-white rounded-full p-2 shadow-md border border-slate-100 flex items-center justify-center overflow-hidden">
                        <img 
                            src={gcfLogo} 
                            alt="Gully Classes Foundation" 
                            className="w-full h-full object-contain"
                        />
                    </div>
                </motion.div>

                {/* Subheading */}
                <div className="mb-8">
                    <h3 className="text-xl md:text-2xl font-semibold text-slate-700 font-display italic">
                        In Partnership With
                    </h3>
                    <div className="flex h-1.5 w-32 mx-auto mt-4 rounded-full overflow-hidden shadow-sm">
                        <div className="flex-1 bg-[#F97316]" />
                        <div className="flex-1 bg-white" />
                        <div className="flex-1 bg-[#10B981]" />
                    </div>
                </div>

                {/* Partner Logos */}
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mt-10">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.05 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center gap-3"
                        >
                            <div className="w-32 h-32 md:w-44 md:h-44 bg-white shadow-sm border border-slate-100 p-4 shrink-0 flex items-center justify-center rounded-full overflow-hidden">
                                <img 
                                    src={partner.logo} 
                                    alt={partner.name} 
                                    className="max-w-full max-h-full object-contain"
                                    title={partner.name}
                                />
                            </div>
                            <p className="text-sm font-bold text-slate-600 tracking-tight">
                                {partner.name}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InitiativeSection;
