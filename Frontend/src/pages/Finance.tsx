import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Eye, Download, FileText, ClipboardCheck, Scale } from "lucide-react";
import { motion } from "framer-motion";
import aboutTeam from "@/assets/about-team.jpg";

export default function Finance() {
    const [selectedDoc, setSelectedDoc] = useState<{ title: string; type: string; url: string } | null>(null);

    const auditReports = [
        {
            title: "Audit Report 2024-25",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2024-25.pdf",
            year: "Audited",
            color: "bg-blue-50/50"
        },
        {
            title: "Audit Report 2023-24",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2023-24.pdf",
            year: "Audited",
            color: "bg-slate-50/50"
        },
        {
            title: "Audit Report 2021-22",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2021-22.pdf",
            year: "Audited",
            color: "bg-blue-50/50"
        },
        {
            title: "Audit Report 2020-21",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2020-21.pdf",
            year: "Audited",
            color: "bg-slate-50/50"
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

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
                            {auditReports.map((doc, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group border border-gray-100 text-left"
                                >
                                    {/* Stylized Audit Document Thumbnail */}
                                    <div className={`relative h-56 ${doc.color} border-b overflow-hidden flex flex-col items-center pt-8 px-6`}>
                                        <div className="w-full flex flex-col space-y-3 opacity-60 group-hover:opacity-100 transition-opacity">
                                            <div className="flex justify-between items-center w-full mb-2">
                                                <ClipboardCheck className="w-8 h-8 text-primary/30" />
                                                <div className="h-10 w-10 border-2 border-primary/20 rounded-full flex items-center justify-center">
                                                    <Scale className="w-5 h-5 text-primary/20" />
                                                </div>
                                            </div>
                                            <div className="h-2 w-full bg-gray-200/50 rounded" />
                                            <div className="h-2 w-3/4 bg-gray-200/50 rounded" />
                                            <div className="mt-4 w-full border-t border-gray-100" />
                                            <div className="pt-2 grid grid-cols-2 gap-2 w-full">
                                                <div className="h-1.5 w-full bg-gray-100/50 rounded" />
                                                <div className="h-1.5 w-full bg-gray-100/50 rounded" />
                                                <div className="h-1.5 w-full bg-gray-100/50 rounded" />
                                                <div className="h-1.5 w-full bg-gray-100/50 rounded" />
                                            </div>
                                            <div className="mt-4 flex justify-end w-full pr-4">
                                                <div className="h-8 w-8 bg-primary/5 rounded border border-primary/10 rotate-12" />
                                            </div>
                                        </div>

                                        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-secondary text-secondary-dark rounded-full text-[10px] font-bold shadow-sm z-10">
                                            <FileText className="w-3 h-3" />
                                            {doc.year}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 flex flex-col flex-grow bg-white">
                                        <h3 className="text-xl font-bold font-display text-foreground mb-3 leading-tight min-h-[56px] flex items-center">
                                            {doc.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                                            Full audited financial statements providing complete transparency of our operations.
                                        </p>

                                        {/* Actions */}
                                        <div className="grid grid-cols-2 gap-3 mt-auto">
                                            <Button
                                                variant="outline"
                                                onClick={() => setSelectedDoc(doc)}
                                                className="border-primary/30 text-primary-dark hover:bg-primary/5 rounded-xl gap-2 h-11"
                                            >
                                                <Eye className="w-4 h-4" />
                                                Read
                                            </Button>
                                            <a
                                                href={doc.url}
                                                download={doc.title}
                                                className="block"
                                            >
                                                <Button
                                                    className="w-full btn-secondary rounded-xl gap-2 h-11"
                                                >
                                                    <Download className="w-4 h-4" />
                                                    Download
                                                </Button>
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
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
