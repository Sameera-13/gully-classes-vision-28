import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
  Target,
  Eye,
  Heart,
  Users,
  Star,
  Award,
  Lightbulb,
  Shield,
} from "lucide-react";

import aboutTeam from "@/assets/about-team.jpg";
import founder from "@/assets/abdul-munaf.jpg";
import majidKhan from "@/assets/majid-khan-cropped.png";
import miraSayyed from "@/assets/volunteer-mira-aligned.jpg";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "Every child deserves love, care, and opportunity to thrive.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "We maintain complete transparency in all our operations.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We believe in the power of community-driven change.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly evolve our methods for greater impact.",
  },
];

const timeline = [
  {
    year: "2017",
    title: "The Beginning",
    description:
      "Started with 15 children in a small room in Dharavi, Mumbai with a vision to provide quality education.",
  },
  {
    year: "2018",
    title: "First Learning Center",
    description:
      "Established our first proper learning center with dedicated classrooms and qualified teachers.",
  },
  {
    year: "2019",
    title: "Expanding Horizons",
    description:
      "Opened 5 new centers across Mumbai, reaching over 2,000 children annually.",
  },
  {
    year: "2021",
    title: "Digital Learning",
    description:
      "Launched digital learning programs during pandemic, ensuring continuous education.",
  },
  {
    year: "2023",
    title: "Pan-India Presence",
    description:
      "Expanded to 5 states with 25+ learning centers serving thousands of children.",
  },

];



export default function About() {
  return (
    <Layout>
      <PageHero
        title="Together, We Create Change"
        subtitle="About Us"
        description="We work with communities to provide education, health awareness, and opportunities for a better tomorrow."
        backgroundImage={aboutTeam}
      />

      {/* Mission & Vision */}
      <section className="section-padding bg-background">
        <div className="container-tight">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-elevated p-8 border-l-4 border-primary"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-display text-foreground mb-4">
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide free, quality education to underprivileged children in
                urban slums, empowering them with the knowledge, skills, and
                confidence needed to break the cycle of poverty and build a better
                future for themselves and their communities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="card-elevated p-8 border-l-4 border-secondary"
            >
              <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-secondary-dark" />
              </div>
              <h3 className="text-2xl font-bold font-display text-foreground mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                A world where every child, regardless of their socioeconomic
                background, has equal access to quality education and the
                opportunity to realize their full potential as productive members
                of society.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding section-gradient">
        <div className="container-tight">
          <SectionTitle
            subtitle="What We Stand For"
            title="Our Core Values"
            description="The principles that guide everything we do at Gully Classes Foundation."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-2xl flex items-center justify-center text-primary-foreground shadow-primary">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-background">
        <div className="container-tight">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-secondary/20 text-secondary-dark rounded-full text-sm font-semibold mb-4">
              Our Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
              Guiding the Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 justify-center max-w-4xl mx-auto">
            {/* Abdul Munaf Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-elevated p-8 text-center flex flex-col items-center h-full"
            >
              <div className="relative mb-6">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary shadow-lg mx-auto">
                  <img
                    src={founder}
                    alt="Abdul Munaf"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold font-display text-foreground mb-2">
                Abdul Munaf
              </h3>
              <p className="text-primary font-medium mb-4">Founder & Director</p>
              <blockquote className="text-muted-foreground text-sm italic mb-4 flex-grow">
                "Every child in the gullies of our cities carries dreams as big as
                the sky. Our job is simply to give them the tools to reach those
                dreams. Education is not charity—it's justice."
              </blockquote>
              <p className="text-muted-foreground text-sm">
                Abdul Munaf founded Gully Classes Foundation to transform
                educational barriers into bridges for children in urban slums.
              </p>
            </motion.div>

            {/* Majid Khan Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="card-elevated p-8 text-center flex flex-col items-center h-full"
            >
              <div className="relative mb-6">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary shadow-lg mx-auto">
                  <img
                    src={majidKhan}
                    alt="Majid Khan"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold font-display text-foreground mb-2">
                Majid Khan
              </h3>
              <p className="text-primary font-medium mb-4">Director</p>
              <blockquote className="text-muted-foreground text-sm italic mb-4 flex-grow">
                "Leadership is about empowering others to see their potential. We are building a foundation of strength, integrity, and compassion."
              </blockquote>
              <p className="text-muted-foreground text-sm">
                As a Director, Majid Khan brings strategic vision and operational excellence to ensure our initiatives reach their full potential.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding section-gradient">
        <div className="container-tight">
          <SectionTitle
            subtitle="Our Journey"
            title="Milestones"
            description="Key moments that have shaped our organization's growth and impact."
          />

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center gap-8 mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
              >
                {/* Year Badge */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold shadow-primary z-10">
                  <span className="text-xs">{item.year}</span>
                </div>

                {/* Content Card */}
                <div
                  className={`ml-20 md:ml-0 md:w-5/12 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                    }`}
                >
                  <div className="card-elevated p-6">
                    <h3 className="text-xl font-bold font-display text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </Layout>
  );
}
