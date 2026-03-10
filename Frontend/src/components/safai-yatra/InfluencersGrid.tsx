import { motion } from "framer-motion";
import { AtSign, MapPin, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import salehaImg from "@/assets/saleh-fatma-influncer.JPG";

// Placeholder data for 20+ influencers
const influencersData = Array.from({ length: 22 }, (_, i) => {
    if (i === 0) {
        return {
            id: 1,
            name: "Syed Saleha Fatma",
            handle: "salehasyeddd",
            location: "Malad, Mumbai",
            image: salehaImg
        };
    }
    return {
        id: i + 1,
        name: `Influencer Name ${i + 1}`,
        handle: `@influencer${i + 1}`,
        location: ["Juhu Beach, Mumbai", "Marina Beach, Chennai", "Baga Beach, Goa", "Rushikonda, Vizag"][Math.floor(Math.random() * 4)],
    };
});

const Row1Influencers = influencersData.slice(0, Math.ceil(influencersData.length / 2));
const Row2Influencers = influencersData.slice(Math.ceil(influencersData.length / 2));

const ScrollRow = ({ influencers, direction }: { influencers: typeof influencersData, direction: 'left-to-right' | 'right-to-left' }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    // Duplicate for infinite scroll
    const displayInfluencers = [...influencers, ...influencers, ...influencers];

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        let animationId: number;
        let lastTimestamp: number;
        let speed = 0.04; // px per ms

        if (direction === 'left-to-right') {
            const singleSetWidth = el.scrollWidth / 3;
            el.scrollLeft = singleSetWidth * 2 - el.clientWidth;
        }

        const step = (timestamp: number) => {
            if (!lastTimestamp) lastTimestamp = timestamp;
            const delta = timestamp - lastTimestamp;
            lastTimestamp = timestamp;

            if (!isHovered && el) {
                const singleSetWidth = el.scrollWidth / 3;

                if (direction === 'right-to-left') {
                    el.scrollLeft += speed * delta;
                    if (el.scrollLeft >= singleSetWidth * 2) {
                        el.scrollLeft -= singleSetWidth;
                    }
                } else {
                    el.scrollLeft -= speed * delta;
                    if (el.scrollLeft <= singleSetWidth) {
                        el.scrollLeft += singleSetWidth;
                    }
                }
            }
            animationId = requestAnimationFrame(step);
        };

        animationId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(animationId);
    }, [direction, isHovered]);

    return (
        <div
            ref={scrollRef}
            className="flex overflow-x-auto overflow-y-hidden"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
        >
            <div className="flex w-max gap-6 px-4 py-4">
                {displayInfluencers.map((infl, idx) => (
                    <div
                        key={`${infl.id}-${idx}`}
                        className="w-[280px] sm:w-[300px] flex-shrink-0"
                    >
                        {/* EXPERIMENTAL: Use EXACT existing card layout */}
                        <div className="h-full group bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all text-center flex flex-col items-center">
                            <div className="w-24 h-24 mb-4 rounded-full flex items-center justify-center bg-white border-4 border-white shadow-sm ring-2 ring-orange-100 group-hover:ring-orange-500 transition-all text-slate-300 overflow-hidden">
                                {infl.image ? (
                                    <img src={infl.image} alt={infl.name} className="w-full h-full object-cover" />
                                ) : (
                                    <User className="w-12 h-12" />
                                )}
                            </div>
                            <h3 className="font-bold text-lg text-slate-900 group-hover:text-orange-600 transition-colors">
                                {infl.name}
                            </h3>
                            <a
                                href={`https://instagram.com/${infl.handle.replace('@', '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-800 mb-4 cursor-pointer"
                            >
                                <AtSign className="w-3.5 h-3.5 mr-1" />
                                {infl.handle.replace('@', '')}
                            </a>
                            <div className="flex items-center text-xs text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200 mt-auto">
                                <MapPin className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                                {infl.location}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const InfluencersGrid = () => {
    return (
        <section className="py-24 bg-white" id="influencers">
            <div className="max-w-[1500px] mx-auto">
                <div className="text-center mb-16 px-4">
                    <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold tracking-wider text-emerald-600 uppercase bg-emerald-50 border border-emerald-200 rounded-full">
                        Voices of the Movement
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        Influencer Partners
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Top social media voices are stepping out from behind the screen and onto the sand to lead by example.
                    </p>
                </div>

                <div className="w-full relative flex flex-col gap-6">
                    <div className="absolute inset-y-0 left-0 w-8 md:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-8 md:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                    <ScrollRow influencers={Row1Influencers} direction="left-to-right" />
                    <ScrollRow influencers={Row2Influencers} direction="right-to-left" />
                </div>

                <div className="mt-16 text-center px-4">
                    <a
                        href="#collaborate"
                        className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white transition-all bg-emerald-600 rounded-full hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/25"
                    >
                        Collaborate as an Influencer
                    </a>
                </div>
            </div>
        </section>
    );
};

export default InfluencersGrid;
