import { motion } from "framer-motion";

// Using real assets from assets_list.txt
import img1 from "@/assets/beach-cleanup-new.jpg";
import img2 from "@/assets/gallery-6.jpg";
import img3 from "@/assets/community-visit-walk.jpg";
import img4 from "@/assets/river-cleanup-logo.png"; // Placeholder for more cleanup, or find another appropriate
import img5 from "@/assets/beach-cleanup.jpg";

const galleryImages = [
    { src: img1, alt: "Beach Cleanup Drive", colSpan: "md:col-span-2 md:row-span-2" },
    { src: img5, alt: "Volunteers gathering waste", colSpan: "md:col-span-1 md:row-span-1" },
    { src: img2, alt: "Before and After transformation", colSpan: "md:col-span-1 md:row-span-1" },
    { src: img3, alt: "Community walk for awareness", colSpan: "md:col-span-2 md:row-span-1" },
];

const JourneyGallery = () => {
    return (
        <section className="py-24 bg-white" id="gallery">
            <div className="container px-4 mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                            Glimpses of the <span className="text-orange-500">Journey</span>
                        </h2>
                        <p className="text-lg text-slate-600">
                            Witness the raw impact of thousands of hands coming together to restore what was lost.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
                    {galleryImages.map((img, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className={`${img.colSpan} relative rounded-3xl overflow-hidden group bg-slate-100`}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <p className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {img.alt}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default JourneyGallery;
