
import { useState, useEffect } from "react";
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
import { teamService, TeamMember } from "@/services/teamService";

import aboutTeam from "@/assets/about-team.jpg";
// Keep donor images for now as they are not in DB yet
import aboutTeamPlaceholder from "@/assets/about-team.jpg";
import vinodTilwani from "@/assets/vinod-tilwani-final-white.png";
import abdulRabRehmani from "@/assets/abdul-rab-rehmani.png";

// Donors are currently hardcoded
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
        image: aboutTeamPlaceholder,
        bio: "Supporting our daily operations and student needs.",
        social: {},
    },
    {
        name: "Community Partner",
        role: "Partner",
        image: aboutTeamPlaceholder,
        bio: "Standing with us to build a better future.",
        social: {},
    },
];

const TeamMemberCard = ({ member, index, variant = "default" }: { member: TeamMember, index: number, variant?: "default" | "compact" }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className={`group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border/50 ${variant === "default" ? "" : "w-full"}`}
    >
        <div className="relative overflow-hidden aspect-[4/5] bg-muted">
            {member.image_url ? (
                <img
                    src={member.image_url}
                    alt={member.name}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105`}
                />
            ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                    No Image
                </div>
            )}

            {/* Social Overlay */}
            <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                {member.social_linkedin && (
                    <a href={member.social_linkedin} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                        <Linkedin className="w-5 h-5" />
                    </a>
                )}
                {member.social_twitter && (
                    <a href={member.social_twitter} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                        <Twitter className="w-5 h-5" />
                    </a>
                )}
                {member.social_instagram && (
                    <a href={member.social_instagram} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
                        <Instagram className="w-5 h-5" />
                    </a>
                )}
                {member.social_facebook && (
                    <a href={member.social_facebook} target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white transition-colors">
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
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const data = await teamService.getAllMembers();
                // Ensure we have an array
                setTeamMembers(data || []);
            } catch (error) {
                console.error("Failed to fetch team members", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMembers();
    }, []);

    // Filter members based on category and region
    const directors = teamMembers.filter(m => m.category === 'director');
    const advisoryBoard = teamMembers.filter(m => m.category === 'advisory');
    const coreTeam = teamMembers.filter(m => m.category === 'core' && m.region === 'mumbai');
    // Assuming 'volunteer' category defaults to Mumbai unless specified otherwise, but strict check is safer:
    const volunteers = teamMembers.filter(m => m.category === 'volunteer' && m.region === 'mumbai');

    // For Rajasthan, we typically show the core team there
    const rajasthanTeam = teamMembers.filter(m => m.region === 'rajasthan');

    // For Young Team
    const youngTeam = teamMembers.filter(m => m.category === 'young' || m.region === 'young');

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

                {loading ? (
                    <div className="min-h-[50vh] flex items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                ) : (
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
                                    {directors.length > 0 ? (
                                        <div className="flex flex-wrap justify-center gap-8">
                                            {directors.map((member, index) => (
                                                <div key={member.id || index} className="w-full md:w-[45%] lg:w-[30%]">
                                                    <TeamMemberCard member={member} index={index} />
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8 text-muted-foreground">
                                            No directors info available.
                                        </div>
                                    )}
                                </section>

                                {/* 2. Advisory Board Section */}
                                <section className="py-12 bg-muted/30">
                                    <div className="container mx-auto px-4">
                                        <SectionTitle
                                            subtitle="Guidance"
                                            title="Mumbai Advisory Board"
                                            description="Providing expert counsel and strategic direction."
                                        />
                                        {advisoryBoard.length > 0 ? (
                                            <div className="flex flex-wrap justify-center gap-8">
                                                {advisoryBoard.map((member, index) => (
                                                    <div key={member.id || index} className="w-full md:w-80">
                                                        <TeamMemberCard member={member} index={index} variant="compact" />
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8 text-muted-foreground">
                                                No advisory board info available.
                                            </div>
                                        )}
                                    </div>
                                </section>

                                {/* 3. Core Team Section */}
                                <section className="py-12 container mx-auto px-4">
                                    <SectionTitle
                                        subtitle="Execution"
                                        title="Core Team"
                                        description="The driving force behind our daily operations and impact in Mumbai."
                                    />
                                    {coreTeam.length > 0 ? (
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
                                            {coreTeam.map((member, index) => (
                                                <TeamMemberCard key={member.id || index} member={member} index={index} variant="compact" />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8 text-muted-foreground">
                                            No core team info available.
                                        </div>
                                    )}
                                </section>

                                {/* 4. Team (Volunteers) Section */}
                                <section className="py-12 bg-muted/30">
                                    <div className="container mx-auto px-4">
                                        <SectionTitle
                                            subtitle="Support"
                                            title="Dedicated Volunteers"
                                            description="Passionate volunteers making a real difference on the ground."
                                        />
                                        {volunteers.length > 0 ? (
                                            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
                                                {volunteers.map((member, index) => (
                                                    <TeamMemberCard key={member.id || index} member={member} index={index} />
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8 text-muted-foreground">
                                                No volunteer info available.
                                            </div>
                                        )}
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
                                    {rajasthanTeam.length > 0 ? (
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center">
                                            {rajasthanTeam.map((member, index) => (
                                                <TeamMemberCard key={member.id || index} member={member} index={index} variant="compact" />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <p className="text-muted-foreground text-lg italic">
                                                No team members found for Rajasthan.
                                            </p>
                                        </div>
                                    )}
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
                                                <TeamMemberCard key={member.id || index} member={member} index={index} variant="compact" />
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
                )}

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
