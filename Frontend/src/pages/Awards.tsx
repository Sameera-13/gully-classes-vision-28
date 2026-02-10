import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import aboutTeam from "@/assets/about-team.jpg";
import { Award, Star, Trophy, BadgeCheck } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { motion } from "framer-motion";

export default function Awards() {
    return (
        <Layout>
            <PageHero
                title="Awards & Recognitions"
                subtitle="Our Achievements"
                description="Celebrating our milestones and the recognition we've received for our impact."
                backgroundImage={aboutTeam}
            />

            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <SectionTitle
                        subtitle="Recognition"
                        title="Honoring Our Impact"
                        description="We are humbled by the recognition we have received from various organizations and institutions."
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                        {[
                            { title: "Excellence in Education Award", year: "2024", color: "bg-amber-50/50", description: "Awarded for our outstanding contribution to underprivileged child education and learning center expansion." },
                            { title: "Community Impact Hero", year: "2023", color: "bg-blue-50/50", description: "Recognized for our tireless efforts in community development and grassroots level primary education." },
                            { title: "Environmental Action Leader", year: "2023", color: "bg-green-50/50", description: "Honored for our consistent beach cleanup drives and promoting environmental consciousness." },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group border border-gray-100"
                            >
                                <div className={`relative h-48 ${item.color} overflow-hidden border-b flex flex-col items-center justify-center`}>
                                    <div className="w-full px-6 flex flex-col items-center space-y-2 opacity-60 group-hover:opacity-100 transition-opacity">
                                        <Trophy className="w-12 h-12 text-primary/40 mb-2" />
                                        <div className="h-2 w-3/4 bg-gray-200/50 rounded" />
                                        <div className="h-2 w-1/2 bg-gray-200/50 rounded" />
                                        <div className="mt-4 flex gap-3">
                                            <div className="w-8 h-8 rounded-full border-2 border-primary/20 flex items-center justify-center">
                                                <Star className="w-4 h-4 text-primary/20" />
                                            </div>
                                            <div className="w-8 h-8 rounded-full border-2 border-primary/20" />
                                        </div>
                                    </div>
                                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-secondary text-secondary-dark rounded-full text-[10px] font-bold shadow-md">
                                        <Award className="w-3 h-3" />
                                        {item.year}
                                    </div>
                                </div>
                                <div className="p-6 bg-white flex-grow">
                                    <h3 className="text-xl font-bold font-display text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm line-clamp-2">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-20 text-center bg-primary/5 rounded-2xl p-12">
                        <h3 className="text-2xl font-bold font-display mb-4">More to Come</h3>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Our journey is just beginning. With your support, we continue to strive for excellence in everything we do.
                        </p>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
