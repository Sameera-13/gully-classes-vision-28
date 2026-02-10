import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
    Twitter,
    Linkedin,
    Instagram,
    Facebook,
    Heart
} from "lucide-react";

import aboutTeam from "@/assets/about-team.jpg";
import founder from "@/assets/founder-aligned-v3.png";
import director from "@/assets/majid-khan-final.png";
import volunteerMira from "@/assets/volunteer-mira-aligned.jpg";
import razaAnsari from "@/assets/raza-ansari.jpg";
import sajidKhan from "@/assets/sajid-khan.jpg";
import vinodTilwani from "@/assets/vinod-tilwani-final-white.png";
import gurudattRao from "@/assets/gurudatt-rao.png";
import abdulHakimNagori from "@/assets/abdul-hakim-final-v4.png";
import abdulKareem from "@/assets/abdul-kareem-advisory.png";
import conenRaza from "@/assets/conen-raza-final.png";
import sobanNagori from "@/assets/soban-nagori-final-v4.png";
import abuTalhaBaliwala from "@/assets/abu-talha-baliwala.png";
import junaidIdrisi from "@/assets/junaid-idrisi.png";
import arfatIdrisi from "@/assets/arfat-idrisi.png";
import vikasChinchkar from "@/assets/vikas-chinchkar.png";
import kishorJaiswar from "@/assets/kishor-jaiswar.png";
import razaNagori from "@/assets/raza-nagori.png";
import ziyaSayyed from "@/assets/ziya-sayyed.png";
import veerpatSharma from "@/assets/veerpat-sharma.png";
import abdulRabRehmani from "@/assets/abdul-rab-rehmani.png";
import jubairNagori from "@/assets/jubair-nagori.png";
import uzairShaikh from "@/assets/uzair-shaikh.png";

const directors = [
    {
        name: "Abdul Munaf",
        role: "Founder & Director",
        image: founder,
        bio: "Visionary leader dedicated to transforming education in urban slums.",
        social: {
            linkedin: "https://in.linkedin.com/in/thisismunnu",
            twitter: "https://x.com/thisismunnu",
            instagram: "https://www.instagram.com/thisismunnu",
            facebook: "https://www.facebook.com/khan.hayaan.1",
        },
    },
    {
        name: "Majid Khan",
        role: "Director",
        image: director,
        bio: "Passionate about empowering communities through education and social welfare.",
        social: {
            linkedin: "https://www.linkedin.com/in/majid-niyazuddin-khan-2a05b6219/",
            instagram: "#",
            twitter: "#",
            facebook: "#",
        },
    },
];

const advisoryBoard = [
    {
        name: "Vinod Tilwani",
        role: "Advisory",
        image: vinodTilwani,
        bio: "Chartered Accountant providing expert financial guidance and strategic advisory.",
        social: { linkedin: "https://www.linkedin.com/in/vinodtilwani/" },
    },
    {
        name: "Gurudatt Rao",
        role: "Advisory",
        image: gurudattRao,
        bio: "IIT Bombay & Ohio State University Alumni",
        social: { linkedin: "https://www.linkedin.com/in/gurudattrao/" },
    },
    {
        name: "Abdul Kareem",
        role: "Advisory",
        image: abdulKareem,
        bio: "Chartered Accountant providing financial oversight and guidance.",
        social: { linkedin: "https://www.linkedin.com/in/ca-abdul-kareem-8050524b/" },
    },
];

import coreTeamNew from "@/assets/core-team-new.jpg";
import coreTeamNew2 from "@/assets/core-team-new-2.jpg";

const coreTeam = [
    {
        name: "Mira Sayyed",
        role: "Core Team Member",
        image: volunteerMira,
        bio: "Dedicated volunteer supporting our community initiatives.",
        social: { instagram: "#" },
    },
    {
        name: "Raza Ansari",
        role: "Core Team Member",
        image: razaAnsari,
        bio: "Supporting digital literacy programs and technical infrastructure.",
        social: { instagram: "#" },
    },
    {
        name: "Sajid Khan",
        role: "Core Team Member",
        image: sajidKhan,
        bio: "Dedicated to mentoring students and organizing extracurricular events.",
        social: { instagram: "#" },
    },
    {
        name: "Junaid Idrisi",
        role: "Core Team Member",
        image: junaidIdrisi,
        bio: "Dedicated core team member engaged in driving impactful initiatives.",
        social: { instagram: "#" },
    },
    {
        name: "Arfat Idrisi",
        role: "Core Team Member",
        image: arfatIdrisi,
        bio: "Committed core team member contributing to organization growth.",
        social: { instagram: "#" },
    },
    {
        name: "Vikas Chinchkar",
        role: "Core Team Member",
        image: vikasChinchkar,
        bio: "Passionate core team member dedicated to social service.",
        social: { instagram: "#" },
    },
    {
        name: "Kishor Jaiswar",
        role: "Core Team Member",
        image: kishorJaiswar,
        bio: "Dedicated core team member engaged in community development.",
        social: { instagram: "#" },
    },
    {
        name: "Ziya Sayyed",
        role: "Core Team Member",
        image: ziyaSayyed,
        bio: "Dedicated core team member engaged in community development.",
        social: { instagram: "#" },
    },
    {
        name: "Veerpat Sharma",
        role: "Core Team Member",
        image: veerpatSharma,
        bio: "Dedicated core team member engaged in community development.",
        social: { instagram: "#" },
    },
    {
        name: "Uzair Shaikh",
        role: "Core Team Member",
        image: uzairShaikh,
        bio: "Dedicated core team member engaged in community initiatives.",
        social: { instagram: "#" },
    },
];

