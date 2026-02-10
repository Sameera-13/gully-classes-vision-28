import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import {
  Download,
  FileText,
  TrendingUp,
  Users,
  BookOpen,
  PieChart,
  Eye,
  BarChart3,
  BookText,
} from "lucide-react";

import aboutTeam from "@/assets/about-team.jpg";

const reports = [
  {
    year: "2023-24",
    title: "Annual Report 2023-24",
    description: "Detailed report of our impact reaching 15,000+ children and expansion to new locations.",
    downloadLink: "#",
    color: "bg-primary/5"
  },
  {
    year: "2022-23",
    title: "Annual Report 2022-23",
    description: "Milestones in our digital learning initiative and community development programs.",
    downloadLink: "#",
    color: "bg-secondary/5"
  },
  {
    year: "2021-22",
    title: "Annual Report 2021-22",
    description: "Our efforts in maintaining continuous education during challenging times.",
    downloadLink: "#",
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
    icon: BookOpen,
    metric: "15,000+",
    label: "Children Educated",
    growth: "+25% YoY",
  },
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

export default function AnnualReport() {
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
            subtitle="2023-24 Highlights"
            title="Year at a Glance"
            description="Key performance indicators showcasing our growth and impact."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* Download Reports */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Documents"
            title="Download Annual Reports"
            description="Access our detailed annual reports for complete transparency."
          />

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {reports.map((report, index) => (
              <motion.div
                key={report.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group border border-gray-100"
              >
                {/* Stylized Report Thumbnail */}
                <div className={`relative h-56 ${report.color} border-b overflow-hidden flex flex-col items-center pt-8 px-6`}>
                  <div className="w-full flex flex-col space-y-3 opacity-70 group-hover:opacity-100 transition-opacity">
                    <div className="flex justify-between items-start w-full">
                      <BookText className="w-8 h-8 text-primary/30" />
                      <div className="h-6 w-16 bg-white/80 rounded shadow-sm" />
                    </div>
                    <div className="h-4 w-3/4 bg-white/80 rounded" />
                    <div className="h-3 w-1/2 bg-white/60 rounded" />
                    <div className="mt-6 flex gap-2">
                      <div className="h-12 w-1/3 bg-white/40 rounded shadow-inner" />
                      <div className="h-12 w-2/3 bg-white/40 rounded shadow-inner" />
                    </div>
                    <div className="flex gap-2">
                      <div className="h-8 w-1/2 bg-white/30 rounded" />
                      <div className="h-8 w-1/2 bg-white/30 rounded" />
                    </div>
                  </div>

                  <div className="absolute top-4 left-4 bg-secondary text-secondary-dark px-3 py-1 rounded-full text-[10px] font-bold shadow-sm flex items-center gap-1.5 z-10">
                    <FileText className="w-3 h-3" />
                    {report.year}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow bg-white">
                  <h3 className="text-xl font-bold font-display text-foreground mb-3 leading-tight min-h-[56px] flex items-center">
                    {report.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                    {report.description}
                  </p>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-3 mt-auto">
                    <Button
                      variant="outline"
                      className="border-primary/30 text-primary-dark hover:bg-primary/5 rounded-xl gap-2 h-11"
                    >
                      <Eye className="w-4 h-4" />
                      Read
                    </Button>
                    <a href={report.downloadLink} className="block">
                      <Button className="w-full btn-secondary rounded-xl gap-2 h-11">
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
    </Layout>
  );
}
