import { motion } from "framer-motion";
import gcfLogo from "@/assets/g-c-f.jpg";
import oceanOweLogo from "@/assets/ocean-owe-logo.jpg";
import forFutureIndiaLogo from "@/assets/for-future-india.png";
import sparklingWingsLogo from "@/assets/sparkling-wings.png";
import junoonFoundationLogo from "@/assets/junoon-foundation.jpg";

const InitiativeSection = () => {
    const partners = [
        { name: "Ocean Owe Foundation", logo: oceanOweLogo },
        { name: "For Future India", logo: forFutureIndiaLogo },
        { name: "Sparkling Wings", logo: sparklingWingsLogo },
        { name: "Junoon Foundation", logo: junoonFoundationLogo },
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
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full p-2 shadow-md border border-slate-100 flex items-center justify-center overflow-hidden">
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
                    <div className="w-16 h-1 bg-emerald-500 mx-auto mt-2 rounded-full opacity-60"></div>
                </div>

                {/* Partner Logos */}
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mt-10">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 0.8, scale: 1 }}
                            whileHover={{ opacity: 1, scale: 1.05 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="w-28 h-28 md:w-36 md:h-36 bg-white/50 backdrop-blur-sm p-4 flex items-center justify-center"
                        >
                            <img 
                                src={partner.logo} 
                                alt={partner.name} 
                                className="max-w-full max-h-full object-contain grayscale-[30%] hover:grayscale-0 transition-all duration-300"
                                title={partner.name}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InitiativeSection;
