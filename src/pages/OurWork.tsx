import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Users,
  GraduationCap,
  Heart,
  Laptop,
  Palette,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import educationProgram from "@/assets/education-program.jpg";
import communityProgram from "@/assets/community-program.jpg";
import childDevelopment from "@/assets/child-development.jpg";

const programs = [
  {
    icon: BookOpen,
    title: "Primary Education",
    description:
      "Comprehensive curriculum-based education for children aged 5-14, covering core subjects with qualified teachers and modern teaching methods.",
    image: educationProgram,
    features: [
      "Age-appropriate curriculum",
      "Qualified teachers",
      "Regular assessments",
      "Parent engagement",
    ],
  },
  {
    icon: Laptop,
    title: "Digital Literacy",
    description:
      "Equipping children with essential computer skills and digital literacy to prepare them for the modern workforce.",
    image: childDevelopment,
    features: [
      "Basic computer skills",
      "Internet safety",
      "Coding introduction",
      "Digital creativity",
    ],
  },
  {
    icon: GraduationCap,
    title: "Scholarship Program",
    description:
      "Supporting bright students from our programs to pursue higher education through scholarships and mentorship.",
    image: educationProgram,
    features: [
      "Merit-based selection",
      "Full tuition support",
      "Career counseling",
      "Alumni network",
    ],
  },
  {
    icon: Palette,
    title: "Arts & Sports",
    description:
      "Nurturing creativity and physical well-being through art, music, dance, and sports programs.",
    image: childDevelopment,
    features: [
      "Visual arts",
      "Music & dance",
      "Team sports",
      "Annual competitions",
    ],
  },
  {
    icon: Users,
    title: "Community Development",
    description:
      "Empowering families and communities through awareness programs, skill development, and health initiatives.",
    image: communityProgram,
    features: [
      "Health awareness",
      "Women empowerment",
      "Livelihood training",
      "Environmental education",
    ],
  },
  {
    icon: Heart,
    title: "Child Welfare",
    description:
      "Ensuring the overall well-being of children through nutrition, healthcare, and emotional support programs.",
    image: childDevelopment,
    features: [
      "Mid-day meals",
      "Health check-ups",
      "Counseling services",
      "Safe learning spaces",
    ],
  },
];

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

export default function OurWork() {
  return (
    <Layout>
      <PageHero
        title="Our Work"
        subtitle="Programs & Initiatives"
        description="Discover the comprehensive programs we run to create lasting impact in the lives of underprivileged children."
        backgroundImage={educationProgram}
      />

      {/* Programs Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="What We Do"
            title="Our Programs"
            description="Comprehensive initiatives designed to address the educational and developmental needs of children."
          />

          <div className="space-y-16">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="rounded-2xl shadow-xl w-full"
                    />
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondary rounded-xl -z-10" />
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-primary mb-6">
                    <program.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold font-display text-foreground mb-4">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 text-lg">
                    {program.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-3">
                    {program.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-secondary-dark flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Impact Stories"
            title="Lives Transformed"
            description="Real stories of children whose lives have been changed through our programs."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-8 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -z-10 group-hover:bg-secondary/20 transition-colors" />
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mb-4">
                  {story.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-2">
                  {story.name}
                </h3>
                <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary-dark rounded-full text-sm font-medium mb-4">
                  {story.achievement}
                </span>
                <p className="text-muted-foreground">{story.story}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-6">
              Support Our Programs
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Your contribution helps us expand our reach and deepen our impact.
              Join us in creating opportunities for more children.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/donate">
                <Button className="btn-secondary btn-hero gap-2">
                  <Heart className="w-5 h-5" />
                  Donate Now
                </Button>
              </Link>
              <Link to="/get-involved">
                <Button
                  variant="outline"
                  className="btn-hero border-2 border-white text-white hover:bg-white hover:text-primary"
                >
                  Volunteer With Us
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
