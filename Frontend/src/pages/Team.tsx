import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
    Twitter,
    Linkedin,
    Instagram,
    Facebook,
} from "lucide-react";

import aboutTeam from "@/assets/about-team.jpg";
import founder from "@/assets/founder-aligned-v3.png";
import director from "@/assets/majid-khan-v2.png";
import volunteerMira from "@/assets/volunteer-mira-aligned.jpg";
import razaAnsari from "@/assets/raza-ansari.jpg";
import sajidKhan from "@/assets/sajid-khan.jpg";
import vinodTilwani from "@/assets/vinod-tilwani-white.png";


const directors = [
    {
        name: "Abdul Munaf",
        role: "Founder & Director",
        image: founder,
        bio: "Visionary leader dedicated to transforming education in urban slums.",
        category: "Founder & Director",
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
        category: "Director",
        social: {
            linkedin: "https://www.linkedin.com/in/majid-niyazuddin-khan-2a05b6219/",
            instagram: "#",
            twitter: "#",
            facebook: "#",
        },
    },
];

const team = [
    {
        name: "Mr. Rajesh",
        role: "Community Manager",
        image: aboutTeam,
        bio: "Building bridges between the foundation and the communities we serve.",
        category: "Advisory Board",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#",
            instagram: "#",
        },
    },
    {
        name: "CA Vinod Tilwani",
        role: "Advisory",
        image: vinodTilwani,
        bio: "Providing expert financial guidance and strategic advisory.",
        category: "Advisory Board",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#",
            instagram: "#",
        },
    },
    {
        name: "Amit Patel",
        role: "Strategy Consultant",
        image: aboutTeam, // Placeholder
        bio: "Helping shape long-term sustainability and growth strategies.",
        category: "Advisory Board",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#",
            instagram: "#",
        },
    },
    {
        name: "Mira Sayyed",
        role: "Volunteer",
        image: volunteerMira,
        bio: "Dedicated volunteer contributing time and effort to support our educational initiatives.",
        category: "Volunteer",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#",
            instagram: "#",
        },
    },
    {
        name: "Raza Ansari",
        role: "Volunteer",
        image: razaAnsari,
        bio: "Supporting digital literacy programs and technical infrastructure.",
        category: "Volunteer",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#",
            instagram: "#",
        },
    },
    {
        name: "Sajid Khan",
        role: "Volunteer",
        image: sajidKhan,
        bio: "Dedicated to mentoring students and organizing extracurricular events.",
        category: "Volunteer",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#",
            instagram: "#",
        },
    },
];

export default function Team() {
    return (
        <Layout>
            <PageHero
                title="Meet Our Team"
                subtitle="The People Behind the Mission"
                description="Dedicated individuals working tirelessly to create lasting change in our communities."
                backgroundImage={aboutTeam}
            />

            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <SectionTitle
                        subtitle="Leadership"
                        title="Board of Directors"
                        description="Guiding our vision and ensuring we stay true to our mission."
                    />

                    {/* Directors Section - Centered */}
                    <div className="flex flex-wrap justify-center gap-8 mb-20">
                        {directors.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group w-full md:w-[45%] lg:w-[30%]"
                            >
                                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/5] shadow-lg">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                    />



                                    {/* Social Overlay */}
                                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                        {member.social.linkedin && (
                                            <a
                                                href={member.social.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                                            >
                                                <Linkedin className="w-5 h-5" />
                                            </a>
                                        )}
                                        {member.social.twitter && (
                                            <a
                                                href={member.social.twitter}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                                            >
                                                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                                </svg>
                                            </a>
                                        )}
                                        {member.social.instagram && (
                                            <a
                                                href={member.social.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                                            >
                                                <Instagram className="w-5 h-5" />
                                            </a>
                                        )}
                                        {member.social.facebook && (
                                            <a
                                                href={member.social.facebook}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                                            >
                                                <Facebook className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="text-center">
                                    <h3 className="text-2xl font-bold font-display text-foreground">
                                        {member.name}
                                    </h3>
                                    <p className="text-primary text-lg font-medium mb-2">{member.role}</p>
                                    <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                                        {member.bio}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Advisory & Volunteers Section */}
                    <SectionTitle
                        subtitle="Support Team"
                        title="Advisory Board & Volunteers"
                        description="The experts and dedicated hands that make our work possible."
                    />

                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border/50"
                            >
                                <div className="relative overflow-hidden aspect-square">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${(member.name === "Mira Sayyed" || member.name === "Raza Ansari" || member.name === "Sajid Khan") ? "object-top" : "object-center"}`}
                                    />
                                    {/* Social Overlay */}
                                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                        {member.social.linkedin && (
                                            <a
                                                href={member.social.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                                            >
                                                <Linkedin className="w-5 h-5" />
                                            </a>
                                        )}
                                        {member.social.twitter && (
                                            <a
                                                href={member.social.twitter}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                                            >
                                                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                                </svg>
                                            </a>
                                        )}
                                        {member.social.instagram && (
                                            <a
                                                href={member.social.instagram}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                                            >
                                                <Instagram className="w-5 h-5" />
                                            </a>
                                        )}
                                        {member.social.facebook && (
                                            <a
                                                href={member.social.facebook}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                                            >
                                                <Facebook className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="p-5 text-center">
                                    <h3 className="text-lg font-bold font-display text-foreground mb-1">
                                        {member.name}
                                    </h3>
                                    <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
                                        {member.bio}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