const volunteers = [
    // Volunteers can be added here
];

const rajasthanTeam = [
    {
        name: "Abdul Hakim Nagori",
        role: "Core Team Member",
        image: abdulHakimNagori,
        bio: "Dedicated core team member leading initiatives in Rajasthan.",
        social: { instagram: "#" },
    },
    {
        name: "Conen Raza",
        role: "Core Team Member",
        image: conenRaza,
        bio: "Supporting our mission and operations in Rajasthan.",
        social: { instagram: "#" },
    },
    {
        name: "Soban Nagori",
        role: "Core Team Member",
        image: sobanNagori,
        bio: "Contributing to the growth and impact of the foundation in Rajasthan.",
        social: { instagram: "#" },
    },
    {
        name: "Abu Talha Baliwala",
        role: "Core Team Member",
        image: abuTalhaBaliwala,
        bio: "Dedicated core team member engaged in community development.",
        social: { instagram: "#" },
    },
    {
        name: "Raza Nagori",
        role: "Core Team Member",
        image: razaNagori,
        bio: "Dedicated core team member contributing to our mission in Rajasthan.",
        social: { instagram: "#" },
    },
];

const youngTeam = [
    {
        name: "Jubair Nagori",
        role: "Young Team Member",
        image: jubairNagori,
        bio: "Energetic and dedicated member contributing to our youth initiatives.",
        social: { instagram: "#" },
    },
];

const donors = [
    {
        name: "Abdul Rab Rehmani",
        role: "Gold Donor",
        image: abdulRabRehmani,
        bio: "Helping us reach more children through generous contributions.",
        social: {},
    },
    {
        name: "CA Vinod Tilwani",
        role: "Silver Donor",
        image: vinodTilwani,
        bio: "Supporting our daily operations and student needs.",
        social: { linkedin: "https://www.linkedin.com/in/vinodtilwani/" },
    },
    {
        name: "Kind Contributor",
        role: "Silver Donor",
        image: aboutTeam, // Placeholder
        bio: "Supporting our daily operations and student needs.",
        social: {},
    },
    {
        name: "Community Partner",
        role: "Partner",
        image: aboutTeam, // Placeholder
        bio: "Standing with us to build a better future.",
        social: {},
    },
];

