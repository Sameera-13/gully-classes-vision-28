import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Eye, Download, FileText, ShieldCheck } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";

// Recommendation: User should save the uploaded certificate image as coi-preview.png in assets
// For now, using a placeholder check or a conditional rendering
import coiPreview from "@/assets/certificate-incorporation-preview.png";

export default function Legal() {
    const [selectedDoc, setSelectedDoc] = useState<{ title: string; type: string; url: string; previewImage?: string } | null>(null);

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
                            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
                                {[
                                    { title: "Certificate of Incorporation", type: "pdf", url: "/legal/CERTIFICATE OF INCORPORATION.PDF", year: "GOVERNMENT OF INDIA", previewImage: coiPreview },
                                    { title: "12A Certificate", type: "pdf", url: "/legal/12A Gully Classes Foundation (1).pdf", year: "INCOME TAX DEPT" },
                                    { title: "80G Certificate", type: "pdf", url: "/legal/80G Gully Classes Foundation (1).pdf", year: "INCOME TAX DEPT" },
                                    { title: "CSR Certificate", type: "pdf", url: "/legal/CSR.pdf", year: "MCA COMPLIANT" },
                                    { title: "PAN Card", type: "image", url: "/legal/PAN CARD .jpg", year: "GOVERNMENT OF INDIA" },
                                    { title: "Darpan Certificate", type: "pdf", url: "/legal/Darpan_Certificate_GCF.pdf", year: "NITI AAYOG" },
                                    { title: "Licence", type: "pdf", url: "/legal/Licence_of_gcf.pdf", year: "OFFICIAL" },
                                ].map((doc, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group border border-gray-100"
                                    >
                                        {/* Stylized Document Thumbnail */}
                                        <div className="relative h-64 bg-white border-b overflow-hidden flex flex-col items-center pt-10">
                                            {doc.previewImage ? (
                                                <div className="relative w-full h-full flex flex-col items-center">
                                                    <div className="absolute top-0 left-0 right-0 flex justify-center z-20">
                                                        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-secondary/90 backdrop-blur-sm text-secondary-dark rounded-full text-[10px] font-bold shadow-sm">
                                                            <FileText className="w-3.5 h-3.5" />
                                                            {doc.year}
                                                        </div>
                                                    </div>
                                                    <div className="w-[85%] h-full bg-white rounded-sm shadow-xl border border-gray-100 overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500 flex flex-col mt-4">
                                                        <img
                                                            src={doc.previewImage}
                                                            alt={doc.title}
                                                            className="w-full h-full object-contain object-top"
                                                        />
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    {/* Mockup Header of Document */}
                                                    <div className="w-full flex flex-col items-center space-y-3 opacity-60 group-hover:opacity-100 transition-opacity mt-8">
                                                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                                            <ShieldCheck className="w-8 h-8 text-primary/40" />
                                                        </div>
                                                        <div className="h-2 w-3/4 bg-gray-100 rounded" />
                                                        <div className="h-2 w-1/2 bg-gray-100 rounded" />
                                                        <div className="mt-4 w-full border-t border-dashed border-gray-200" />
                                                        <div className="pt-2 flex flex-col items-center w-full">
                                                            <div className="h-1.5 w-full bg-gray-50 rounded mb-1" />
                                                            <div className="h-1.5 w-full bg-gray-50 rounded mb-1" />
                                                            <div className="h-1.5 w-3/4 bg-gray-50 rounded" />
                                                        </div>
                                                    </div>

                                                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-secondary text-secondary-dark rounded-full text-[10px] font-bold shadow-sm z-10">
                                                        <FileText className="w-3 h-3" />
                                                        {doc.year}
                                                    </div>
                                                </>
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
                                                    Read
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
