import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Handshake, Building, Users, Heart, ArrowRight, HeartHandshake } from "lucide-react";

import aboutTeam from "@/assets/core-team-new.jpg";
import connectForLogo from "@/assets/connect-for-logo.png";
import chezubaLogo from "@/assets/chezuba-logo.jpg";
import giveIndiaLogo from "@/assets/give-india-logo.jpg";
import hurmatLogo from "@/assets/hurmat-e-taleem-logo.jpg";
import riverCleanupLogo from "@/assets/river-cleanup-logo.png";
import unitedWayLogo from "@/assets/united_way_mumbai_logo.png";
import plasticfreeLogo from "@/assets/plasticfree.png";
import changeIsUsLogo from "@/assets/change-is-us-logo.jpg";
import mumbaiPloggersLogo from "@/assets/mumbai-ploggers-logo-white.png";

import bhumiLogo from "@/assets/bhumi-logo.png";
import shumeiLogo from "@/assets/Shumie-India.jpg";
import earthdayLogo from "@/assets/earthday.png";
import pehchanLogo from "@/assets/pehchan logo.jpeg";
import pankhLogo from "@/assets/pankh logo.jpeg";

import plasticFishermanLogo from "@/assets/plasticfisherman-logo.png";
import bmcLogo from "@/assets/bmc-logo.jpg";
import tataMumbaiMarathonLogo from "@/assets/tata-mumbai-marathon-logo.png";
import rjclgLogo from "@/assets/rj_clg_logo.png";
import kjSomaiyaLogo from "@/assets/Kj_somaiya_logo.png";
import iVolunteerLogo from "@/assets/i-volunteer-logo.png";
import fscLogo from "@/assets/FSC Logo.jpeg";
import prashantTuitionLogo from "@/assets/prashant tution classes.jpeg";
import swanLogo from "@/assets/swan logo.jpeg";
import robinHoodLogo from "@/assets/robin hood army.png";
import waghobaLogo from "@/assets/Waghoba_logo.jpeg";
import gullyClinicLogo from "@/assets/gully-clinic-logo.jpeg";
import hiranandaniLogo from "@/assets/Hiranandani_college.jpeg";
import vasundraLogo from "@/assets/Vasundra_logo.png";
import nssLogo from "@/assets/NSS_logo.png";
import maaFoundationLogo from "@/assets/maa-foundation-logo-white.png";
import twinLogo from "@/assets/twin-logo-white.png";


const partnerCategories = [
  {
    title: "NGO Partners",
    description:
      "Fellow organizations collaborating to amplify impact and share best practices.",
    partners: [
      { name: "Connect for", logo: connectForLogo },
      { name: "Mumbai Ploggers", logo: mumbaiPloggersLogo },
      { name: "Chezuba", logo: chezubaLogo },
      { name: "Give India", logo: giveIndiaLogo },
      { name: "Hurmat-e-Taleem Foundation", logo: hurmatLogo },
      { name: "United Way of Mumbai", logo: unitedWayLogo },
      { name: "TATA Mumbai Marathon", logo: tataMumbaiMarathonLogo },
      { name: "Bhumi", logo: bhumiLogo },
      { name: "Pehchan Foundation", logo: pehchanLogo },
      { name: "Pankh Foundation", logo: pankhLogo },
      { name: "iVolunteer", logo: iVolunteerLogo },
      { name: "Family Service Centre (FSC)", logo: fscLogo },
      { name: "Prashant Tuition Classes", logo: prashantTuitionLogo },
      { name: "SWAN", logo: swanLogo },
      { name: "Robin Hood Army", logo: robinHoodLogo },
      { name: "Waghoba Foundation", logo: waghobaLogo },
      { name: "Gully Clinic", logo: gullyClinicLogo },
      { name: "Vasundra", logo: vasundraLogo },
      { name: "National Service Scheme (NSS)", logo: nssLogo },
      { name: "Maa Foundation", logo: maaFoundationLogo },
      { name: "Twin", logo: twinLogo },
      { name: "Change is us", logo: changeIsUsLogo },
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
    title: "Institutional Partners",
    description:
      "Collaborating with academic and research institutions to foster innovation and sustainable development.",
    partners: [
      { name: "Ramniranjan Jhunjhunwala College (RJ College)", logo: rjclgLogo },
      { name: "K. J. Somaiya College", logo: kjSomaiyaLogo },
      { name: "Hiranandani College", logo: hiranandaniLogo },
    ],
  },
  {
    title: "Government Partners",
    description:
      "Collaborating with government bodies to align with national education initiatives.",
    partners: [
      { name: "Brihanmumbai Municipal Corporation", logo: bmcLogo },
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
      <section className="section-padding bg-background">
        <div className="container-tight">
          {partnerCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 last:mb-0"
            >
              <h3 className="text-xl md:text-2xl font-bold font-display text-foreground mb-2 text-center md:text-left">
                {category.title}
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl text-center md:text-left text-sm md:text-base mx-auto md:mx-0">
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
                    className="card-elevated p-4 md:p-6 flex flex-col items-center justify-center text-center group hover:border-primary/20"
                  >
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className={`h-16 w-auto object-contain partner-logo mb-4 ${partner.name === "Maa Foundation" ? "scale-[1.35]" : ""}`}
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
      <section className="section-padding section-gradient">
        <div className="container-tight">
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
      <section className="section-padding bg-gradient-hero">
        <div className="container-tight text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-6">
              Give Your Zakat
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Your Zakat can provide education, health, and a brighter future for those in need. Support our mission through your contributions.
            </p>
            <Link to="/zakat">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white border-none shadow-md hover:shadow-lg transition-all duration-300 gap-2 h-14 px-8 text-lg">
                <HeartHandshake className="w-5 h-5" />
                Donate Zakat
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
