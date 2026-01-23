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
import abdulMunaf from "@/assets/abdul-munaf.jpg";
import coFounder from "@/assets/co-founder.png";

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
    year: "2015",
    title: "The Beginning",
    description:
      "Started with 15 children in a small room in Dharavi, Mumbai with a vision to provide quality education.",
  },
  {
    year: "2017",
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
      "Expanded to 5 states with 25+ learning centers serving 15,000+ children.",
  },
];

export default function About() {
  return (
    <Layout>
      <PageHero
        title="About Us"
        subtitle="Our Story"
        description="Learn about our journey, mission, and the team dedicated to transforming lives through education."
        backgroundImage={aboutTeam}
      />

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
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
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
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

      {/* Founder Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={abdulMunaf}
                alt="Abdul Munaf - Founder"
                className="rounded-2xl shadow-xl w-full max-w-sm mx-auto object-cover aspect-[3/4]"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary rounded-2xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-secondary/20 text-secondary-dark rounded-full text-sm font-semibold mb-4">
                Founder's Message
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
                A Journey of Hope
              </h2>
              <blockquote className="text-lg text-muted-foreground italic mb-6 border-l-4 border-primary pl-6">
                "Every child in the gullies of our cities carries dreams as big as
                the sky. Our job is simply to give them the tools to reach those
                dreams. Education is not charity—it's justice."
              </blockquote>
              <p className="text-muted-foreground mb-4">
                Abdul Munaf founded Gully Classes Foundation after witnessing
                firsthand the educational barriers faced by children in urban
                slums. With a background in education and social work, he
                dedicated his life to creating a movement that would transform
                these barriers into bridges.
              </p>
              <p className="font-semibold text-foreground">Abdul Munaf</p>
              <p className="text-sm text-muted-foreground">
                Founder & Director
              </p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mt-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-2 relative"
            >
              <img
                src={coFounder}
                alt="Co-Founder"
                className="rounded-2xl shadow-xl w-full max-w-sm mx-auto object-cover aspect-[3/4]"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-2xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-1"
            >
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary-dark rounded-full text-sm font-semibold mb-4">
                Co-Founder
              </span>
              <h2 className="text-3xl md:text-3xl font-bold font-display text-foreground mb-4">
                Driving Impact Together
              </h2>
              <blockquote className="text-lg text-muted-foreground italic mb-6 border-l-4 border-secondary pl-6">
                "We believe that real change happens when we empower communities to lead. Our vision is to create a sustainable ecosystem of support."
              </blockquote>
              <p className="font-semibold text-foreground">Co-Founder Name</p>
              <p className="text-sm text-muted-foreground">
                Co-Founder & Director
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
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

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Our Team"
            title="Meet the People Behind the Mission"
            description="Dedicated individuals working tirelessly to create lasting change."
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden"
          >
            <img
              src={aboutTeam}
              alt="Our Team"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end">
              <div className="p-8 text-white">
                <h3 className="text-2xl font-bold font-display mb-2">
                  A Family Committed to Change
                </h3>
                <p className="text-white/80 max-w-2xl">
                  Our team of 100+ dedicated staff and 500+ volunteers work
                  together across 25 learning centers to ensure every child
                  receives the education they deserve.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
