import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Download,
  FileText,
  TrendingUp,
  PieChart,
  Eye,
  Users
} from "lucide-react";

import aboutTeam from "@/assets/core-team-new.jpg";
import annual2024_25 from "@/assets/Annual-Report-2024-25.png";
import annual2023_24 from "@/assets/Annual-Report-2023-24.png";

export default function AnnualReport() {
  const [selectedDoc, setSelectedDoc] = useState<{ title: string; type: string; url: string; previewImage?: string } | null>(null);

  const reports = [
    {
      year: "2024-25",
      title: "Annual Report 2024-25",
      description: "Our latest impact report detailing milestones, expansion, and financial summaries for the year.",
      url: "/legal/Annual_Report_2024-25.pdf",
      previewImage: annual2024_25,
      color: "bg-primary/5"
    },
    {
      year: "2023-24",
      title: "Annual Report 2023-24",
      description: "Detailed report of our impact and expansion to new locations.",
      url: "/legal/Annual_Report_2023-24.pdf",
      previewImage: annual2023_24,
      color: "bg-primary/5"
    },
    {
      year: "2022-23",
      title: "Annual Report 2022-23",
      description: "Milestones in our digital learning initiative and community development programs.",
      url: "/legal/GCF_Audit_Report_2022-23.pdf",
      previewImage: "",
      color: "bg-secondary/5"
    },
    {
      year: "2021-22",
      title: "Annual Report 2021-22",
      description: "Our efforts in maintaining continuous education during challenging times.",
      url: "/legal/GCF_Audit_Report_2021-22.pdf",
      previewImage: "",
      color: "bg-accent/5"
    },
  ];

  const fundAllocation = [
    { category: "Education Programs", percentage: 65, color: "bg-primary" },
    { category: "Infrastructure", percentage: 15, color: "bg-secondary" },
    { category: "Staff & Training", percentage: 12, color: "bg-accent" },
    { category: "Administration", percentage: 8, color: "bg-muted" },
  ];

  const impactMetrics = [
    {
      icon: Users,
      metric: "500+",
      label: "Active Volunteers",
      growth: "+40% YoY",
    },
    {
      icon: TrendingUp,
      metric: "92%",
      label: "Retention Rate",
      growth: "+5% YoY",
    },
    {
      icon: PieChart,
      metric: "85%",
      label: "Program Efficiency",
      growth: "+3% YoY",
    },
  ];

  return (
    <Layout>
      <PageHero
        title="Annual Reports"
        subtitle="Transparency & Accountability"
        description="We believe in complete transparency. Explore our annual reports to see how your contributions create impact."
        backgroundImage={aboutTeam}
      />

      {/* Impact Metrics */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Recent Highlights"
            title="Year at a Glance"
            description="Key performance indicators showcasing our growth and impact."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {impactMetrics.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-6 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-primary">
                  <item.icon className="w-7 h-7" />
                </div>
                <div className="text-3xl font-bold text-primary font-display mb-1">
                  {item.metric}
                </div>
                <p className="text-muted-foreground mb-2">{item.label}</p>
                <span className="inline-block px-2 py-1 bg-secondary/20 text-secondary-dark text-xs font-semibold rounded-full">
                  {item.growth}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Reports Section - Finance Like Format */}
      <section className="py-20 bg-background border-t">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Documents"
            title="Download Annual Reports"
            description="Access our detailed annual reports for complete transparency."
          />

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {reports.map((doc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group border border-gray-100 text-left"
              >
                {/* Professional Document Preview Container */}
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
                        Annual Report
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Area */}
                <div className="p-6 flex flex-col flex-grow bg-white">
                  <h3 className="text-xl font-bold font-display text-foreground mb-3 leading-tight min-h-[56px] flex items-center">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                    {doc.description}
                  </p>

                  {/* Actions Grid */}
                  <div className="grid grid-cols-2 gap-3 mt-auto">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedDoc({ ...doc, type: 'pdf' })}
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
      </section>

      {/* Fund Allocation */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Financial Transparency"
            title="How We Use Your Funds"
            description="A breakdown of how every rupee is utilized to maximize impact."
          />

          <div className="max-w-3xl mx-auto">
            <div className="card-elevated p-8">
              {/* Visual Bar */}
              <div className="h-8 rounded-full overflow-hidden flex mb-8">
                {fundAllocation.map((item) => (
                  <div
                    key={item.category}
                    className={`${item.color} first:rounded-l-full last:rounded-r-full`}
                    style={{ width: `${item.percentage}%` }}
                  />
                ))}
              </div>

              {/* Legend */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {fundAllocation.map((item) => (
                  <div key={item.category} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${item.color}`} />
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.percentage}%
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center text-muted-foreground mt-6"
            >
              <strong>92%</strong> of all funds go directly to programs and
              beneficiaries
            </motion.p>
          </div>
        </div>
      </section>

      {/* Audit & Compliance */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-elevated p-8 text-center"
            >
              <h3 className="text-2xl font-bold font-display text-foreground mb-4">
                Audit & Compliance
              </h3>
              <p className="text-muted-foreground mb-6">
                Our accounts are audited annually by certified chartered
                accountants. We are registered under Section 12A of the Income
                Tax Act and have valid 80G certification.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="px-4 py-2 bg-primary/10 rounded-lg">
                  <span className="font-semibold text-primary">80G Certified</span>
                </div>
                <div className="px-4 py-2 bg-primary/10 rounded-lg">
                  <span className="font-semibold text-primary">FCRA Registered</span>
                </div>
                <div className="px-4 py-2 bg-primary/10 rounded-lg">
                  <span className="font-semibold text-primary">CSR Compliant</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Document Viewer Modal (Dialog) */}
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
