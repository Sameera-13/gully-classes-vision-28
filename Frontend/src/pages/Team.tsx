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
import volunteerMira from "@/assets/mira-sayyed.jpg";

const teamMembers = [
    {
        name: "Abdul Munaf",
        role: "Founder & Director",
        image: founder,
        bio: "Visionary leader dedicated to transforming education in urban slums.",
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
        social: {
            linkedin: "#",
            instagram: "#",
        },
    },
    {
        name: "Mira Sayyed",
        role: "Volunteer",
        image: volunteerMira,
        bio: "Dedicated volunteer contributing time and effort to support our educational initiatives.",
        social: {
            linkedin: "#",
            twitter: "#",
        },
    },
    {
        name: "Mr. Rajesh",
        role: "Community Manager",
        image: aboutTeam, // Placeholder
        bio: "Building bridges between the foundation and the communities we serve.",
        social: {
            linkedin: "#",
        },
    },
    // Add more team members as needed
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
                        subtitle="Our Team"
                        title="Champions of Change"
                        description="Our team of dedicated staff and volunteers work together to ensure every child receives the education they deserve."
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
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
                                    <h3 className="text-xl font-bold font-display text-foreground">
                                        {member.name}
                                    </h3>
                                    <p className="text-primary font-medium mb-2">{member.role}</p>
                                    <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">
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
