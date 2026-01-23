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
  Leaf,
  PawPrint,
  HandHelping,
} from "lucide-react";

import educationProgram from "@/assets/education-program.jpg";
import educationGroup from "@/assets/education-group.jpg";
import communityProgram from "@/assets/community-program.jpg";
import animalWelfare from "@/assets/animal-welfare.jpg";
import beachCleanup from "@/assets/beach-cleanup.jpg";

const programs = [
  {
    icon: BookOpen,
    title: "Education Support Program",
    description: "", // Fallback
    image: educationGroup,
    content: (
      <div className="space-y-6">
        <p className="text-muted-foreground text-lg">
          At Gully Classes Foundation, our education initiative begins at the
          grassroots level. We conduct community surveys to identify children
          and youth who are either out of school or struggling to continue
          their education due to financial or social challenges.
        </p>

        <div className="space-y-3">
          <h4 className="text-xl font-bold text-foreground">
            Identifying Students in Need
          </h4>
          <p className="text-muted-foreground">
            During our surveys, we identify:
          </p>
          <ul className="space-y-2">
            {[
              "Students who have dropped out of school",
              "Students who have completed schooling but lack academic support",
              "Children who are unable to study due to financial difficulties",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <CheckCircle className="w-5 h-5 text-secondary-dark flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground italic">
            Once identified, we guide and support them to re-enter the
            education system and continue their learning journey.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-bold text-foreground">
            Our Learning Batches
          </h4>
          <div className="space-y-4">
            <div>
              <h5 className="font-semibold text-foreground text-lg">
                1. Primary Section
              </h5>
              <p className="text-muted-foreground">
                For young learners, we focus on building strong fundamentals,
                improving basic understanding, and creating interest in
                learning.
              </p>
            </div>
            <div>
              <h5 className="font-semibold text-foreground text-lg">
                2. Secondary Section
              </h5>
              <p className="text-muted-foreground">
                For higher-grade students, we provide subject-focused guidance
                to help them cope with academic pressure and improve
                performance.
              </p>
            </div>
            <div className="bg-secondary/10 p-5 rounded-lg border border-secondary/20 space-y-4">
              <h5 className="font-semibold text-foreground flex items-center gap-2 text-xl">
                <span>👉</span> New Initiative (2025): Afternoon Secondary
                Batches
              </h5>
              <p className="text-secondary-dark font-medium">
                From 2025, we have introduced afternoon batches for secondary
                students of Classes 7th, 8th, and 9th, ensuring better
                accessibility and consistent academic support during crucial
                learning years.
              </p>
              <p className="text-muted-foreground">
                Based on our continuous interaction and assessment, we observed
                that students face the most difficulties in specific subjects,
                which directly affects their overall academic performance.
                Therefore, our program mainly focuses on strengthening these
                core subjects where students commonly struggle.
              </p>

              <div className="space-y-2">
                <h6 className="font-semibold text-foreground">
                  The primary subjects we focus on include:
                </h6>
                <ul className="grid sm:grid-cols-1 gap-2">
                  {[
                    {
                      subject: "English",
                      focus: "reading, writing, and comprehension",
                    },
                    {
                      subject: "Mathematics",
                      focus: "concepts, calculations, and problem-solving",
                    },
                    {
                      subject: "Science",
                      focus: "understanding fundamentals and applications",
                    },
                    {
                      subject: "Marathi",
                      focus: "language skills and grammar",
                    },
                    {
                      subject: "Hindi",
                      focus: "communication and writing skills",
                    },
                  ].map((item) => (
                    <li
                      key={item.subject}
                      className="text-sm text-muted-foreground bg-white/50 p-2 rounded border border-secondary/10"
                    >
                      <strong className="text-secondary-dark">
                        {item.subject}
                      </strong>{" "}
                      – {item.focus}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-muted-foreground">
                To ensure quality learning and better understanding, we assign
                different teachers for different subjects, allowing students to
                learn from educators who specialize in their respective
                subjects. This approach helps improve concept clarity, builds
                confidence, and supports steady academic improvement.
              </p>
              <p className="text-secondary-dark font-medium italic">
                Through these afternoon batches, we aim to raise students’
                learning levels, reduce subject-related difficulties, and create
                a strong academic foundation for their future.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-xl font-bold text-foreground">Our Goal</h4>
          <p className="text-muted-foreground">
            Our primary goal is to bridge learning gaps, improve academic
            confidence, and ensure that financial challenges never become a
            barrier to education.
          </p>
        </div>
      </div>
    ),
    features: [],
  },
  {
    icon: Users,
    title: "Women Empowerment & Livelihood Support Program",
    description: "",
    image: communityProgram,
    content: (
      <div className="space-y-6">
        <p className="text-muted-foreground text-lg">
          At Gully Classes Foundation, our women empowerment initiatives focus
          on skill-building and income generation, enabling women to earn with
          dignity and become financially independent. We believe that practical
          skills create real opportunities and long-term self-reliance.
        </p>

        <div className="space-y-3">
          <h4 className="text-xl font-bold text-foreground">
            Skill Development for Income Generation
          </h4>
          <p className="text-muted-foreground">
            We help women develop hands-on, income-generating skills that they
            can use for self-employment and local work opportunities. Our
            training programs are designed to be practical, accessible, and
            sustainable.
          </p>
          <div className="bg-secondary/10 p-4 rounded-lg border border-secondary/20">
            <h5 className="font-semibold text-foreground mb-2">
              The skills we support include:
            </h5>
            <ul className="space-y-2">
              {[
                "Mehndi application for festive and event-based work",
                "Stitching and tailoring to create useful products",
                "Handmade craft work, encouraging creativity and productivity",
              ].map((item) => (
                <li key={item} className="flex gap-2 items-start">
                  <CheckCircle className="w-5 h-5 text-secondary-dark flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xl font-bold text-foreground">
            Festive & Community-Based Earning Opportunities
          </h4>
          <p className="text-muted-foreground">
            During festive seasons such as Diwali, we create earning
            opportunities for women by:
          </p>
          <ul className="space-y-2 pl-2">
            {[
              "Providing earthen lamps (diyas) for painting and decoration",
              "Paying women for each painted diya, supporting short-term income generation",
              "Encouraging creativity while ensuring fair compensation",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground italic text-sm">
            These initiatives help women earn during high-demand periods while
            showcasing their skills.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-xl font-bold text-foreground">
            Handmade Bags & Ration Distribution Initiative
          </h4>
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-muted-foreground mb-3">
              As part of our empowerment program, women are encouraged to
              handcraft reusable bags. These bags are:
            </p>
            <ul className="grid sm:grid-cols-1 gap-2">
              {[
                "Made by women from our skill development program",
                "Used by our foundation during ration distribution drives",
                "Paid on a per-bag basis, ensuring direct income for women",
              ].map((item) => (
                <li key={item} className="flex gap-2 items-center">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-secondary-dark font-medium mt-3 text-sm">
              This initiative supports both women’s livelihoods and
              environment-friendly practices, while promoting dignity through
              work.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xl font-bold text-foreground">
            Our Impact & Commitment
          </h4>
          <p className="text-muted-foreground">
            Through these initiatives, we aim to:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Create sustainable earning opportunities",
              "Encourage skill-based self-employment",
              "Support financial independence",
              "Promote dignity & community participation",
            ].map((item) => (
              <div
                key={item}
                className="bg-white shadow-sm p-3 rounded border border-gray-100 text-center"
              >
                <span className="text-sm font-medium text-foreground">
                  {item}
                </span>
              </div>
            ))}
          </div>
          <p className="text-lg font-display text-primary font-bold text-center mt-4">
            "When women earn, families grow stronger — and communities move
            forward."
          </p>
        </div>
      </div>
    ),
    features: [],
  },
  {
    icon: PawPrint,
    title: "Animal Welfare & Care",
    description: "",
    image: animalWelfare,
    content: (
      <div className="space-y-6">
        <div className="mb-2">
          <a
            href="https://www.gullystraycare.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 transform"
            aria-label="Visit Our Animal Care Website"
          >
            Visit Our Animal Care Website 🐾
            <PawPrint className="w-5 h-5 fill-current" />
          </a>
        </div>
        <p className="text-muted-foreground text-lg">
          At Gully Classes Foundation, our animal welfare initiative is focused
          exclusively on the care and support of dogs and cats. We are committed
          to reducing their suffering through consistent feeding, timely medical
          assistance, and responsible care.
        </p>

        <div className="space-y-3">
          <h4 className="text-xl font-bold text-foreground">
            Our work includes:
          </h4>
          <ul className="space-y-2">
            {[
              "Regular feeding of street dogs and cats, ensuring they receive basic nourishment",
              "Identifying injured or sick dogs and cats and providing immediate support",
              "Coordinating with animal caretakers and rescue teams",
              "Sending injured dogs and cats to veterinary hospitals for proper treatment and recovery",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-muted/50 p-4 rounded-lg border border-border">
          <p className="text-muted-foreground text-sm">
            <strong className="text-foreground">Note:</strong> Due to space
            limitations, we do not keep animals at our center. Instead, we focus
            on on-ground feeding efforts, rescue coordination, and medical
            assistance, ensuring animals receive care through veterinary
            hospitals and authorized caretakers.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-xl font-bold text-foreground">Our Aim</h4>
          <p className="text-muted-foreground">
            Through this initiative, we aim to promote humane treatment,
            compassion, and responsibility towards dogs and cats, creating a
            safer and kinder environment for them.
          </p>
        </div>
      </div>
    ),
    features: [],
  },
  {
    icon: Leaf,
    title: "Environment Protection & Beach Clean-Up Initiative",
    description: "",
    image: beachCleanup,
    content: (
      <div className="space-y-6">
        <p className="text-muted-foreground text-lg">
          At Gully Classes Foundation, we believe that protecting the
          environment begins with taking responsibility at the ground level. Our
          environmental efforts focus on keeping public spaces clean and
          spreading awareness about environmental cleanliness, especially
          through beach clean-up drives.
        </p>

        <p className="text-muted-foreground">
          We actively participate in beach clean-up activities, where our team
          and volunteers come together to remove plastic waste, garbage, and
          harmful materials from coastal areas. These efforts help in protecting
          marine life, public health, and natural beauty.
        </p>

        <div className="space-y-3">
          <h4 className="text-xl font-bold text-foreground">
            Our Environmental Activities Include:
          </h4>
          <ul className="grid sm:grid-cols-1 gap-2">
            {[
              "Regular beach clean-up drives",
              "Collection and segregation of plastic and non-biodegradable waste",
              "Encouraging volunteers and local people to maintain cleanliness",
              "Creating awareness about pollution and environmental responsibility",
            ].map((item) => (
              <li key={item} className="flex gap-2 items-start">
                <CheckCircle className="w-5 h-5 text-secondary-dark flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
          <p className="text-primary-dark font-medium italic text-center">
            "Our approach is simple — small actions create big impact. By
            keeping beaches clean, we aim to protect nature and inspire
            communities to adopt cleaner and more responsible habits."
          </p>
        </div>
      </div>
    ),
    features: [],
  },
  {
    icon: HandHelping,
    title: "Poverty Alleviation & Ration Support",
    description: "",
    image: communityProgram, // Using placeholder
    content: (
      <div className="space-y-6">
        <p className="text-muted-foreground text-lg">
          At Gully Classes Foundation, our poverty alleviation efforts focus on
          supporting underprivileged families by providing essential food
          supplies during times of need. We believe that access to basic
          necessities is crucial for a dignified and stable life.
        </p>

        <div className="space-y-3">
          <h4 className="text-xl font-bold text-foreground">
            Our work includes:
          </h4>
          <ul className="grid sm:grid-cols-1 gap-2">
            {[
              "Distribution of ration kits to underprivileged families",
              "Supporting households facing financial hardship",
              "Ensuring fair and respectful distribution of essential food items",
              "Reaching communities with immediate relief support",
            ].map((item) => (
              <li key={item} className="flex gap-2 items-center">
                <CheckCircle className="w-5 h-5 text-secondary-dark flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-secondary/10 p-4 rounded-lg border border-secondary/20">
          <p className="text-secondary-dark font-medium">
            Through ration distribution drives, we aim to reduce hunger, support
            daily survival needs, and provide relief to families during
            difficult times.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-xl font-bold text-foreground">Our Commitment</h4>
          <p className="text-muted-foreground">
            By addressing basic needs, we help families focus on education,
            health, and long-term stability. Our mission is to stand with
            communities and provide support, care, and hope when it is needed
            the most.
          </p>
        </div>
      </div>
    ),
    features: [],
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
            title="Our Areas of Impact"
            description="At Gully Classes Foundation, our work is driven by a simple belief — meaningful change happens when education, empowerment, compassion, and sustainability come together. We work across multiple social sectors to create long-term, community-led impact for those who need it the most."
          />

          <div className="space-y-16">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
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
                  {/* @ts-ignore - Dynamic content support */}
                  {program.content ? (
                    program.content
                  ) : (
                    <>
                      <p className="text-muted-foreground mb-6 text-lg">
                        {program.description}
                      </p>
                      <ul className="grid grid-cols-2 gap-3">
                        {program.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-secondary-dark flex-shrink-0" />
                            <span className="text-muted-foreground">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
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
