import { motion } from "framer-motion";
import govandiLogo from "@/assets/govandi-logo.jpeg";
import pehchanLogo from "@/assets/Pehchan-logo.png";
import pankhLogo from "@/assets/Pank-logo.png";
import mahimBayLogo from "@/assets/mahim-bay-beach-logo.jpeg";
import sgcLogo from "@/assets/SGC-logo-white.png";
import mumbaiPloggersLogo from "@/assets/mumbai-ploggers-logo-white.png";

const partners = [
    {
        name: "Govandi Yuva Manch",
        logo: govandiLogo
    },
    {
        name: "Mumbai Ploggers",
        logo: mumbaiPloggersLogo
    },
    {
        name: "Pehchan Foundation",
        logo: pehchanLogo
    },
    {
        name: "Pankh Foundation",
        logo: pankhLogo
    },
    {
        name: "Mahim Bay Beach",
        logo: mahimBayLogo
    },
    {
        name: "Salvation Green Cell (SGC)",
        logo: sgcLogo
    }
];

const CommunityPartner = () => {
    return (
        <section className="py-20 bg-white community-partner-section">
            <div className="container px-4 mx-auto text-center">
                
                {/* Section Title */}
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 font-display">
                    Community Partners
                </h2>

                <div className="flex flex-wrap justify-center gap-12 md:gap-20">
                    {partners.map((partner, index) => (
                        <motion.div 
                            key={partner.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col items-center gap-6"
                        >
                            {/* Logo Container */}
                            <div className={`${partner.name === "Mahim Bay Beach" ? "w-36 h-36 md:w-52 md:h-52" : "w-32 h-32 md:w-44 md:h-44"} bg-white rounded-full p-4 shadow-sm border border-slate-100 flex items-center justify-center overflow-hidden hover:shadow-md transition-shadow duration-300`}>
                                <img 
                                    src={partner.logo} 
                                    alt={partner.name} 
                                    className={`w-full h-full object-contain ${partner.name === "Mahim Bay Beach" ? "scale-110" : ""}`}
                                />
                            </div>

                            {/* Name */}
                            <div className="space-y-2">
                                <h3 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                                    {partner.name}
                                </h3>
                                <div className="flex h-1.5 w-32 mx-auto rounded-full overflow-hidden shadow-sm mt-3">
                                    <div className="flex-1 bg-[#F97316]" />
                                    <div className="flex-1 bg-white" />
                                    <div className="flex-1 bg-[#10B981]" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CommunityPartner;
