import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  X,
  HelpCircle,
  BookOpen,
  Users,
  Briefcase,
  CalendarHeart,
  HeartHandshake,
  Waves,
  Building2,
  Gift,
  Sparkles,
  PawPrint,
  Phone,
  ArrowRight,
  MessageCircleQuestion,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  title: string;
  icon: typeof HelpCircle;
  items: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    id: "about",
    title: "About Gully Classes Foundation",
    icon: HelpCircle,
    items: [
      {
        id: "q1",
        question: "What is Gully Classes Foundation?",
        answer:
          "Gully Classes Foundation (GCF) is a registered Section 8 non-profit organisation based in Mumbai, Maharashtra. Founded in 2017, GCF works to improve lives through free quality education and grassroots community development initiatives.",
      },
      {
        id: "q2",
        question: "What is the main mission of Gully Classes Foundation?",
        answer:
          "Our mission is to ensure every child, regardless of background, has access to quality education, while building stronger and more empowered communities across urban settlements.",
      },
      {
        id: "q3",
        question: "What activities and initiatives does GCF organise?",
        answer:
          "GCF organises quality education programmes, child development activities (including arts, sports, and mentorship), women empowerment and skill-development efforts, environmental clean-up drives (such as beach and river clean-ups), animal welfare initiatives, and poverty relief support including ration and community meal drives.",
      },
      {
        id: "q-80g",
        question: "Is Gully Classes Foundation eligible for tax exemption under Section 80G?",
        answer:
          "Gully Classes Foundation's eligibility for Section 80G tax exemption depends on its applicable approval status. Please contact our team to confirm the current registration and tax exemption details.",
      },
    ],
  },
  {
    id: "education",
    title: "Education and Students",
    icon: BookOpen,
    items: [
      {
        id: "q4",
        question: "Who can join GCF's educational programmes?",
        answer:
          "Our educational programmes are designed for underprivileged children in the communities we serve, including areas in Mumbai such as Ghatkopar West (Azad Nagar and Jagruti Nagar). For details about current centres and programme availability, please contact our team directly.",
      },
      {
        id: "q5",
        question: "How can parents enrol their children in Gully Classes?",
        answer:
          "Parents and guardians interested in enrolling a child can reach out to our team through the Contact Us page, call us at +91 93232 63322, or email info@gcfindia.in. You can also visit our Ghatkopar West centre to speak with our team about active learning sessions.",
      },
    ],
  },
  {
    id: "volunteering",
    title: "Volunteering",
    icon: Users,
    items: [
      {
        id: "q6",
        question: "How can I become a volunteer at GCF?",
        answer:
          "You can apply by filling out the volunteer form on our Get Involved / Volunteer page. Share your details and area of interest, and our team will connect with you regarding upcoming opportunities.",
      },
      {
        id: "q7",
        question: "Who can volunteer with Gully Classes Foundation?",
        answer:
          "Students, working professionals, educators, community members, and corporate teams who are passionate about social impact are welcome to apply to volunteer. Specific roles may depend on the type of activity and current programme needs.",
      },
      {
        id: "q8",
        question: "What kind of activities can volunteers participate in?",
        answer:
          "Volunteers can assist as teachers (subjects such as English, Math, Science, or life skills), support corporate workshops and mentorship sessions, help organise events and awareness campaigns, or join community and environmental drives.",
      },
    ],
  },
  {
    id: "internships",
    title: "Internships and Projects",
    icon: Briefcase,
    items: [
      {
        id: "q9",
        question: "Does GCF offer internship opportunities?",
        answer:
          "Yes, GCF offers internship opportunities in areas such as Community Outreach, Education Programmes, and Non-Profit Management. Interns gain hands-on experience working alongside our team on real community initiatives.",
      },
      {
        id: "q10",
        question: "How can I apply for an internship?",
        answer:
          "Visit the Internship page on our website and complete the online application form with your contact details, college name, preferred role, and a brief cover letter. Our team reviews applications and reaches out to shortlisted candidates.",
      },
      {
        id: "q11",
        question: "Can college students complete academic or research projects with GCF?",
        answer:
          "College students interested in academic projects, fieldwork, or research collaborations can contact us through the Contact Us page or email info@gcfindia.in with their project proposal and timeline. Our team will review feasibility based on ongoing programmes.",
      },
    ],
  },
  {
    id: "events",
    title: "Events and Community Support",
    icon: CalendarHeart,
    items: [
      {
        id: "q12",
        question: "How can I participate in GCF events and activities?",
        answer:
          "Follow our Blog and social media channels for announcements on upcoming drives, workshops, and community events. You can also register your interest on our Volunteer page or contact our team directly to join an upcoming activity.",
      },
      {
        id: "q13",
        question: "How can I support or contribute to Gully Classes Foundation?",
        answer:
          "You can support GCF by volunteering your time, contributing online through our Donate, Zakat, or Sadqah pages, partnering with us, or spreading awareness about our work. GCF holds valid 12A registration and 80G certification.",
      },
      {
        id: "q14",
        question: "Does GCF collaborate with colleges, companies and other organisations?",
        answer:
          "Yes. GCF actively partners with corporate teams (including CSR initiatives and employee volunteering), educational institutions, and fellow non-profit organisations. Visit our Partners page or reach out via our Contact Us page to discuss a collaboration.",
      },
    ],
  },
  {
    id: "donations",
    title: "Donations and Contributions",
    icon: HeartHandshake,
    items: [
      {
        id: "q-donate-how",
        question: "How can I donate to Gully Classes Foundation?",
        answer:
          "You can contribute securely online through the Donate page on our website. For any specific contribution queries or official documentation, please reach out to our team via the Contact Us page or email info@gcfindia.in. GCF holds valid 12A registration and 80G certification.",
      },
      {
        id: "q-donate-zakat",
        question: "Can I contribute through Zakat or Sadaqah?",
        answer:
          "Yes, our website offers dedicated Zakat and Sadaqah contribution pages for donors who wish to support our education and community welfare initiatives. Donors who require specific religious verification regarding Zakat eligibility are encouraged to consult their own scholar or contact our team directly for details on how funds are used.",
      },
      {
        id: "q-donate-items",
        question: "How can I donate educational materials, clothes, books or other essential items?",
        answer:
          "In-kind contributions such as books, stationery, educational materials, clothes, or essential supplies are coordinated directly with our team based on current community needs. Please contact us at +91 93232 63322 or info@gcfindia.in before dropping off items.",
      },
    ],
  },
  {
    id: "cleanup",
    title: "Cleanup Activities",
    icon: Waves,
    items: [
      {
        id: "q-cleanup-drives",
        question: "Does GCF organise beach clean-up drives and environmental activities?",
        answer:
          "Yes. GCF organises beach, river, and community clean-up drives across Mumbai, including Mithi river clean-ups and the Safai Yatra environmental movement, to promote cleaner public spaces and environmental awareness.",
      },
      {
        id: "q-cleanup-join",
        question: "How can I participate in a cleanliness drive?",
        answer:
          "Individuals and groups can register through our Safai Yatra or Volunteer pages, or follow our Blog and social media channels for upcoming clean-up schedules. For group or college participation, you can also contact our team directly.",
      },
    ],
  },
  {
    id: "csr",
    title: "CSR Activities",
    icon: Building2,
    items: [
      {
        id: "q-csr-activities",
        question: "Does GCF organise CSR activities and collaborate with companies?",
        answer:
          "Yes. GCF collaborates with corporate organisations on CSR initiatives, employee volunteering, mentorship sessions, skill-sharing workshops, and environmental or community drives aligned with our mission.",
      },
      {
        id: "q-csr-partner",
        question: "How can companies partner with GCF for CSR projects?",
        answer:
          "Companies interested in CSR partnerships or corporate volunteering can explore our Partners page and reach out via the Contact Us page or email info@gcfindia.in with their areas of interest so our team can share relevant collaboration opportunities.",
      },
      {
        id: "q-csr-volunteering",
        question: "Can corporate employees volunteer in educational and community CSR projects?",
        answer:
          "Yes. Corporate teams can participate in employee volunteering sessions, mentorship workshops, skill-sharing activities, and community or environmental drives. Contact our team to plan a session aligned with your organisation's goals and ongoing programmes.",
      },
    ],
  },
  {
    id: "corporate-gifting",
    title: "Corporate Gifting",
    icon: Gift,
    items: [
      {
        id: "q-gifting-offer",
        question: "Does GCF offer corporate gifting options?",
        answer:
          "GCF supports women-led handmade product initiatives associated with EmpowerStop (empowerstop.com). Organisations interested in exploring available gifting options can visit EmpowerStop or contact our team directly to check current availability.",
      },
      {
        id: "q-gifting-handmade",
        question: "Can companies order handmade products for corporate gifting?",
        answer:
          "Yes, companies looking to inquire about handmade products created through our women-led initiatives can reach out via EmpowerStop (empowerstop.com) or our Contact Us page. Options and timelines depend on current availability.",
      },
      {
        id: "q-gifting-bulk",
        question: "How can companies place bulk orders?",
        answer:
          "To inquire about bulk or festive corporate orders, organisations can reach out through EmpowerStop (empowerstop.com) or email info@gcfindia.in with their requirements, preferred quantity, and timeline so our team can confirm availability and next steps.",
      },
      {
        id: "q-gifting-products",
        question: "What handmade products are available for corporate gifting?",
        answer:
          "Our women-led initiatives feature handmade craft items such as reusable handmade bags and painted festive diyas (especially during Diwali). Current product availability can be confirmed directly via EmpowerStop (empowerstop.com) or by contacting our team.",
      },
      {
        id: "q-gifting-empowerstop",
        question: "How can organisations collaborate with EmpowerStop for gifting?",
        answer:
          "Organisations interested in collaborating with EmpowerStop for corporate or event gifting can visit empowerstop.com or contact GCF at info@gcfindia.in to discuss order needs, customisation possibilities, and timelines.",
      },
    ],
  },
  {
    id: "women-empowerment",
    title: "Women Empowerment",
    icon: Sparkles,
    items: [
      {
        id: "q-women-support",
        question: "How does GCF support women empowerment?",
        answer:
          "GCF supports women empowerment through skill-development and community-based earning initiatives that help build confidence, encourage self-employment, promote financial independence, and support dignity through work.",
      },
      {
        id: "q-women-empowerstop",
        question: "How does EmpowerStop help women develop skills and earn?",
        answer:
          "EmpowerStop (empowerstop.com) is associated with our women-led handmade product initiatives, helping showcase handmade creations and connect women's skills with meaningful earning opportunities.",
      },
      {
        id: "q-women-products",
        question: "What handmade products are created by women?",
        answer:
          "Through GCF's skill development programmes, women engage in stitching and tailoring, handmade craft work, mehndi application, painting and decorating festive earthen lamps (diyas), and handcrafting reusable bags used in our ration distribution drives.",
      },
      {
        id: "q-women-entrepreneurs",
        question: "How can people support women entrepreneurs?",
        answer:
          "Individuals can support women-led initiatives by exploring and sharing EmpowerStop (empowerstop.com), contributing through our Donate page, volunteering skills or mentorship, and spreading awareness about women's livelihood programmes.",
      },
      {
        id: "q-women-companies",
        question: "Can companies support women-led initiatives?",
        answer:
          "Yes. Companies can collaborate with GCF through CSR partnerships, skill-sharing workshops, volunteering sessions, or by inquiring about handmade products via EmpowerStop (empowerstop.com). Contact us at info@gcfindia.in to explore partnership options.",
      },
    ],
  },
  {
    id: "animal-welfare",
    title: "Animal Welfare and Social Impact",
    icon: PawPrint,
    items: [
      {
        id: "q-animal-support",
        question: "Does GCF support animal welfare initiatives?",
        answer:
          "Yes. Through our animal welfare initiative, Gully Stray Care (gullystraycare.org), we focus specifically on the care and support of stray dogs and cats through regular feeding, timely medical assistance, and responsible care.",
      },
      {
        id: "q-animal-contribute",
        question: "How can individuals contribute to animal welfare activities?",
        answer:
          "Individuals can visit gullystraycare.org to learn more about our animal care work, contribute through our Donate page, or contact our team to ask about volunteering and supporting feeding or care drives.",
      },
    ],
  },
  {
    id: "general",
    title: "General",
    icon: Phone,
    items: [
      {
        id: "q-collab-general",
        question: "How can I collaborate with Gully Classes Foundation for social initiatives?",
        answer:
          "Individuals, colleges, NGOs, and corporate teams can collaborate with us by reaching out through the Contact Us page, calling +91 93232 63322, or emailing info@gcfindia.in with details of the initiative or partnership you have in mind.",
      },
      {
        id: "q15",
        question: "How can I contact Gully Classes Foundation?",
        answer:
          "You can reach us by phone at +91 93232 63322, by email at info@gcfindia.in or gullyclasses@gmail.com, or by sending a message through our Contact Us page. Our centre is located behind Nagori Madina Sweets, Akbarlala Compound, Azad Nagar, Ghatkopar West, Mumbai 400086.",
      },
    ],
  },
];

