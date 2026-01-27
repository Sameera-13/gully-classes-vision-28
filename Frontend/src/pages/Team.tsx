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


const directors = [
    {
        name: "Abdul Munaf",
        role: "Founder & Director",
        image: founder,
        bio: "Visionary leader dedicated to transforming education in urban slums.",
        category: "Founder & Director",
        social: {
            linkedin: "https://www.linkedin.com/company/gullyclassesfoundation",
            twitter: "https://x.com/gullyclasses",
            instagram: "https://www.instagram.com/gullyclasses",
        },
    },
    {
        name: "Majid Khan",
        role: "Director",
        image: director,
        bio: "Passionate about empowering communities through education and social welfare.",
        category: "Director",
        social: {
            linkedin: "#",
            instagram: "#",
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
            linkedin: "#",
        },
    },
    {
        name: "Dr. Sarah Johnson",
        role: "Educational Advisor",
        image: aboutTeam, // Placeholder
        bio: "Providing expert guidance on curriculum development and pedagogy.",
        category: "Advisory Board",
        social: {
            linkedin: "#",
        },
    },
    {
        name: "Amit Patel",
        role: "Strategy Consultant",
        image: aboutTeam, // Placeholder
        bio: "Helping shape long-term sustainability and growth strategies.",
        category: "Advisory Board",
        social: {
            linkedin: "#",
        },
    },
    {
        name: "Priya Sharma",
        role: "Senior Volunteer",
        image: aboutTeam, // Placeholder
        bio: "Leading field operations and coordinating volunteer activities.",
        category: "Volunteer",
        social: {
            instagram: "#",
        },
    },
    {
        name: "Rahul Verma",
        role: "Tech Volunteer",
        image: aboutTeam, // Placeholder
        bio: "Supporting digital literacy programs and technical infrastructure.",
        category: "Volunteer",
        social: {
            linkedin: "#",
        },
    },
    {
        name: "Anjali Gupta",
        role: "teaching  Volunteer",
        image: aboutTeam, // Placeholder
        bio: "Dedicated to mentoring students and organizing extracurricular events.",
        category: "Volunteer",
        social: {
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

                                    {/* Category Badge */}
                                    <div className="absolute top-3 right-12 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary shadow-sm z-10 border-2 border-yellow-400">
                                        {member.category}
                                    </div>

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
                                                <Twitter className="w-5 h-5" />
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
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary shadow-sm">
                                        {member.category}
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
