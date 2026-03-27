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

            </div>
        </section>
    );
};

export default InitiativeSection;
