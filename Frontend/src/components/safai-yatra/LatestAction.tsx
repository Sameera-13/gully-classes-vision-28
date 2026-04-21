import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, MapPin, CheckCircle2 } from "lucide-react";
import day10Video from "@/assets/day10 safai yatra.mp4";
import day9Video from "@/assets/day9 safaiyatra.mp4";

const highlightsData = [
    {
        id: "day10",
        day: 10,
        location: "Ghatkopar",
        video: day10Video,
        title: "Ghatkopar Cleanup",
        description: "A massive community effort brought together volunteers to transform the local environment at Ghatkopar.",
        volunteers: "150+",
        accentColor: "text-orange-600"
    },
    {
        id: "day9",
        day: 9,
        location: "Powai Lake",
        video: day9Video,
        title: "Powai Lake Cleanup",
        description: "Restoring the beauty of Powai Lake through dedicated volunteer action and waste management.",
        volunteers: "120+",
        accentColor: "text-blue-600"
    }
];

const ActionCard = ({ highlight }: { highlight: typeof highlightsData[0] }) => {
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
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 bg-white border-4 border-white h-full group"
        >
            <div className="relative aspect-[4/5] md:aspect-video bg-black overflow-hidden cursor-pointer" onClick={togglePlay}>
                <video 
                    ref={videoRef}
                    src={highlight.video} 
                    className="w-full h-full object-cover md:object-contain"
                    autoPlay 
                    loop 
                    playsInline
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                
                {/* Play/Pause Button */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-1" />}
                    </div>
                </div>

                {/* Day Badge Overlay */}
                <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1.5 bg-orange-500 text-white text-[10px] font-black rounded-lg shadow-lg uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 fill-white text-orange-500" /> Day {highlight.day}
                    </span>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1 bg-slate-900 text-white">
                <div className="mb-4">
                    <h3 className="text-xl md:text-2xl font-black mb-2 tracking-tight">
                        {highlight.title}
                    </h3>
                    <p className="text-slate-400 text-sm font-medium line-clamp-2">
                        {highlight.description}
                    </p>
                </div>

                <div className="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                    <div className="flex flex-col">
                        <span className="text-white/40 text-[9px] uppercase font-black tracking-widest mb-0.5">Location</span>
                        <span className="text-white text-xs font-bold flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-emerald-400" /> {highlight.location}
                        </span>
                    </div>
                    <div className="px-4 py-2 bg-white/10 rounded-xl text-[10px] font-bold text-white border border-white/10 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-orange-500" /> {highlight.volunteers} Volunteers
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const LatestAction = () => {
    return (
        <section className="py-10 lg:py-20 relative overflow-hidden" id="latest-action">
            {/* Background elements */}
            <div className="absolute inset-0 flex flex-col pointer-events-none">
                <div className="flex-1 bg-orange-50/30" />
                <div className="flex-1 bg-white" />
                <div className="flex-1 bg-emerald-50/30" />
            </div>

            <div className="container px-4 mx-auto relative z-10">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-slate-900 text-white text-[11px] font-black tracking-[0.2em] uppercase mb-5">
                            Mission Highlights
                        </span>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 font-display tracking-tighter leading-none">
                            Relive the <span className="text-orange-600">Action</span>
                        </h2>
                        <p className="text-slate-600 max-w-2xl mx-auto font-medium">
                            From the shores to the streets, watch how our volunteers are changing the map of Mumbai, one location at a time.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {highlightsData.map((highlight) => (
                        <ActionCard key={highlight.id} highlight={highlight} />
                    ))}
                </div>

                <div className="mt-12 flex justify-center">
                    <p className="inline-block px-5 py-2 bg-emerald-600 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-full shadow-lg shadow-emerald-500/20">
                        22 Days • 22 Locations • 1 Mission
                    </p>
                </div>
            </div>
        </section>
    );
};

export default LatestAction;
