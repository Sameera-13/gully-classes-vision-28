import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import aboutTeam from "@/assets/core-team-new.jpg";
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
                            { title: "Angels of Mumbai", year: "2024", color: "bg-amber-50/50", description: "Honoured with the prestigious 'Angels of Mumbai' award by Free Press Journal for our extraordinary dedication to uplifting underprivileged children through education and community service.", image: "/award-free-press-journal.jpg" },
                            { title: "Community Impact Hero", year: "2023", color: "bg-blue-50/50", description: "Recognized for our tireless efforts in community development and grassroots level primary education.", image: null },
                            { title: "Environmental Action Leader", year: "2023", color: "bg-green-50/50", description: "Honored for our consistent beach cleanup drives and promoting environmental consciousness.", image: null },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group border border-gray-100"
                            >
                                {/* Image / Placeholder area — edge-to-edge, no padding */}
                                <div className="relative w-full h-44 sm:h-52 md:h-56 overflow-hidden rounded-t-2xl shadow-sm">
                                    {item.image ? (
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                                        />
                                    ) : (
                                        <div className={`w-full h-full flex flex-col items-center justify-center ${item.color} border-b`}>
                                            <div className="flex flex-col items-center space-y-2 opacity-60 group-hover:opacity-100 transition-opacity px-6">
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
                                        </div>
                                    )}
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
