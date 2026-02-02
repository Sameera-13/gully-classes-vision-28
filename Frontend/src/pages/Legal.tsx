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

                        <div className="grid md:grid-cols-2 gap-6 text-left mb-12">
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

                        <div className="mt-12 text-left">
                            <h3 className="text-2xl font-bold font-display mb-6">Download Documents</h3>
                            <p className="text-muted-foreground mb-6">
                                Transparency is key to our values. You can view and download our legal documents below.
                            </p>
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                <a href="/legal/CERTIFICATE OF INCORPORATION.PDF" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors group">
                                    <div className="p-2 bg-primary/10 rounded-full mr-3 group-hover:bg-primary/20">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">Certificate of Incorporation</p>
                                        <p className="text-xs text-muted-foreground">PDF Document</p>
                                    </div>
                                </a>

                                <a href="/legal/12A Gully Classes Foundation (1).pdf" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors group">
                                    <div className="p-2 bg-primary/10 rounded-full mr-3 group-hover:bg-primary/20">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">12A Certificate</p>
                                        <p className="text-xs text-muted-foreground">PDF Document</p>
                                    </div>
                                </a>

                                <a href="/legal/80G Gully Classes Foundation (1).pdf" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors group">
                                    <div className="p-2 bg-primary/10 rounded-full mr-3 group-hover:bg-primary/20">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">80G Certificate</p>
                                        <p className="text-xs text-muted-foreground">PDF Document</p>
                                    </div>
                                </a>

                                <a href="/legal/CSR.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors group">
                                    <div className="p-2 bg-primary/10 rounded-full mr-3 group-hover:bg-primary/20">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">CSR Certificate</p>
                                        <p className="text-xs text-muted-foreground">PDF Document</p>
                                    </div>
                                </a>

                                <a href="/legal/PAN CARD .jpg" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors group">
                                    <div className="p-2 bg-primary/10 rounded-full mr-3 group-hover:bg-primary/20">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">PAN Card</p>
                                        <p className="text-xs text-muted-foreground">Image Document</p>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
