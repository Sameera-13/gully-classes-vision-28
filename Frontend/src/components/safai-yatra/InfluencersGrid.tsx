import { motion } from "framer-motion";
import { AtSign, MapPin, User } from "lucide-react";
import salehaImg from "@/assets/saleh-fatma-influncer.jpg";
import rehmanKhanImg from "@/assets/rehman-khan-img.jpeg";
import kartikImg from "@/assets/kartik sadvij ambassador.jpeg";
import rohanImg from "@/assets/dr-rohan-rajput.jpg";
import prajwalImg from "@/assets/dr-prajwal-kather.jpg";
import avikagramImg from "@/assets/Avikagram.jpeg";

const influencersData = [
    {
        id: 6,
        name: "Avikagram",
        handle: "avikagram",
        location: "Mumbai",
        image: avikagramImg,
        objectPosition: "center 20%"
    },
    {
        id: 3,
        name: "Rehman Khan",
        handle: "therehmankhan_",
        location: "Mumbai",
        image: rehmanKhanImg
    },
    {
        id: 4,
        name: "Dr. Rohan Rajput",
        handle: "drrohanrajput",
        location: "Mumbai",
        image: rohanImg,
        objectPosition: "center 10%"
    },
    {
        id: 5,
        name: "Dr. Prajwal Kather",
        handle: "drprajwalkather",
        location: "Mumbai",
        image: prajwalImg,
        objectPosition: "center 15%"
    },
    {
        id: 1,
        name: "Kartik Sadvij",
        handle: "kartiksadvij",
        location: "Mumbai",
        image: kartikImg
    },
    {
        id: 2,
        name: "Syed Saleha Fatma",
        handle: "salehasyeddd",
        location: "Malad, Mumbai",
        image: salehaImg
    }
];

const InfluencersGrid = () => {
    return (
        <section className="py-12 lg:py-20 bg-white" id="ambassadors">
            <div className="max-w-[1500px] mx-auto">
                <div className="text-center mb-10 md:mb-16 px-4">
                    <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold tracking-wider text-emerald-600 uppercase bg-emerald-50 border border-emerald-200 rounded-full">
                        Voices of the Movement
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-display">
                        Our Ambassadors
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Top social media voices and ambassadors are stepping out from behind the screen and onto the sand to lead by example.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 py-8 max-w-7xl mx-auto">
                    {influencersData.map((infl) => (
                        <div
                            key={infl.id}
                            className="flex h-auto"
                        >
                            <div className="relative w-full h-full group bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-emerald-500/15 hover:-translate-y-2 transition-all duration-500 text-center flex flex-col items-center overflow-hidden">
                                {/* Seamless Gradient Top Border */}
                                <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-orange-500 to-emerald-500 z-20" />

                                {/* Subtle background glow effect on hover */}
                                <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                
                                {/* Profile Image with a ring gradient wrapper */}
                                <div className="relative z-10 w-36 h-36 mb-6 rounded-full p-1 bg-gradient-to-br from-emerald-400 to-teal-600 shadow-md group-hover:shadow-lg transition-transform duration-500 group-hover:scale-105">
                                    <div className="w-full h-full rounded-full bg-white border-4 border-white overflow-hidden flex items-center justify-center">
                                        {infl.image ? (
                                            <img 
                                                src={infl.image} 
                                                alt={infl.name} 
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                                style={{ objectPosition: (infl as any).objectPosition || 'center' }}
                                            />
                                        ) : (
                                            <User className="w-16 h-16 text-slate-300" />
                                        )}
                                    </div>
                                </div>

                                {/* Text content */}
                                <div className="relative z-10 w-full flex flex-col items-center flex-1">
                                    <h3 className="font-display font-bold text-2xl text-slate-900 group-hover:text-emerald-700 transition-colors mb-1">
                                        {infl.name}
                                    </h3>
                                    <a
                                        href={`https://instagram.com/${infl.handle.replace('@', '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600 transition-colors mb-6 cursor-pointer"
                                    >
                                        <AtSign className="w-4 h-4 mr-1" />
                                        {infl.handle.replace('@', '')}
                                    </a>

                                    <div className="inline-flex items-center text-sm font-bold text-slate-600 bg-slate-50 px-5 py-2.5 rounded-full border border-slate-200 group-hover:bg-white group-hover:border-emerald-200 group-hover:text-emerald-700 group-hover:shadow-sm transition-all mt-auto">
                                        <MapPin className="w-4 h-4 mr-1.5 text-emerald-500" />
                                        {infl.location}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center px-4">
                    <a
                        href="#collaborate"
                        className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white transition-all bg-emerald-600 rounded-full hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/25"
                    >
                        Collaborate as an Ambassador
                    </a>
                </div>
            </div>
        </section>
    );
};

export default InfluencersGrid;
