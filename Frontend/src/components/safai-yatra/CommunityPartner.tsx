import { motion } from "framer-motion";
import govandiLogo from "@/assets/govandi-logo.jpeg";

const CommunityPartner = () => {
    return (
        <section className="py-20 bg-white community-partner-section">
            <div className="container px-4 mx-auto text-center">
                
                {/* Section Title */}
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 font-display">
                    Community Partner
                </h2>

                {/* Partner Content */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center gap-6"
                >
                    {/* Logo Container */}
                    <div className="w-32 h-32 md:w-40 md:h-40 bg-slate-50 rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center justify-center overflow-hidden hover:shadow-md transition-shadow duration-300">
                        <img 
                            src={govandiLogo} 
                            alt="Govandi Yuva Manch" 
                            className="w-full h-full object-contain"
                        />
                    </div>

                    {/* Name */}
                    <div className="space-y-2">
                        <h3 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                            Govandi Yuva Manch
                        </h3>
                        <div className="flex h-1.5 w-32 mx-auto rounded-full overflow-hidden shadow-sm mt-3">
                            <div className="flex-1 bg-[#F97316]" />
                            <div className="flex-1 bg-white" />
                            <div className="flex-1 bg-[#10B981]" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CommunityPartner;
