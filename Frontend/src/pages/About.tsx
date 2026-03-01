import { motion, useScroll, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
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
  MapPin,
  Sparkles,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";

import aboutTeam from "@/assets/about-team.jpg";
import classroomTeaching from "@/assets/classroom-teaching.jpg";
import founder from "@/assets/abdul-munaf.jpg";
import majidKhan from "@/assets/majid-khan-cropped.png";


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

// ─── Scroll-Based Milestone Story Component ────────────────────────────────
function MilestoneScrollStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const total = timeline.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress to milestone index
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (val) => {
      const idx = Math.min(Math.floor(val * total), total - 1);
      if (idx !== activeIndex) {
        setDirection(idx > activeIndex ? 1 : -1);
        setActiveIndex(idx);
      }
    });
    return unsubscribe;
  }, [scrollYProgress, activeIndex, total]);

  const goTo = useCallback((idx: number) => {
    if (idx < 0 || idx >= total) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  }, [activeIndex, total]);

  const item = timeline[activeIndex];

  const cardVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      y: dir > 0 ? 48 : -48,
      scale: 0.96,
    }),
    center: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: [0.32, 0.72, 0, 1] },
    },
    exit: (dir: number) => ({
      opacity: 0,
      y: dir > 0 ? -48 : 48,
      scale: 0.96,
      transition: { duration: 0.4, ease: [0.32, 0.72, 0, 1] },
    }),
  };

  return (
    <div
      ref={sectionRef}
      style={{ height: `${total * 30}vh` }}
      className="relative"
    >
      {/* Sticky Viewport */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Subtle parallax background blobs */}
        <motion.div
          animate={{ x: activeIndex * 8, y: activeIndex * -4 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 bg-primary/6 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{ x: activeIndex * -6, y: activeIndex * 6 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 bg-secondary/8 rounded-full blur-[80px]"
        />

        <div className="container-tight w-full flex flex-col items-center gap-4 px-4 md:px-8">

          {/* Progress bar + step counter */}
          <div className="w-full max-w-2xl flex items-center gap-4">
            <span className="text-xs font-semibold text-muted-foreground tabular-nums whitespace-nowrap">
              {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                animate={{ width: `${((activeIndex + 1) / total) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className="text-xs font-semibold text-primary tabular-nums whitespace-nowrap">
              {item.year}
            </span>
          </div>

          {/* Card */}
          <div className="w-full max-w-2xl relative">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
              >
                <div className="relative group">
                  {/* Soft glow behind card */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-secondary/20 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition duration-500" />

                  <div className="relative bg-white/85 backdrop-blur-md border border-white/40 rounded-2xl shadow-xl p-8 md:p-10">
                    {/* Icon + year pill row */}
                    <div className="flex items-center gap-4 mb-6">
                      <motion.div
                        key={`icon-${activeIndex}`}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.1, type: "spring", stiffness: 260 }}
                        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white shadow-lg shadow-primary/25 shrink-0"
                      >
                        <item.icon className="w-8 h-8" />
                      </motion.div>
                      <div>
                        <span className="px-2.5 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">
                          {item.year}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-bold font-display text-foreground mt-1">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav buttons + dot indicators */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous milestone"
              className="w-9 h-9 rounded-full border border-border bg-white/80 flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {timeline.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to milestone ${i + 1}`}
                  className="transition-all duration-300"
                >
                  <motion.div
                    animate={{
                      width: i === activeIndex ? 24 : 6,
                      backgroundColor: i === activeIndex ? "hsl(215 80% 45%)" : "hsl(210 30% 88%)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="h-1.5 rounded-full"
                  />
                </button>
              ))}
            </div>

            <button
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === total - 1}
              aria-label="Next milestone"
              className="w-9 h-9 rounded-full border border-border bg-white/80 flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-muted-foreground/60 mt-1 hidden md:block">
            Scroll to journey through · or use the arrows
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function About() {
  return (
    <Layout>
      {/* Hero Section — full bleed image */}
      <section className="relative w-full overflow-hidden" style={{ minHeight: "480px" }}>
        {/* Full background image */}
        <img
          src={classroomTeaching}
          alt="Gully Classes Foundation classroom"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />

        {/* Text over the image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 flex flex-col justify-center h-full px-8 md:px-16 py-20"
          style={{ minHeight: "480px" }}
        >
          <span className="inline-block px-4 py-1.5 bg-white/15 backdrop-blur-sm rounded-full text-sm font-semibold text-white mb-6 self-start">
            About Us
          </span>
          <h1 className="text-5xl md:text-6xl font-bold font-display text-white mb-4 max-w-lg">
            Together, We Create Change
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-md leading-relaxed">
            We work with communities to provide education, health awareness, and opportunities for a better tomorrow.
          </p>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-background overflow-hidden">
        <div className="container-tight">
          <div className="grid md:grid-cols-2 gap-8 relative">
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
                <div className="mt-6 flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all cursor-pointer">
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
                <div className="mt-6 flex items-center gap-1 text-secondary-dark font-semibold text-sm group-hover:gap-2 transition-all cursor-pointer">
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
                <h3 className="text-xl font-bold font-display text-foreground mb-3">{value.title}</h3>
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
                    <img src={founder} alt="Abdul Munaf" className="w-full h-full object-cover object-top scale-110 group-hover:scale-100 transition-transform duration-700" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white z-20">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground mb-2">Abdul Munaf</h3>
                <p className="text-primary font-semibold mb-6 uppercase tracking-wider text-sm">Founder & Director</p>
                <div className="relative mb-6">
                  <span className="absolute -top-4 -left-4 text-6xl text-primary/10 font-serif">"</span>
                  <blockquote className="text-muted-foreground text-base italic relative z-10 px-4">
                    Every child in the gullies of our cities carries dreams as big as the sky. Our job is simply to give them the tools to reach those dreams.
                  </blockquote>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mt-auto">
                  Abdul Munaf founded Gully Classes Foundation to transform educational barriers into bridges for children in urban slums.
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
                    <img src={majidKhan} alt="Majid Khan" className="w-full h-full object-cover object-top scale-110 group-hover:scale-100 transition-transform duration-700" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white z-20">
                    <Award className="w-5 h-5 fill-current" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground mb-2">Majid Khan</h3>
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

      {/* ── Milestones of Impact – Scroll Story ── */}
      <section className="section-gradient overflow-hidden">
        <div className="container-tight pt-16 pb-8">
          <SectionTitle
            subtitle="Our Journey"
            title="Milestones of Impact"
            description="Key moments that have shaped our organization's growth from a single room to a pan-India movement."
          />
        </div>
        <MilestoneScrollStory />
      </section>
    </Layout>
  );
}
