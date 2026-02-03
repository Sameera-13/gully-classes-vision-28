import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import aboutTeam from "@/assets/about-team.jpg";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Finance() {
    const [selectedDoc, setSelectedDoc] = useState<{ title: string; type: string; url: string } | null>(null);

    const auditReports = [
        {
            title: "Audit Report 2024-25",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2024-25.pdf"
        },
        {
            title: "Audit Report 2023-24",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2023-24.pdf"
        },
        // Note: 2022-23 was not present in the user's list, skipping.
        {
            title: "Audit Report 2021-22",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2021-22.pdf"
        },
        {
            title: "Audit Report 2020-21",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2020-21.pdf"
        }
    ];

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
                        <p className="text-muted-foreground text-lg mb-12">
                            We are committed to full financial transparency. Our audited financial statements and annual returns are available for public review.
                        </p>

                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {auditReports.map((doc, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedDoc(doc)}
                                    className="flex items-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors group w-full text-left"
                                >
                                    <div className="p-2 bg-primary/10 rounded-full mr-3 group-hover:bg-primary/20">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-foreground">{doc.title}</p>
                                        <p className="text-xs text-muted-foreground">PDF Document</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Dialog open={!!selectedDoc} onOpenChange={(open) => !open && setSelectedDoc(null)}>
                <DialogContent className="max-w-4xl w-[95vw] h-[90vh] flex flex-col p-6">
                    <DialogHeader>
                        <DialogTitle>{selectedDoc?.title}</DialogTitle>
                    </DialogHeader>
                    <div className="flex-1 w-full h-full bg-muted/20 rounded-lg overflow-hidden border">
                        {selectedDoc && (
                            <iframe
                                src={selectedDoc.url}
                                className="w-full h-full"
                                title={selectedDoc.title}
                            />
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </Layout>
    );
}
