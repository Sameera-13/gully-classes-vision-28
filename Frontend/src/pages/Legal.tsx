import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import aboutTeam from "@/assets/about-team.jpg";

export default function Legal() {
    return (
        <Layout>
            <PageHero
                title="Legal"
                subtitle="Legal Compliance"
                description="Our legal registration and compliance documents."
                backgroundImage={aboutTeam}
            />
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold font-display mb-6">Legal Registrations</h2>
                        <p className="text-muted-foreground text-lg mb-8">
                            We are a fully compliant non-profit organization registered under the relevant laws of India.
                        </p>

                        <div className="grid md:grid-cols-2 gap-6 text-left">
                            <div className="p-6 border rounded-lg bg-card shadow-sm">
                                <h3 className="text-xl font-bold mb-2">Registration Details</h3>
                                <ul className="space-y-2 text-muted-foreground">
                                    <li>• Trust/Society Registration</li>
                                    <li>• 12A Certification</li>
                                    <li>• 80G Certification</li>
                                    <li>• CSR Compliance</li>
                                </ul>
                            </div>
                            <div className="p-6 border rounded-lg bg-card shadow-sm">
                                <h3 className="text-xl font-bold mb-2">Policies</h3>
                                <ul className="space-y-2 text-muted-foreground">
                                    <li>• Privacy Policy</li>
                                    <li>• Terms of Use</li>
                                    <li>• Child Protection Policy</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
