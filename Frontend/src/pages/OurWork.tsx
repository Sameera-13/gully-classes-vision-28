import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";

import educationGroup from "@/assets/education-group.jpg";
import womenEmpowerment from "@/assets/women-empowerment-new.jpg";
import animalWelfare from "@/assets/animal-welfare.jpg";
import beachCleanup from "@/assets/beach-cleanup.jpg";
import safaiYatraHome from "@/assets/safai-yatra-home.jpg";

import { programs } from "@/data/programsData";

const successStories = [
  {
    name: "Aarti Kumari",
    story:
      "From studying under a streetlight to becoming a software engineer. Aarti joined Gully Classes at age 8 and is now working at a leading tech company.",
    achievement: "Software Engineer",
  },
  {
    name: "Raju Singh",
    story:
      "Started as a student, now teaches at the same center. Raju completed his B.Ed with our scholarship and returned to give back.",
    achievement: "Teacher & Mentor",
  },
  {
    name: "Priya Sharma",
    story:
      "First in her family to graduate college. Priya's journey from a one-room home to a nursing degree inspires hundreds of children.",
    achievement: "Nursing Graduate",
  },
];

import { ProgramNavigation } from "@/components/ui/ProgramNavigation";

export default function OurWork() {
  return (
    <Layout>
      {/* Hero — 4-Photo Mosaic Collage */}
      <section className="relative w-full overflow-hidden" style={{ height: "420px" }}>
        {/* 2x2 photo grid */}
        <div className="grid grid-cols-4 w-full" style={{ height: "420px" }}>
          {[
            { src: educationGroup, label: "Education", pos: "object-center" },
            { src: womenEmpowerment, label: "Women Empowerment", pos: "object-center" },
            { src: animalWelfare, label: "Animal Welfare", pos: "object-center" },
            { src: safaiYatraHome, label: "Safai Yatra", pos: "object-center" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="relative overflow-hidden"
              style={{ height: "420px" }}
            >
              <img
                src={item.src}
                alt={item.label}
                className={`w-full h-full object-cover ${item.pos}`}
                style={{ height: "420px" }}
              />
              {/* per-cell dark tint */}
              <div className="absolute inset-0 bg-black/30" />
              {/* label badge */}
              <span className="absolute bottom-3 left-3 px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Global overlay + centred text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none"
        >
          <span className="inline-block px-4 py-1.5 bg-white/15 backdrop-blur-sm rounded-full text-sm font-semibold text-white mb-4">
            Programs &amp; Initiatives
          </span>
          <h1 className="text-5xl md:text-6xl font-bold font-display text-white mb-3 drop-shadow-lg">
            Our Work
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-xl leading-relaxed drop-shadow">
            Discover the comprehensive programs we run to create lasting impact in the lives of underprivileged children.
          </p>
        </motion.div>
      </section>

      <ProgramNavigation />


      {/* Programs Section */}
      <section className="section-padding bg-background">
        <div className="container-tight">
          <SectionTitle
            subtitle="What We Do"
            title="Our Areas of Impact"
            description="At Gully Classes Foundation, our work is driven by a simple belief — meaningful change happens when education, empowerment, compassion, and sustainability come together. We work across multiple social sectors to create long-term, community-led impact for those who need it the most."
          />

          <div className="space-y-12 md:space-y-16 mt-12">
            {programs.map((program, index) => (
              // @ts-expect-error
              <ProgramCard key={program.title} program={program} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section-padding section-gradient">
        <div className="container-tight">
          <SectionTitle
            subtitle="Impact Stories"
            title="Lives Transformed"
            description="Real stories of children whose lives have been changed through our programs."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {successStories.map((story, index) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-8 relative overflow-hidden group flex flex-col h-full"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -z-10 group-hover:bg-secondary/20 transition-colors" />
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mb-4">
                  {story.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-2">
                  {story.name}
                </h3>
                <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary-dark rounded-full text-sm font-medium mb-4 self-start">
                  {story.achievement}
                </span>
                <p className="text-muted-foreground flex-grow leading-relaxed">{story.story}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-hero">
        <div className="container-tight text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">
              Support Our Programs
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Your contribution helps us expand our reach and deepen our impact.
              Join us in creating opportunities for more children.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/donate">
                <Button className="btn-hero bg-primary text-white border-2 border-primary hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 gap-2 h-14 px-8 text-lg">
                  <Heart className="w-6 h-6 fill-white text-white group-hover:text-primary group-hover:fill-primary transition-colors" />
                  Donate Now
                </Button>
              </Link>
              <Link to="/get-involved">
                <Button
                  className="btn-hero bg-white text-primary border-2 border-white hover:bg-transparent hover:text-white transition-all duration-300 transform hover:scale-105 h-14 px-8 text-lg"
                >
                  Volunteer With Us
                  <ArrowRight className="w-6 h-6 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
