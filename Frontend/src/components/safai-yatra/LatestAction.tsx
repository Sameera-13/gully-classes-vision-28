import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, MapPin, CheckCircle2 } from "lucide-react";
import videoSrc from "@/assets/1st velkanni beach video.mp4";

const LatestAction = () => {
    const [isPlaying, setIsPlaying] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <section className="py-10 lg:py-16 relative overflow-hidden" id="latest-action">
            {/* Tricolor Background */}
            <div className="absolute inset-0 flex flex-col pointer-events-none">
                <div className="flex-1 bg-orange-50/50" />
                <div className="flex-1 bg-white" />
                <div className="flex-1 bg-emerald-50/50" />
            </div>
            
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-orange-100/20 via-transparent to-emerald-100/20 pointer-events-none" />

            <div className="container px-4 mx-auto relative z-10">
                <div className="flex flex-col gap-6 items-center">
                    {/* Header Side */}
                    <div className="w-full text-center mb-0">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-orange-500 text-white text-[11px] font-black tracking-[0.2em] uppercase mb-5 shadow-lg shadow-orange-500/30">
                                <CheckCircle2 className="w-4 h-4 fill-white text-orange-500" /> 1st Cleanup Done
                            </span>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-3 font-display tracking-tighter leading-none">
                                Velkanni Beach <br />
                                <span className="text-orange-600 text-2xl md:text-4xl">Restoration Highlights</span>
                            </h2>
                            <p className="text-base text-slate-600 mb-1 leading-relaxed max-w-xl mx-auto font-medium">
                                Our mission has officially kicked off! The first cleanup at Velkanni Beach brought together hands to restore our coastline.
                            </p>
                            <div className="flex justify-center mt-4 mb-8">
                                <p className="inline-block px-4 py-1 bg-emerald-600 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-full shadow-lg shadow-emerald-500/20">
                                    Small steps to a cleaner tomorrow
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Video Side - Adjusted for Light Background */}
                    <div className="w-full max-w-2xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative aspect-video rounded-xl overflow-hidden shadow-2xl shadow-slate-200 group bg-black border-4 border-white"
                        >
                            <video 
                                ref={videoRef}
                                src={videoSrc} 
                                className="w-full h-full object-contain bg-black"
                                autoPlay 
                                loop 
                                playsInline
                                onClick={togglePlay}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                            
                            {/* Play/Pause Toggle Button */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.button
                                    onClick={togglePlay}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-16 h-16 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                >
                                    {isPlaying ? (
                                        <Pause className="w-6 h-6 fill-white" />
                                    ) : (
                                        <Play className="w-6 h-6 fill-white ml-1" />
                                    )}
                                </motion.button>
                            </div>

                            {/* Bottom Info Bar - Minimal Dark Version */}
                            <div className="absolute bottom-3 left-3 right-3 p-3 bg-black/70 backdrop-blur-xl border border-white/10 rounded-lg flex flex-col md:flex-row items-center justify-between gap-3">
                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col">
                                        <span className="text-orange-400 text-[7px] font-black uppercase tracking-[0.2em] mb-0.5">Milestone</span>
                                        <span className="text-white text-base font-black tracking-tighter">Day 01 Complete</span>
                                    </div>
                                    <div className="h-6 w-px bg-white/20" />
                                    <div className="flex flex-col text-left">
                                        <span className="text-white/40 text-[7px] font-black uppercase tracking-[0.2em] mb-0.5">Location</span>
                                        <span className="text-white text-xs font-bold flex items-center gap-1.5">
                                            <MapPin className="w-3 h-3 text-emerald-400" /> Velkanni Beach
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <div className="px-2.5 py-1 bg-white/5 rounded-md text-[9px] font-bold text-white border border-white/5 flex items-center gap-1.5">
                                        <CheckCircle2 className="w-2.5 h-2.5 text-orange-500" /> 100+ Volunteers
                                    </div>
                                    <button 
                                        onClick={togglePlay}
                                        className="px-3 py-1 bg-orange-500 hover:bg-orange-600 rounded-md text-[9px] font-black text-white transition-colors uppercase tracking-widest shadow-lg"
                                    >
                                        {isPlaying ? "Pause" : "Play"}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LatestAction;
