import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Handshake, Building, Users, Heart, ArrowRight } from "lucide-react";

import aboutTeam from "@/assets/about-team.jpg";
import firstsourceLogo from "@/assets/firstsource-logo.png";
import svatantraLogo from "@/assets/svatantra-housing-logo.png";
import futureGeneraliLogo from "@/assets/future-generali-logo.png";
import relianceLogo from "@/assets/reliance-logo-new.png";
import freePressJournalLogo from "@/assets/free-press-journal-logo.jpg";
import shemarooLogo from "@/assets/shemaroo-logo.jpg";
import lorealLogo from "@/assets/loreal-india-logo-v2.jpg";
import connectForLogo from "@/assets/connect-for-logo.png";
import chezubaLogo from "@/assets/chezuba-logo.jpg";
import giveIndiaLogo from "@/assets/give-india-logo.jpg";
import hurmatLogo from "@/assets/hurmat-e-taleem-logo.jpg";
import tajTheTreesLogo from "@/assets/taj-the-trees-logo.jpg";
import riverCleanupLogo from "@/assets/river-cleanup-logo.png";
import unitedWayLogo from "@/assets/united-way-mumbai-logo.png";
import plasticfreeLogo from "@/assets/plasticfree.png";

import bhumiLogo from "@/assets/bhumi-logo.png";
import shumeiLogo from "@/assets/shumei-logo.png";
import earthdayLogo from "@/assets/earthday.png";

import plasticFishermanLogo from "@/assets/plasticfisherman-logo.png";
import bmcLogo from "@/assets/bmc-logo.jpg";
import tataMumbaiMarathonLogo from "@/assets/tata-mumbai-marathon-logo.png";

const partnerCategories = [
  {
    title: "Corporate Partners",
    description:
      "Leading corporations supporting our mission through CSR initiatives and employee engagement programs.",
    partners: [
      { name: "Firstsource", logo: firstsourceLogo },
      { name: "Svatantra Housing & Finance", logo: svatantraLogo },
      { name: "Future Generali", logo: futureGeneraliLogo },
      { name: "Reliance", logo: relianceLogo },
      { name: "Taj The Trees Mumbai", logo: tajTheTreesLogo },
      { name: "Free Press Journal", logo: freePressJournalLogo },
      { name: "Shemaroo", logo: shemarooLogo },
      { name: "Loreal India", logo: lorealLogo },
    ],
  },
  {
    title: "NGO Partners",
    description:
      "Fellow organizations collaborating to amplify impact and share best practices.",
    partners: [
      { name: "Connect for", logo: connectForLogo },
      { name: "Chezuba", logo: chezubaLogo },
      { name: "Give India", logo: giveIndiaLogo },
      { name: "Hurmat-e-Taleem Foundation", logo: hurmatLogo },
      { name: "United Way of Mumbai", logo: unitedWayLogo },
      { name: "TATA Mumbai Marathon", logo: tataMumbaiMarathonLogo },
      { name: "Bhumi", logo: bhumiLogo },
    ],
  },
  {
    title: "International NGO Partners",
    description:
      "Global organizations collaborating to amplify impact and share best practices worldwide.",
    partners: [
      { name: "River Cleanup", logo: riverCleanupLogo },
      { name: "Plasticfree", logo: plasticfreeLogo },
      { name: "Earth Day", logo: earthdayLogo },
      { name: "Plastic Fisherman", logo: plasticFishermanLogo },
      { name: "Shumei India", logo: shumeiLogo },
    ],
  },
  {
    title: "Government Partners",
    description:
      "Collaborating with government bodies to align with national education initiatives.",
    partners: [
      { name: "Ministry of Education", logo: "" },
      { name: "State Education Boards", logo: "" },
      { name: "Brihanmumbai Municipal Corporation", logo: bmcLogo },
      { name: "Skill Development Council", logo: "" },
    ],
  },
];

const partnerBenefits = [
  {
    icon: Building,
    title: "CSR Compliance",
    description:
      "All donations are eligible for tax benefits under 80G. We provide complete documentation and impact reports.",
  },
  {
    icon: Users,
    title: "Employee Engagement",
    description:
      "Organize volunteering events, mentorship programs, and skill-sharing sessions for your team.",
  },
  {
    icon: Heart,
    title: "Brand Association",
    description:
      "Associate your brand with a cause that creates real, measurable impact in education.",
  },
  {
    icon: Handshake,
    title: "Flexible Partnership",
    description:
      "Choose from various partnership models - program sponsorship, center adoption, or scholarship funding.",
  },
];

export default function Partners() {
  return (
    <Layout>
      <PageHero
        title="Our Partners"
        subtitle="Together We Achieve More"
        description="We are grateful to our partners who share our vision and help us create lasting change in children's lives."
        backgroundImage={aboutTeam}
      />

      {/* Partner Categories */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {partnerCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 last:mb-0"
            >
              <h3 className="text-2xl font-bold font-display text-foreground mb-2">
                {category.title}
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl">
                {category.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {category.partners.map((partner, index) => (
                  <motion.div
                    key={partner.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="card-elevated p-6 flex flex-col items-center justify-center text-center group hover:border-primary/20"
                  >
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="h-16 w-auto object-contain partner-logo mb-4"
                      />
                    ) : (
                      <div className="h-16 w-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                        <Building className="w-8 h-8 text-primary" />
                      </div>
                    )}
                    <h4 className="font-semibold text-foreground">
                      {partner.name}
                    </h4>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Partnership Benefits"
            title="Why Partner With Us"
            description="Partnering with Gully Classes Foundation means more than just giving—it's investing in the future."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnerBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-6 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-primary">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Partner CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-6">
              Become a Partner
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join hands with us to make a difference. We offer flexible
              partnership options tailored to your organization's goals.
            </p>
            <Link to="/contact">
              <Button className="btn-secondary btn-hero gap-2">
                <Handshake className="w-5 h-5" />
                Contact Us to Partner
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
