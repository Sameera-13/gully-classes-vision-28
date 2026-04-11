import { motion } from "framer-motion";
import bannerImg from "@/assets/safai-yatra.png";

const CampaignBanner = () => {
    return (
        <section className="py-12 bg-white">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100"
                >
                    <img 
                        src={bannerImg} 
                        alt="Safai Yatra Campaign Banner" 
                        className="w-full h-auto object-contain"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default CampaignBanner;
