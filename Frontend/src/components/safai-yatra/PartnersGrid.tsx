import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import oceanOweLogo from "@/assets/ocean-owe-logo.jpg";

interface NgoPartner {
    id: number;
    name: string;
    logo?: string;
}

const ngoPartners: NgoPartner[] = [
    { id: 1, name: "Ocean Owe Foundation", logo: oceanOweLogo },
    { id: 2, name: "For Future India" },
    { id: 3, name: "Sparkling wings" },
    { id: 4, name: "Junon Foundation" },
    { id: 5, name: "Gurukul and ISM School" },
    { id: 6, name: "Wagoba Foundation" },
    { id: 7, name: "Juhu Citizens" },
    { id: 8, name: "Seeds of Banyan" },
    { id: 9, name: "Powai Forum" },
    { id: 10, name: "Ghatkopar Friends" },
    { id: 11, name: "Thane Watch" },
    { id: 12, name: "Mumbra Youth" },
    { id: 13, name: "Vashi Guardians" },
    { id: 14, name: "Mankhurd Rising" },
    { id: 15, name: "Govandi Stars" },
    { id: 16, name: "Railway Vols" },
    { id: 17, name: "Wadala Citizens" },
    { id: 18, name: "Colaba Trust" },
    { id: 19, name: "Girgaon Clean" },
    { id: 20, name: "Dadar Parsi" },
    { id: 21, name: "Dharavi Hope" },
    { id: 22, name: "Sion Youth" },
];

const Row1Partners = ngoPartners.slice(0, Math.ceil(ngoPartners.length / 2));
const Row2Partners = ngoPartners.slice(Math.ceil(ngoPartners.length / 2));

const ScrollRow = ({ partners, direction }: { partners: NgoPartner[], direction: 'left-to-right' | 'right-to-left' }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    // We duplicate the items 3 times so there's enough runway for both directions
    const displayPartners = [...partners, ...partners, ...partners];

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        let animationId: number;
        let lastTimestamp: number;
        let speed = 0.035; // px per ms - Slow and smooth

        // Calculate the width of one single set of partners
        // We know we duplicated it 3 times, so total width is roughly el.scrollWidth, 
        // 1 set is el.scrollWidth / 3.

        // Initial setup for row 1 (left to right) meaning we need room to scroll left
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
                    // Elements move right-to-left -> Viewport moves right
                    el.scrollLeft += speed * delta;
                    if (el.scrollLeft >= singleSetWidth * 2) {
                        el.scrollLeft -= singleSetWidth;
                    }
                } else {
                    // 'left-to-right': Elements move left-to-right -> Viewport moves left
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
    }, [direction, isHovered, partners]);

    return (
        <div
            ref={scrollRef}
            className="flex overflow-x-auto overflow-y-hidden"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} // Hide scrollbar for Firefox/IE
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
        >
            <div className="flex w-max gap-4 px-2 lg:px-4 py-4">
                {displayPartners.map((partner, idx) => (
                    <div
                        key={`${partner.id}-${idx}`}
                        className="w-[200px] flex-shrink-0"
                    >
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-between text-center aspect-square hover:shadow-md transition-shadow">
                            <div className="flex-1 w-full flex items-center justify-center p-2">
                                {partner.logo ? (
                                    <img
                                        src={partner.logo}
                                        alt={partner.name}
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-slate-50 flex items-center justify-center rounded-xl border border-slate-100 mb-2">
                                        <span className="font-bold text-slate-300 text-2xl uppercase select-none">Logo</span>
                                    </div>
                                )}
                            </div>
                            <span className="font-bold text-slate-800 text-[13px] leading-tight flex items-center justify-center pt-2 h-[40px] select-none">
                                {partner.name}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const PartnersGrid = () => {
    return (
        <section className="py-20 bg-slate-50 border-y border-slate-200" id="partners">
            <div className="max-w-[1500px] mx-auto">
                <div className="text-center mb-12 px-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        Our NGO Partners
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        A massive movement requires massive support. Meet the organizations powering the Safai Yatra.
                    </p>
                </div>

                {/* Carousels Wrapper */}
                <div className="w-full relative flex flex-col gap-6">

                    {/* Shadow Overlays to create smooth fade effect on edges */}
                    <div className="absolute inset-y-0 left-0 w-8 md:w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-8 md:w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

                    {/* Row 1 - Left */}
                    <ScrollRow partners={Row1Partners} direction="left-to-right" />

                    {/* Row 2 - Right to Left */}
                    <ScrollRow partners={Row2Partners} direction="right-to-left" />

                </div>

                <div className="mt-16 text-center px-4">
                    <a
                        href="#get-involved"
                        className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-slate-700 transition-all bg-white border-2 border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-1 shadow-sm hover:shadow-md"
                    >
                        Partner With Us
                    </a>
                </div>
            </div>
        </section>
    );
};

export default PartnersGrid;
