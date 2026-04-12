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
        <section className="py-10 lg:py-16 bg-slate-900 overflow-hidden" id="latest-action">
            <div className="container px-4 mx-auto">
                <div className="flex flex-col gap-8 items-center">
                    {/* Header Side */}
                    <div className="w-full text-center mb-0">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-black tracking-[0.3em] uppercase mb-6 border border-emerald-500/20 backdrop-blur-md">
                                <CheckCircle2 className="w-3.5 h-3.5" /> 1st Cleanup Successfully Done
                            </span>
                            <h2 className="text-4xl md:text-6xl font-black text-white mb-4 font-display tracking-tighter leading-none">
                                Velkanni Beach <br />
                                <span className="text-orange-500">Restoration Hub</span>
                            </h2>
                            <p className="text-lg text-white/60 mb-2 leading-relaxed max-w-2xl mx-auto font-medium">
                                Our mission has officially kicked off! The first cleanup at Velkanni Beach brought together hands to restore our coastline.
                            </p>
                            <p className="text-orange-400 font-black uppercase tracking-[0.4em] text-[11px] mb-8">
                                Small steps to a cleaner tomorrow
                            </p>
                        </motion.div>
                    </div>

                    {/* Video Side - Decreased Size */}
                    <div className="w-full max-w-3xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative aspect-video rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(249,115,22,0.1)] group bg-black border border-white/5"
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
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
                            
                            {/* Play/Pause Toggle Button */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.button
                                    onClick={togglePlay}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-20 h-20 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                >
                                    {isPlaying ? (
                                        <Pause className="w-8 h-8 fill-white" />
                                    ) : (
                                        <Play className="w-8 h-8 fill-white ml-1" />
                                    )}
                                </motion.button>
                            </div>
                            
                            {/* Bottom Info Bar */}
                            <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/40 backdrop-blur-3xl border border-white/10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="flex items-center gap-6">
                                    <div className="flex flex-col">
                                        <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Current Milestone</span>
                                        <span className="text-white text-2xl font-black tracking-tighter">Day 01 Complete</span>
                                    </div>
                                    <div className="h-10 w-px bg-white/10" />
                                    <div className="flex flex-col text-left">
                                        <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Impact Location</span>
                                        <span className="text-white font-bold flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-emerald-400" /> Velkanni Beach
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="px-6 py-3 bg-white/5 rounded-2xl text-xs font-bold text-white border border-white/10 flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 text-orange-500" /> 100+ Volunteers
                                    </div>
                                    <button 
                                        onClick={togglePlay}
                                        className="px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-2xl text-xs font-black text-white transition-colors uppercase tracking-widest shadow-lg shadow-orange-500/20"
                                    >
                                        {isPlaying ? "Pause Video" : "Play Video"}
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
