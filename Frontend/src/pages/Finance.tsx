import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import aboutTeam from "@/assets/about-team.jpg";

export default function Finance() {
    return (
        <Layout>
            <PageHero
                title="Financials"
                subtitle="Financial Information"
                description="Our financial reports and statements."
                backgroundImage={aboutTeam}
            />
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold font-display mb-6">Financial Transparency</h2>
                        <p className="text-muted-foreground text-lg">
                            We are committed to full financial transparency. Our audited financial statements and annual returns are available for public review.
                        </p>
                        <div className="mt-12 p-8 border rounded-lg bg-card shadow-sm">
                            <p className="text-foreground font-medium">Detailed financial reports coming soon.</p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
