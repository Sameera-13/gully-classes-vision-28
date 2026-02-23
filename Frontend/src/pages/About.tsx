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
  Rocket,
  Building2,
  TrendingUp,
  Laptop,
  MapPin,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { useRef } from "react";
import { useScroll, useSpring } from "framer-motion";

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
    title: "Founded",
    icon: Rocket,
    color: "blue",
    description: "We began our journey in Mumbai by creating a small Facebook group called Help Other, with the vision of contributing positively to society."
  },
  {
    year: "2018",
    title: "Expanding Our Presence",
    icon: Users,
    color: "emerald",
    description: "Our idea reached Kota, Rajasthan, where more friends joined hands. Together, we formed a group dedicated to social work and community development."
  },
  {
    year: "2019",
    title: "Gully Classes Begins",
    icon: Sparkles,
    color: "purple",
    description: "After witnessing the challenges faced by school-going children and people living on the streets, we launched Gully Classes in Kota on 26th January 2020. Shortly after, our work expanded to Mumbai as well."
  },
  {
    year: "2020",
    title: "Community Transformation",
    icon: Building2,
    color: "orange",
    description: "We transformed a closed government school into a Library and Reading Room, later developed into a Community Resource Centre in Belima village, Nagaur district, Rajasthan."
  },
  {
    year: "2021",
    title: "Official Registration",
    icon: Shield,
    color: "blue",
    description: "In February 2021, Gully Classes Foundation was officially registered under Section 8 of the Companies Act, 2013, as a non-profit organization."
  },
  {
    year: "2021",
    title: "First Learning Centre",
    icon: Building2,
    color: "emerald",
    description: "After many struggles, we established our first rented learning centre, providing children with a safe and structured environment for regular education."
  },
  {
    year: "2021",
    title: "Women Empowerment",
    icon: Heart,
    color: "rose",
    description: "Post COVID-19, many girls and women faced financial hardship. To support them, we launched skill-development programs including Mehndi courses to help them become self-reliant."
  },
  {
    year: "2021",
    title: "Media Recognition",
    icon: Star,
    color: "purple",
    description: "Our work was first recognized nationally by Mid-Day. This media coverage helped amplify our mission and brought wider support."
  },
  {
    year: "2022",
    title: "Gully Stray Care",
    icon: Heart,
    color: "orange",
    description: "During the second wave of COVID-19, we started Gully Stray Care to help stray dogs, cats, cows, and other animals affected during the crisis."
  },
  {
    year: "2022",
    title: "International Collaboration",
    icon: MapPin,
    color: "blue",
    description: "Our impact reached beyond borders when a Belgium-based organization partnered with us for the Mithi River cleanup initiative in Mumbai."
  },
  {
    year: "2023",
    title: "Award & Appreciation",
    icon: Award,
    color: "rose",
    description: "We were honored with the Angels of Mumbai award by Free Press Journal for our contribution to education and social development."
  },
];



