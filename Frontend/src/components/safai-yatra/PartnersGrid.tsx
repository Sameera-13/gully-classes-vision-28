import { useEffect, useRef, useState } from "react";
import parchamLogo from "@/assets/parcham-logo.jpg";
import oceanOweLogo from "@/assets/ocean-owe-logo.jpg";
import forFutureIndiaLogo from "@/assets/for-future-india.png";
import sparklingWingsLogo from "@/assets/sparkling-wings.png";
import junoonFoundationLogo from "@/assets/junoon-foundation.png";
import aashrayLogo from "@/assets/aashray-logo.png";
import seedsOfBanyanLogo from "@/assets/seeds-of-banyan.png";
import gcfLogo from "@/assets/g-c-f.jpg";
import environmentLifeLogo from "@/assets/environment-life-logo.png";
import changeIsUsLogo from "@/assets/change-is-us-logo.jpg";
import chakachakDadarLogo from "@/assets/chakachak-dadar-logo.png";
import shumeiLogo from "@/assets/Shumie-India.jpg";
import gullyClinicLogo from "@/assets/gully-clinic-logo.jpeg";

import aadarshLogo from "@/assets/Aadarsh-logo.png";
import bhumiLogo from "@/assets/bhumi-logo.png";
import thinkLogo from "@/assets/think-logo.jpeg";
import jannahLogo from "@/assets/jannah-logo.png";
import connectForLogo from "@/assets/connect-for-logo.png";
import iVolunteerLogo from "@/assets/i-volunteer-logo.png";
import prashantTuitionLogo from "@/assets/prashant tution classes.jpeg";
import swanLogo from "@/assets/swan logo.jpeg";
import fscLogo from "@/assets/FSC Logo.jpeg";
import robinHoodLogo from "@/assets/robin hood army.png";
import redFoundationLogo from "@/assets/red-foundation.png";
import waghobaLogo from "@/assets/Waghoba_logo.jpeg";
import vasundraLogo from "@/assets/Vasundra_logo.png";
import nssLogo from "@/assets/NSS_logo.png";
import maaFoundationLogo from "@/assets/maa-foundation-logo-white.png";
import twinLogo from "@/assets/twin-logo-white.png";
import KaarwanLogo from "./KaarwanLogo";

interface Partner {
    id: number;
    name: string;
    logo?: string;
    customComponent?: React.ReactNode;
}

const ngoPartners: Partner[] = [
    { id: 1, name: "Ocean Owe Foundation", logo: oceanOweLogo },
    { id: 2, name: "For Future India", logo: forFutureIndiaLogo },
    { id: 3, name: "Sparkling wings", logo: sparklingWingsLogo },
    { id: 4, name: "Junoon Foundation", logo: junoonFoundationLogo },
    { id: 6, name: "Aashray Foundation", logo: aashrayLogo },
    { id: 8, name: "Seeds of Banyan", logo: seedsOfBanyanLogo },
    { id: 24, name: "Environment Life", logo: environmentLifeLogo },
    { id: 26, name: "Parcham Foundation", logo: parchamLogo },
    { id: 28, name: "ChakaChak Dadar", logo: chakachakDadarLogo },
    { id: 29, name: "Shumie India", logo: shumeiLogo },
    { id: 30, name: "Gully Clinic", logo: gullyClinicLogo },
    { id: 31, name: "Kaarwan Foundation" },
    { id: 34, name: "Aadarsh Foundation", logo: aadarshLogo },
    { id: 35, name: "Think New", logo: thinkLogo },
    { id: 36, name: "Jannah: Home At Last", logo: jannahLogo },
    { id: 37, name: "Bhumi Foundation", logo: bhumiLogo },
    { id: 38, name: "Connect For", logo: connectForLogo },
    { id: 39, name: "iVolunteer", logo: iVolunteerLogo },
    { id: 40, name: "Red Boys Foundation", logo: redFoundationLogo },
    { id: 41, name: "Family Service Centre (FSC)", logo: fscLogo },
    { id: 42, name: "Prashant Tuition Classes", logo: prashantTuitionLogo },
    { id: 43, name: "SWAN", logo: swanLogo },
    { id: 45, name: "Robin Hood Army", logo: robinHoodLogo },
    { id: 46, name: "Waghoba Foundation", logo: waghobaLogo },
    { id: 47, name: "Vasundra", logo: vasundraLogo },
    { id: 48, name: "National Service Scheme (NSS)", logo: nssLogo },
    { id: 49, name: "Maa Foundation", logo: maaFoundationLogo },
    { id: 50, name: "Twin", logo: twinLogo },
    { id: 51, name: "Change is us", logo: changeIsUsLogo },
];

