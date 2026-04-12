import { motion } from "framer-motion";
import { Play, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import videoSrc from "@/assets/1st velkanni beach video.mp4";

const LatestAction = () => {
    return (
        <section className="py-12 lg:py-24 bg-slate-900 overflow-hidden" id="latest-action">
            <div className="container px-4 mx-auto">
                <div className="flex flex-col gap-12 items-center">
                    {/* Header Side */}
                    <div className="w-full text-center mb-4">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-black tracking-[0.3em] uppercase mb-8 border border-emerald-500/20 backdrop-blur-md">
                                <CheckCircle2 className="w-4 h-4" /> 1st Cleanup Successfully Done
                            </span>
                            <h2 className="text-5xl md:text-8xl font-black text-white mb-8 font-display tracking-tighter leading-none">
                                Velkanni Beach <br />
                                <span className="text-orange-500">Restoration Hub</span>
                            </h2>
                            <p className="text-xl text-white/60 mb-10 leading-relaxed max-w-3xl mx-auto font-medium">
                                Our mission has officially kicked off with an incredible impact! The first cleanup at Velkanni Beach brought together hundreds of hands to restore our coastline.
                            </p>
                        </motion.div>
                    </div>

                    {/* Video Side - Larger Size */}
                    <div className="w-full max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative aspect-video lg:aspect-[21/9] rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(249,115,22,0.15)] group bg-slate-800 border-[1px] border-white/10"
                        >
                            <video 
                                src={videoSrc} 
                                className="w-full h-full object-cover"
                                autoPlay 
                                loop 
                                playsInline
                                controls
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
                            
                            {/* Centered Play Label */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div 
                                    className="px-8 py-4 bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl flex items-center gap-3"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                                        <Play className="w-5 h-5 text-orange-500 fill-orange-500 ml-1" />
                                    </div>
                                    <div className="flex flex-col items-start pr-4">
                                        <span className="text-white font-black uppercase tracking-widest text-xs">Mission Started</span>
                                        <span className="text-white/60 text-[10px] font-bold">Watch Cleanup Highlights</span>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Bottom Info Bar */}
                            <div className="absolute bottom-8 left-8 right-8 p-8 bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="flex items-center gap-6">
                                    <div className="flex flex-col">
                                        <span className="text-orange-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Current Milestone</span>
                                        <span className="text-white text-2xl font-black tracking-tighter">Day 01 Complete</span>
                                    </div>
                                    <div className="h-10 w-px bg-white/10" />
                                    <div className="flex flex-col">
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
                                    <div className="px-6 py-3 bg-white/5 rounded-2xl text-xs font-bold text-white border border-white/10">
                                        4K QUALITY
                                    </div>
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