export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <Layout>
      <PageHero
        title="Together, We Create Change"
        subtitle="About Us"
        description="We work with communities to provide education, health awareness, and opportunities for a better tomorrow."
        backgroundImage={aboutTeam}
      />

      {/* Mission & Vision */}
      <section className="section-padding bg-background overflow-hidden">
        <div className="container-tight">
          <div className="grid md:grid-cols-2 gap-8 relative">
            {/* Decorative backgrounds - hidden on mobile for cleaner look */}
            <div className="hidden md:block absolute -top-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="hidden md:block absolute -bottom-24 -right-24 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-primary/5 rounded-3xl -rotate-2 group-hover:rotate-0 transition-transform duration-500" />
              <div className="relative card-elevated p-8 border-t-4 border-primary">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold font-display text-foreground mb-4 flex items-center gap-2">
                  Our Mission
                  <Sparkles className="w-5 h-5 text-primary/40" />
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  To provide free, quality education to underprivileged children in
                  urban slums, empowering them with the knowledge, skills, and
                  confidence needed to break the cycle of poverty.
                </p>
                <div className="mt-6 flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all cursor-pointer">
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-secondary/5 rounded-3xl rotate-2 group-hover:rotate-0 transition-transform duration-500" />
              <div className="relative card-elevated p-8 border-t-4 border-secondary">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-8 h-8 text-secondary-dark" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold font-display text-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  A world where every child, regardless of their socioeconomic
                  background, has equal access to quality education and the
                  opportunity to realize their full potential.
                </p>
                <div className="mt-6 flex items-center text-secondary-dark font-semibold text-sm group-hover:gap-2 transition-all cursor-pointer">
                  Our Impact <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding section-gradient relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -mr-48 -mt-48" />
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
                className="group p-6 rounded-2xl hover:bg-white/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10"
              >
                <div className="w-16 h-16 mb-6 bg-gradient-to-tr from-primary to-primary-light rounded-2xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-background relative overflow-hidden">
        <div className="container-tight">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-secondary/20 text-secondary-dark rounded-full text-sm font-semibold mb-4">
              Our Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
              Guiding the Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 justify-center max-w-5xl mx-auto">
            {/* Abdul Munaf Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-b from-primary/10 to-transparent rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative card-elevated p-8 text-center flex flex-col items-center h-full">
                <div className="relative mb-8 pt-4">
                  <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl mx-auto relative z-10">
                    <img
                      src={founder}
                      alt="Abdul Munaf"
                      className="w-full h-full object-cover object-top scale-110 group-hover:scale-100 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white z-20">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground mb-2">
                  Abdul Munaf
                </h3>
                <p className="text-primary font-semibold mb-6 uppercase tracking-wider text-sm">Founder & Director</p>
                <div className="relative mb-6">
                  <span className="absolute -top-4 -left-4 text-6xl text-primary/10 font-serif">"</span>
                  <blockquote className="text-muted-foreground text-base italic relative z-10 px-4">
                    Every child in the gullies of our cities carries dreams as big as
                    the sky. Our job is simply to give them the tools to reach those
                    dreams.
                  </blockquote>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mt-auto">
                  Abdul Munaf founded Gully Classes Foundation to transform
                  educational barriers into bridges for children in urban slums.
                </p>
              </div>
            </motion.div>

            {/* Majid Khan Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-b from-primary/10 to-transparent rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative card-elevated p-8 text-center flex flex-col items-center h-full">
                <div className="relative mb-8 pt-4">
                  <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl mx-auto relative z-10">
                    <img
                      src={majidKhan}
                      alt="Majid Khan"
                      className="w-full h-full object-cover object-top scale-110 group-hover:scale-100 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white z-20">
                    <Award className="w-5 h-5 fill-current" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground mb-2">
                  Majid Khan
                </h3>
                <p className="text-primary font-semibold mb-6 uppercase tracking-wider text-sm">Director</p>
                <div className="relative mb-6">
                  <span className="absolute -top-4 -left-4 text-6xl text-primary/10 font-serif">"</span>
                  <blockquote className="text-muted-foreground text-base italic relative z-10 px-4">
                    Leadership is about empowering others to see their potential. We are building a foundation of strength and compassion.
                  </blockquote>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mt-auto">
                  As a Director, Majid Khan brings strategic vision and operational excellence.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding section-gradient overflow-hidden" ref={containerRef}>
        <div className="container-tight">
          <SectionTitle
            subtitle="Our Journey"
            title="Milestones of Impact"
            description="Key moments that have shaped our organization's growth from a single room to a pan-India movement."
          />

          <div className="relative max-w-5xl mx-auto mt-20">
            {/* Timeline Line - Animated */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-muted md:-translate-x-1/2 rounded-full hidden md:block" />
            <motion.div
              style={{ scaleY }}
              className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary md:-translate-x-1/2 rounded-full origin-top hidden md:block z-10"
            />

            {/* Mobile line */}
            <div className="absolute left-4 top-0 bottom-0 w-1 bg-muted rounded-full md:hidden" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-12 mb-24 last:mb-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* Center Badge */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-10 h-10 md:w-16 md:h-16 rounded-full bg-white border-4 border-primary shadow-xl z-20 flex items-center justify-center group">
                  <div className={`w-8 h-8 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 ${item.color === 'blue' ? 'bg-blue-500/10' :
                    item.color === 'emerald' ? 'bg-emerald-500/10' :
                      item.color === 'purple' ? 'bg-purple-500/10' :
                        item.color === 'orange' ? 'bg-orange-500/10' :
                          'bg-rose-500/10'
                    }`}>
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  {/* Floating Year */}
                  <div className={`absolute top-full mt-2 font-black text-2xl text-primary/20 select-none hidden md:block ${index % 2 === 0 ? "-left-16" : "-right-16"
                    }`}>
                    {item.year}
                  </div>
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? "md:pl-16" : "md:pr-16"
                  }`}>
                  <div className="group relative">
                    <div className={`absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500`} />
                    <div className="relative bg-white/80 backdrop-blur-sm border border-white/20 p-6 md:p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4">
                        <span className="w-fit px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full">
                          {item.year}
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold font-display text-foreground">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-muted-foreground text-sm md:text-lg leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Empty space for the other side on desktop */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