const ScrollRow = ({ partners, direction }: { partners: Partner[], direction: 'left-to-right' | 'right-to-left' }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const isHoveredRef = useRef(false);

    // Duplicate 3 times for infinite scroll illusion
    const displayPartners = [...partners, ...partners, ...partners];

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        let animationId: number;
        let lastTimestamp: number;
        const speed = 0.04; // px per ms

        // Setup
        if (direction === 'left-to-right') {
            const singleSetWidth = el.scrollWidth / 3;
            el.scrollLeft = singleSetWidth * 2 - el.clientWidth;
        }

        const step = (timestamp: number) => {
            if (!lastTimestamp) lastTimestamp = timestamp;
            const delta = timestamp - lastTimestamp;
            lastTimestamp = timestamp;

            if (!isHoveredRef.current && el) {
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
    }, [direction, partners]);

    return (
        <div
            ref={scrollRef}
            className="flex overflow-x-auto overflow-y-hidden"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => isHoveredRef.current = true}
            onMouseLeave={() => isHoveredRef.current = false}
            onTouchStart={() => isHoveredRef.current = true}
            onTouchEnd={() => isHoveredRef.current = false}
        >
            <div className="flex w-max gap-4 px-2 lg:px-4 py-4">
                {displayPartners.map((partner, idx) => (
                    <div
                        key={`${partner.id}-${idx}`}
                        className="w-[180px] sm:w-[200px] flex-shrink-0"
                    >
                        <div className="bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center justify-between text-center aspect-square hover:shadow-md hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                            <div className="flex-1 w-full flex items-center justify-center p-5 h-[84px]">
                                {partner.name === "Kaarwan Foundation" ? (
                                    <div className="w-full h-full flex items-center justify-center animate-in fade-in duration-500">
                                        <KaarwanLogo className="w-full h-full" />
                                    </div>
                                ) : partner.logo ? (
                                    <img
                                        src={partner.logo}
                                        alt={partner.name}
                                        className={`w-full h-full object-contain ${partner.name === "Maa Foundation" ? "scale-[1.35]" : ""}`}
                                    />
                                ) : (
                                    <div className="w-full h-[80px] bg-slate-50 flex items-center justify-center rounded-xl border border-slate-100 mb-2">
                                        <span className="font-bold text-slate-300 text-xl uppercase select-none">Logo</span>
                                    </div>
                                )}
                            </div>
                            <span className="font-bold text-slate-800 text-[12px] leading-tight flex items-center justify-center pt-1 px-3 h-[45px] select-none">
                                {partner.name}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const PartnerSection = ({ title, partners }: { title: string; partners: Partner[] }) => {
    const row1 = partners.slice(0, Math.ceil(partners.length / 2));
    const row2 = partners.slice(Math.ceil(partners.length / 2));

    return (
        <div className="mb-20 last:mb-0">
            <div className="text-center mb-10 px-4">
                <h3 className="text-2xl md:text-4xl font-bold text-slate-900 font-display">
                    {title}
                </h3>
            </div>

            <div className="w-full relative flex flex-col gap-4">
                <div className="absolute inset-y-0 left-0 w-8 md:w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-8 md:w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

                <ScrollRow partners={row1} direction="left-to-right" />
                <ScrollRow partners={row2} direction="right-to-left" />
            </div>
        </div>
    );
};

const StaticPartnerSection = ({ title, partners }: { title: string; partners: Partner[] }) => {
    return (
        <div className="mb-20 last:mb-0">
            <div className="text-center mb-10 px-4">
                <h3 className="text-2xl md:text-4xl font-bold text-slate-900 font-display">
                    {title}
                </h3>
            </div>

            <div className="flex flex-row flex-wrap justify-center items-center gap-6 md:gap-8 px-4">
                {partners.map((partner) => (
                    <div
                        key={partner.id}
                        className="w-[220px] sm:w-[240px] flex-shrink-0"
                    >
                        <div className="bg-white p-4 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center justify-between text-center aspect-square hover:shadow-md hover:scale-[1.02] transition-all duration-300 overflow-hidden">
                            <div className="flex-1 w-full flex items-center justify-center p-5 h-[84px]">
                                {partner.name === "Kaarwan Foundation" ? (
                                    <div className="w-full h-full flex items-center justify-center animate-in fade-in duration-500">
                                        <KaarwanLogo className="w-full h-full" />
                                    </div>
                                ) : partner.logo ? (
                                    <img
                                        src={partner.logo}
                                        alt={partner.name}
                                        className={`w-full h-full object-contain ${partner.name === "Maa Foundation" ? "scale-[1.35]" : ""}`}
                                    />
                                ) : (
                                    <div className="w-full h-[80px] bg-slate-50 flex items-center justify-center rounded-xl border border-slate-100 mb-2">
                                        <span className="font-bold text-slate-300 text-xl uppercase select-none">Logo</span>
                                    </div>
                                )}
                            </div>
                            <span className="font-bold text-slate-800 text-[13px] leading-tight flex items-center justify-center pt-1 px-4 h-[45px] select-none">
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
        <section className="py-12 lg:py-20 bg-slate-50 border-y border-slate-200" id="partners">
            <div className="max-w-[1500px] mx-auto">
                <div className="text-center mb-10 md:mb-16 px-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        Our Clean Coast Coalition
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        A massive movement requires massive support. Meet the organizations powering the Safai Yatra.
                    </p>
                </div>
                <StaticPartnerSection title="NGO Partners" partners={ngoPartners} />
            </div>
        </section>
    );
};

export default PartnersGrid;