const allFaqs = faqCategories.flatMap((cat) => cat.items);

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return faqCategories
      .filter((category) => activeCategory === "all" || category.id === activeCategory)
      .map((category) => {
        if (!query) return category;
        const matchedItems = category.items.filter(
          (item) =>
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            category.title.toLowerCase().includes(query)
        );
        return { ...category, items: matchedItems };
      })
      .filter((category) => category.items.length > 0);
  }, [searchQuery, activeCategory]);

  const totalMatches = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  const faqSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: allFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    }),
    []
  );

  return (
    <Layout>
      <Helmet>
        <title>Frequently Asked Questions (FAQ) | Gully Classes Foundation</title>
        <meta
          name="description"
          content="Find answers to common questions about Gully Classes Foundation, our educational programmes, volunteering, internships, events, partnerships, and how to contact us."
        />
        <meta
          name="keywords"
          content="Gully Classes Foundation FAQ, GCF India questions, NGO volunteering Mumbai, education NGO FAQ, internship at NGO Mumbai"
        />
        <link rel="canonical" href="https://www.gcfindia.in/faq" />
        <meta property="og:title" content="Frequently Asked Questions | Gully Classes Foundation" />
        <meta
          property="og:description"
          content="Find answers to common questions about Gully Classes Foundation, our educational programmes, volunteering and community initiatives."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.gcfindia.in/faq" />
        <meta property="og:site_name" content="Gully Classes Foundation" />
        <meta property="og:image" content="https://www.gcfindia.in/authentic-share-v2.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Frequently Asked Questions | Gully Classes Foundation" />
        <meta
          name="twitter:description"
          content="Find answers to common questions about Gully Classes Foundation, our educational programmes, volunteering and community initiatives."
        />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <PageHero
        title="Frequently Asked Questions"
        subtitle="Help Center"
        description="Find answers to common questions about Gully Classes Foundation, our educational programmes, volunteering and community initiatives"
      />

      {/* Search & Category Filter */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container-tight">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl mx-auto mb-10"
          >
            <div className="relative">
              <Search className="w-5 h-5 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g. volunteer, internship, enrol, donate)..."
                aria-label="Search frequently asked questions"
                className="pl-12 pr-12 h-14 text-base rounded-2xl border-primary/20 bg-card shadow-md focus-visible:ring-primary/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 rounded-full hover:bg-muted"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            {searchQuery.trim() && (
              <p className="text-sm text-muted-foreground text-center mt-3">
                Showing <span className="font-semibold text-foreground">{totalMatches}</span>{" "}
                {totalMatches === 1 ? "result" : "results"} for &ldquo;{searchQuery.trim()}&rdquo;
              </p>
            )}
          </motion.div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
                activeCategory === "all"
                  ? "bg-primary text-white border-primary shadow-md"
                  : "bg-card text-foreground/80 border-border hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              }`}
            >
              All Topics ({allFaqs.length})
            </button>
            {faqCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
                  activeCategory === category.id
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-card text-foreground/80 border-border hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                }`}
              >
                <category.icon className="w-4 h-4" />
                <span>{category.title}</span>
              </button>
            ))}
          </div>

          {/* FAQ Accordion Sections */}
          <div className="max-w-4xl mx-auto space-y-10">
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category, catIndex) => {
                const CategoryIcon = category.icon;
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: catIndex * 0.05 }}
                    className="card-elevated p-6 md:p-8"
                  >
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/60">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <CategoryIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-xl md:text-2xl font-bold font-display text-foreground">
                          {category.title}
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          {category.items.length}{" "}
                          {category.items.length === 1 ? "question" : "questions"}
                        </p>
                      </div>
                    </div>

                    <Accordion type="single" collapsible className="w-full space-y-3">
                      {category.items.map((item) => (
                        <AccordionItem
                          key={item.id}
                          value={item.id}
                          className="border border-border/70 rounded-xl px-4 md:px-5 bg-background/50 hover:border-primary/30 transition-colors data-[state=open]:border-primary/40 data-[state=open]:bg-primary/[0.02]"
                        >
                          <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-foreground hover:text-primary hover:no-underline py-4 gap-4">
                            <span>{item.question}</span>
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground text-sm md:text-base leading-relaxed pb-5">
                            {item.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </motion.div>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="card-elevated p-12 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Search className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground mb-2">
                  No matching questions found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try a different keyword or browse all FAQ categories.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("all");
                  }}
                  className="rounded-xl border-primary/30 text-primary hover:bg-primary/5"
                >
                  Clear Search &amp; Filters
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Contact Section */}
      <section className="py-16 md:py-20 section-gradient border-t border-border/50">
        <div className="container-tight">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto card-elevated p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-secondary/20 text-secondary-dark flex items-center justify-center">
              <MessageCircleQuestion className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
              Still Have Questions?
            </h2>
            <p className="text-muted-foreground text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              We would love to hear from you! Connect with Gully Classes Foundation to learn more about our initiatives and ways to get involved.
            </p>
            <Link to="/contact">
              <Button className="btn-primary gap-2 h-12 px-8 text-base rounded-xl shadow-md hover:shadow-lg transition-all">
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
