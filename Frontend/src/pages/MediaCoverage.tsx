import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { motion } from "framer-motion";
import aboutTeam from "@/assets/about-team.jpg"; // Using a default image for now

export default function MediaCoverage() {
    const mediaItems = [
        {
            title: "Gully Classes Featured in Local News",
            source: "Mumbai Mirror",
            date: "October 15, 2023",
            excerpt: "How a local initiative is transforming education in Dharavi's slums...",
            link: "#"
        },
        {
            title: "Transforming Lives Through Education",
            source: "The Hindu",
            date: "August 20, 2023",
            excerpt: "Meet the team behind the revolutionary education model...",
            link: "#"
        },
        {
            title: "NGO Spotlight: Gully Classes Foundation",
            source: "Better India",
            date: "June 10, 2023",
            excerpt: "A look at the impact of Gully Classes on underprivileged children...",
            link: "#"
        }
    ];

    return (
        <Layout>
            <PageHero
                title="Media Coverage"
                subtitle="In the News"
                description="See what the press and media are saying about our impact and initiatives."
                backgroundImage={aboutTeam}
            />

            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <SectionTitle
                        subtitle="Press & Media"
                        title="Gully Classes in the Headlines"
                        description="Our work has been recognized by leading publications."
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {mediaItems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card-elevated p-6 flex flex-col h-full"
                            >
                                <div className="mb-4">
                                    <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
                                        {item.source}
                                    </span>
                                    <span className="text-muted-foreground text-sm ml-2 border-l border-border pl-2">
                                        {item.date}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold font-display text-foreground mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-muted-foreground mb-6 flex-grow">
                                    {item.excerpt}
                                </p>
                                <a
                                    href={item.link}
                                    className="text-primary font-medium hover:underline inline-flex items-center gap-1 mt-auto"
                                >
                                    Read Article →
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
