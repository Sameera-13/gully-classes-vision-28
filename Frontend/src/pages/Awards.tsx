import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import aboutTeam from "@/assets/about-team.jpg";
import { Award, Star } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";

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
                        {/* Placeholder for Awards */}
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                                <div className="aspect-video bg-muted relative overflow-hidden">
                                    <div className="absolute inset-0 flex items-center justify-center bg-primary/5 group-hover:bg-primary/10 transition-colors">
                                        <Award className="w-12 h-12 text-primary/40" />
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Star className="w-4 h-4 text-secondary-dark fill-secondary-dark" />
                                        <span className="text-sm font-medium text-secondary-dark">202{item + 3}</span>
                                    </div>
                                    <h3 className="text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors">
                                        Excellence in Education {item}
                                    </h3>
                                    <p className="text-muted-foreground text-sm">
                                        Awarded for our outstanding contribution to underprivileged child education.
                                    </p>
                                </div>
                            </div>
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
