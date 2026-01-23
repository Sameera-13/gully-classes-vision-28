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
} from "lucide-react";

import aboutTeam from "@/assets/about-team.jpg";

const reports = [
  {
    year: "2023-24",
    title: "Annual Report 2023-24",
    highlights: [
      "15,000+ children educated",
      "25 learning centers operational",
      "5 new state expansions",
      "₹8.5 Cr funds utilized",
    ],
    downloadLink: "#",
  },
  {
    year: "2022-23",
    title: "Annual Report 2022-23",
    highlights: [
      "12,000+ children educated",
      "20 learning centers",
      "Digital learning program launched",
      "₹6.2 Cr funds utilized",
    ],
    downloadLink: "#",
  },
  {
    year: "2021-22",
    title: "Annual Report 2021-22",
    highlights: [
      "8,000+ children educated",
      "15 learning centers",
      "Pandemic response programs",
      "₹4.8 Cr funds utilized",
    ],
    downloadLink: "#",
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

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {reports.map((report, index) => (
              <motion.div
                key={report.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-6 text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <FileText className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-4">
                  {report.title}
                </h3>
                <ul className="text-sm text-muted-foreground space-y-2 mb-6">
                  {report.highlights.map((highlight) => (
                    <li key={highlight}>• {highlight}</li>
                  ))}
                </ul>
                <Button className="w-full btn-primary gap-2">
                  <Download className="w-4 h-4" />
                  Download PDF
                </Button>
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