const TeamMemberCard = ({ member, index, variant = "default" }: { member: any, index: number, variant?: "default" | "compact" }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className={`group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border/50 ${variant === "default" ? "" : "w-full"}`}
    >
        <div className="relative overflow-hidden aspect-[4/5] bg-muted">
            <img
                src={member.image}
                alt={member.name}
                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${(member.name === "Mira Sayyed" || member.name === "Raza Ansari" || member.name === "Sajid Khan" || member.name === "Majid Khan") ? "object-top" : "object-center"}`}
            />
            {/* Social Overlay */}
            <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                {member.social?.linkedin && (
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                        <Linkedin className="w-5 h-5" />
                    </a>
                )}
                {member.social?.twitter && (
                    <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                        <Twitter className="w-5 h-5" />
                    </a>
                )}
                {member.social?.instagram && (
                    <a href={member.social.instagram} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                        <Instagram className="w-5 h-5" />
                    </a>
                )}
                {member.social?.facebook && (
                    <a href={member.social.facebook} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                        <Facebook className="w-5 h-5" />
                    </a>
                )}
            </div>
        </div>

        <div className="p-5 text-center">
            <h3 className="text-xl font-bold font-display text-foreground mb-1">
                {member.name}
            </h3>
            <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                {member.bio}
            </p>
        </div>
    </motion.div>
);

export default function Team() {
    const [activeTeam, setActiveTeam] = useState<"mumbai" | "rajasthan" | "young">("mumbai");

    return (
        <Layout>
            <PageHero
                title="Meet Our Team"
                subtitle="The People Behind the Mission"
                description="Dedicated individuals working tirelessly to create lasting change in our communities."
                backgroundImage={aboutTeam}
            />

            <div className="bg-background min-h-screen">

                {/* --- TOGGLE BUTTONS --- */}
                <div className="sticky top-16 z-30 bg-background/80 backdrop-blur-md border-b">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex justify-center">
                            <div className="bg-muted p-1 rounded-full inline-flex">
                                <button
                                    onClick={() => setActiveTeam("mumbai")}
                                    className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${activeTeam === "mumbai"
                                        ? "bg-white text-primary shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    Mumbai Team
                                </button>
                                <button
                                    onClick={() => setActiveTeam("rajasthan")}
                                    className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${activeTeam === "rajasthan"
                                        ? "bg-white text-primary shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    Rajasthan Team
                                </button>
                                <button
                                    onClick={() => setActiveTeam("young")}
                                    className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${activeTeam === "young"
                                        ? "bg-white text-primary shadow-sm"
                                        : "text-muted-foreground hover:text-foreground"
                                        }`}
                                >
                                    Young Team
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {activeTeam === "mumbai" ? (
                        <motion.div
                            key="mumbai"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* --- MUMBAI TEAM CONTENT --- */}

                            {/* 1. Founder & Director Section */}
                            <section className="py-12 container mx-auto px-4">
                                <SectionTitle
                                    subtitle="Leadership"
                                    title="Founder & Directors"
                                    description="Guiding our vision and ensuring we stay true to our mission."
                                />
                                <div className="flex flex-wrap justify-center gap-8">
                                    {directors.map((member, index) => (
                                        <div key={member.name} className="w-full md:w-[45%] lg:w-[30%]">
                                            <TeamMemberCard member={member} index={index} />
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* 2. Advisory Board Section */}
                            <section className="py-12 bg-muted/30">
                                <div className="container mx-auto px-4">
                                    <SectionTitle
                                        subtitle="Guidance"
                                        title="Mumbai Advisory Board"
                                        description="Providing expert counsel and strategic direction."
                                    />
                                    <div className="flex flex-wrap justify-center gap-8">
                                        {advisoryBoard.map((member, index) => (
                                            <div key={member.name} className="w-full md:w-80">
                                                <TeamMemberCard member={member} index={index} variant="compact" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                            {/* 3. Core Team Section */}
                            <section className="py-12 container mx-auto px-4">
                                <SectionTitle
                                    subtitle="Execution"
                                    title="Core Team"
                                    description="The driving force behind our daily operations and impact in Mumbai."
                                />
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
                                    {coreTeam.map((member, index) => (
                                        <TeamMemberCard key={member.name} member={member} index={index} variant="compact" />
                                    ))}
                                </div>
                            </section>

                            {/* 4. Team (Volunteers) Section */}
                            <section className="py-12 bg-muted/30">
                                <div className="container mx-auto px-4">
                                    <SectionTitle
                                        subtitle="Support"
                                        title="Dedicated Volunteers"
                                        description="Passionate volunteers making a real difference on the ground."
                                    />
                                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
                                        {volunteers.map((member, index) => (
                                            <TeamMemberCard key={member.name} member={member} index={index} />
                                        ))}
                                    </div>
                                </div>
                            </section>
                        </motion.div>
                    ) : activeTeam === "rajasthan" ? (
                        <motion.div
                            key="rajasthan"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="min-h-[50vh]"
                        >
                            {/* --- RAJASTHAN TEAM CONTENT --- */}

                            <section className="py-12 container mx-auto px-4">
                                <SectionTitle
                                    subtitle="Execution"
                                    title="Rajasthan Core Team"
                                    description="Driving our mission forward in Rajasthan."
                                />
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
                                    {rajasthanTeam.map((member, index) => (
                                        <TeamMemberCard key={member.name} member={member} index={index} variant="compact" />
                                    ))}
                                </div>
                            </section>
                        </motion.div>

                    ) : (
                        <motion.div
                            key="young"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="min-h-[50vh]"
                        >
                            {/* --- YOUNG TEAM CONTENT --- */}

                            <section className="py-12 container mx-auto px-4">
                                <SectionTitle
                                    subtitle="Future Leaders"
                                    title="Young Team"
                                    description="The energetic youth driving change and innovation."
                                />
                                {youngTeam.length > 0 ? (
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
                                        {youngTeam.map((member, index) => (
                                            <TeamMemberCard key={member.name} member={member} index={index} variant="compact" />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <p className="text-muted-foreground text-lg italic">
                                            Meet our Young Team soon! We are updating the profiles.
                                        </p>
                                    </div>
                                )}
                            </section>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* 5. Donors Section - Visible for both */}
                <section className="py-20 container mx-auto px-4 border-t border-border">
                    <SectionTitle
                        subtitle="Gratitude"
                        title="Our Esteemed Donors"
                        description="We are deeply grateful for the generosity that fuels our work."
                    />
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
                        {donors.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center group"
                            >
                                <div className={`relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden border-4 transition-colors duration-300 ${member.role === "Gold Donor" ? "border-primary/20 group-hover:border-yellow-400" :
                                    member.role === "Silver Donor" ? "border-primary/20 group-hover:border-gray-400" :
                                        "border-primary/20 group-hover:border-primary"
                                    }`}>
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-lg font-bold">{member.name}</h3>
                                <p className={`text-sm font-medium ${member.role === "Gold Donor" ? "text-yellow-600" :
                                    member.role === "Silver Donor" ? "text-gray-500" :
                                        "text-primary"
                                    }`}>{member.role}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-muted-foreground mb-6">Want to join this list of changemakers?</p>
                        <a href="/donate" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors">
                            <Heart className="w-4 h-4 fill-current" />
                            Become a Donor
                        </a>
                    </div>
                </section>
            </div>
        </Layout >
    );
}

function FlagIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
            <line x1="4" x2="4" y1="22" y2="15" />
        </svg>
    )
}
