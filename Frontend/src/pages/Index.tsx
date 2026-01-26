import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { InitiativeCard } from "@/components/ui/InitiativeCard";
import { PartnerCarousel } from "@/components/ui/PartnerCarousel";
import {
  Heart,
  Users,
  BookOpen,
  GraduationCap,
  Handshake,
  ArrowRight,
  Play,
  Quote,
  Star,
  Shield,
  Target,
  Lightbulb,
} from "lucide-react";

import heroBanner from "@/assets/hero-river-cleanup.jpg";
import aboutStudent from "@/assets/education-class.jpg";
import communityProgram from "@/assets/community-development-new.jpg";
import childDevelopment from "@/assets/child-development-new.jpg";

const initiatives = [
  {
    title: "Quality Education",
    description:
      "Providing free quality education to underprivileged children in urban slums, empowering them with knowledge and skills for a better future.",
    image: aboutStudent,
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    title: "Community Development",
    description:
      "Building stronger communities through skill development, health awareness, and sustainable livelihood programs for families.",
    image: communityProgram,
    icon: <Users className="w-6 h-6" />,
  },
  {
    title: "Child Development",
    description:
      "Nurturing young minds through holistic development programs including arts, sports, and emotional well-being support.",
    image: childDevelopment,
    icon: <GraduationCap className="w-6 h-6" />,
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Parent",
    quote:
      "Gully Classes has transformed my daughter's life. She now dreams of becoming a doctor, something I never thought possible.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Volunteer",
    quote:
      "Volunteering here has been the most rewarding experience. Seeing children's faces light up when they learn is priceless.",
    rating: 5,
  },
  {
    name: "Corporate Partner",
    role: "CSR Partner",
    quote:
      "Their transparency and impact reporting gives us confidence that our contributions are making a real difference.",
    rating: 5,
  },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src={heroBanner}
            alt="Children learning in classroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-primary/30" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute top-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="absolute bottom-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          />
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 py-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-semibold text-white mb-6">
                <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                Transforming Lives Through Education
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-display text-white mb-6 leading-tight"
            >
              Together, We Can
              <span className="block text-secondary">Build a Brighter Future</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-white/80 mb-8 max-w-2xl"
            >
              Gully Classes Foundation is a non-profit organization dedicated to improving lives through education, women empowerment, animal welfare, environmental action, and poverty relief.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/donate">
                <Button className="btn-hero bg-primary text-white border-2 border-primary hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-xl group gap-2">
                  <Heart className="w-5 h-5 fill-white text-white group-hover:text-primary group-hover:fill-primary transition-colors" />
                  Donate Now
                </Button>
              </Link>
              <Link to="/get-involved">
                <Button
                  className="btn-hero bg-primary text-white border-2 border-primary hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-xl group"
                >
                  Become a Partner
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Impact Counter Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Driving Positive Social Impact"
            title="Making a Difference Every Day"
            description="Delivering measurable change through education, women empowerment, animal welfare, environmental action, and poverty relief initiatives."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            <AnimatedCounter
              end={100000}
              suffix="+"
              label="Children Educated"
              icon={<BookOpen className="w-7 h-7" />}
            />
            <AnimatedCounter
              end={500}
              suffix="+"
              label="Active Volunteers"
              icon={<Users className="w-7 h-7" />}
            />
            <AnimatedCounter
              end={5}
              suffix="+"
              label="Learning Centers"
              icon={<GraduationCap className="w-7 h-7" />}
            />
            <AnimatedCounter
              end={50}
              suffix="+"
              label="Corporate Partners"
              icon={<Handshake className="w-7 h-7" />}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative z-10">
                <img
                  src={aboutStudent}
                  alt="Children learning"
                  className="rounded-2xl shadow-xl w-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary rounded-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-2xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-secondary/20 text-secondary-dark rounded-full text-sm font-semibold mb-4">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-foreground mb-6">
                Lighting the Path to
                <span className="text-primary"> Education</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Founded in 2015, Gully Classes Foundation started with a simple
                mission: to ensure every child, regardless of their background,
                has access to quality education. What began as a small initiative
                in one Mumbai slum has grown into a movement touching thousands of
                lives.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Our Mission</h4>
                    <p className="text-sm text-muted-foreground">
                      Quality education for all
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-5 h-5 text-secondary-dark" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Our Vision</h4>
                    <p className="text-sm text-muted-foreground">
                      Empowered communities
                    </p>
                  </div>
                </div>
              </div>
              <Link to="/about">
                <Button className="btn-primary gap-2">
                  Learn More About Us
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Initiatives Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Our Work"
            title="Key Initiatives"
            description="Explore our programs designed to create lasting impact in the communities we serve."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <InitiativeCard key={initiative.title} {...initiative} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/our-work">
              <Button variant="outline" className="btn-outline gap-2">
                View All Programs
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-6">
                Join Us in Creating Change
              </h2>
              <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                Your support can transform a child's life. Whether you donate,
                volunteer, or partner with us, every contribution counts.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/donate">
                  <Button className="btn-hero bg-primary text-white border-2 border-primary hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-xl group gap-2">
                    <Heart className="w-5 h-5 fill-white text-white group-hover:text-primary group-hover:fill-primary transition-colors" />
                    Donate Now
                  </Button>
                </Link>
                <Link to="/get-involved">
                  <Button
                    className="btn-hero bg-primary text-white border-2 border-primary hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-xl group"
                  >
                    Get Involved
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Trusted by Our Partners"
            title="Building meaningful change through strong collaborations."
            description="We proudly work with organizations that support education, child development, and community upliftment."
          />

          <PartnerCarousel />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Link to="/partners">
              <Button variant="outline" className="btn-outline gap-2">
                View All Partners
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Testimonials"
            title="Voices of Impact"
            description="Hear from the people whose lives have been touched by our work."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-8"
              >
                <Quote className="w-10 h-10 text-secondary mb-4" />
                <p className="text-muted-foreground mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-secondary text-secondary"
                    />
                  ))}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Shield, label: "100% Transparent", desc: "Full accountability" },
              { icon: Heart, label: "Tax Exempt", desc: "80G certified" },
              { icon: Users, label: "Community First", desc: "Grassroots approach" },
              { icon: Target, label: "Impact Driven", desc: "Measurable results" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground">{item.label}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
