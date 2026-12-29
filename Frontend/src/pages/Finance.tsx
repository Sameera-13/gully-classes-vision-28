import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Eye, Download, FileText } from "lucide-react";
import { motion } from "framer-motion";
import audit2020_21 from "@/assets/Audited-report-2020-21.png";
import audit2021_22 from "@/assets/Audited-report-2021-22.png";
import audit2022_23 from "@/assets/Audited-report-2022-23.png";
import audit2023_24 from "@/assets/Audited-report-2023-24.png";
import audit2024_25 from "@/assets/Audited-report-2024-25.png";
import audit2025_26 from "@/assets/Audited-report-2025-26.png";
import { FinancialOverview } from "@/components/finance/FinancialOverview";


export default function Finance() {
    const [selectedDoc, setSelectedDoc] = useState<{ title: string; type: string; url: string; previewImage?: string } | null>(null);

    const auditReports = [
        {
            title: "Audit Report 2025-26",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2025-26.pdf",
            previewImage: audit2025_26
        },
        {
            title: "Audit Report 2024-25",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2024-25.pdf",
            previewImage: audit2024_25
        },
        {
            title: "Audit Report 2023-24",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2023-24.pdf",
            previewImage: audit2023_24
        },
        {
            title: "Audit Report 2022-23",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2022-23.pdf",
            previewImage: audit2022_23
        },
        {
            title: "Audit Report 2021-22",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2021-22.pdf",
            previewImage: audit2021_22
        },
        {
            title: "Audit Report 2020-21",
            type: "pdf",
            url: "/legal/GCF_Audit_Report_2020-21.pdf",
            previewImage: audit2020_21
        }
    ];

    return (
        <Layout>
            <PageHero
                title="Financials"
                subtitle="Financial Information"
                description="Our financial reports and statements."
            />
            <section className="py-12 bg-background">
                <div className="container mx-auto px-4">
                    <FinancialOverview />
                    <div id="audit-reports" className="max-w-4xl mx-auto text-center mt-20">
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
                                    {/* Professional Document Preview */}
                                    <div className="relative h-80 bg-white border-b overflow-hidden flex items-center justify-center p-6">
                                        {doc.previewImage ? (
                                            <img
                                                src={doc.previewImage}
                                                alt={doc.title}
                                                className="w-full h-full object-contain transform group-hover:scale-[1.02] transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="flex flex-col items-center justify-center text-muted-foreground/20">
                                                <FileText className="w-20 h-20 mb-4 stroke-[1]" />
                                                <div className="px-3 py-1 bg-muted rounded-md text-[10px] font-bold tracking-widest uppercase">
                                                    Audit Report
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 flex flex-col flex-grow bg-white">
                                        <h3 className="text-xl font-bold font-display text-foreground mb-3 leading-tight min-h-[56px] flex items-center">
                                            {doc.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                                            Official {doc.title} for Gully Classes Foundation registration and compliance.
                                        </p>

                                        {/* Actions */}
                                        <div className="grid grid-cols-2 gap-3 mt-auto">
                                            <Button
                                                variant="outline"
                                                onClick={() => setSelectedDoc(doc)}
                                                className="border-primary/30 text-primary-dark hover:bg-primary/5 rounded-xl gap-2 h-11 transition-all"
                                            >
                                                <Eye className="w-4 h-4" />
                                                View
                                            </Button>
                                            <a
                                                href={doc.url}
                                                download={doc.title}
                                                className="block"
                                            >
                                                <Button
                                                    className="w-full btn-secondary rounded-xl gap-2 h-11 shadow-sm active:scale-95 transition-all"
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
                        {selectedDoc?.type === 'pdf' ? (
                            <iframe
                                src={selectedDoc.url}
                                className="w-full h-full"
                                title={selectedDoc.title}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center p-4">
                                <img
                                    src={selectedDoc?.previewImage || selectedDoc?.url}
                                    alt={selectedDoc?.title}
                                    className="max-w-full max-h-full object-contain"
                                />
                            </div>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </Layout>
    );
}
