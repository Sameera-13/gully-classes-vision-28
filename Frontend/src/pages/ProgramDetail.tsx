import { useParams, Link, Navigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart, CheckCircle } from "lucide-react";
import { programs } from "@/data/programsData";
import { motion } from "framer-motion";

import { ProgramNavigation } from "@/components/ui/ProgramNavigation";

export default function ProgramDetail() {
    const { slug } = useParams();
    const program = programs.find((p) => p.slug === slug);

    if (!program) {
        return <Navigate to="/our-work" replace />;
    }

    return (
        <Layout>
            <PageHero
                title={program.title}
                subtitle="Our Programs"
                description={program.summary || program.description}
                backgroundImage={program.image}
            />

            <ProgramNavigation />

            <section className="py-20 bg-background">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Link to="/our-work" className="inline-flex items-center text-primary mb-8 hover:underline">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Our Work
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                    <program.icon className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold font-display text-foreground">
                                        Program Overview
                                    </h2>
                                    <div className="h-1 w-20 bg-primary mt-2 rounded-full" />
                                </div>
                            </div>

                            <div className="prose prose-lg max-w-none text-muted-foreground">
                                {program.content ? (
                                    program.content
                                ) : (
                                    <ul className="space-y-4 mt-6">
                                        {program.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-3">
                                                <CheckCircle className="w-6 h-6 text-secondary-dark flex-shrink-0 mt-0.5" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="mt-12 text-center bg-secondary/5 rounded-2xl p-8 md:p-12 border border-secondary/10">
                            <h3 className="text-2xl font-bold font-display text-foreground mb-4">
                                Support This Initiative
                            </h3>
                            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                                Your support can help us expand this program and reach more people in need.
                                Join us in making a difference.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Link to="/donate">
                                    <Button className="btn-hero bg-primary text-white hover:bg-primary/90 gap-2">
                                        <Heart className="w-5 h-5 fill-white" />
                                        Donate Now
                                    </Button>
                                </Link>
                                <Link to="/get-involved">
                                    <Button variant="outline" className="btn-hero border-2">
                                        Volunteer
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </Layout>
    );
}
