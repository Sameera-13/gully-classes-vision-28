import { useState, useEffect } from "react";
import { getApiUrl } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { InitiativeCard } from "@/components/ui/InitiativeCard";
import { PartnerCarousel } from "@/components/ui/PartnerCarousel";
import QRScannerComponent from "@/components/QRScanner";
import QRCode from "react-qr-code";
import { fetchTotalVolunteerCount } from "@/services/volunteerService";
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

import heroBanner from "@/assets/hero-banner.jpg";
import ramadanHeroFull from "@/assets/ramadan-main-hero.png";
import heroGroup from "@/assets/hero-group-photo.jpg";
import heroRiver from "@/assets/hero-river-cleanup.jpg";
import womenEmpowerment from "@/assets/women-empowerment-new.jpg";
import educationGroup from "@/assets/education-group.jpg";
import safaiYatraHome from "@/assets/safai-yatra banner.jpeg";
import founder from "@/assets/founder-aligned-final.png";
import majidKhan from "@/assets/majid-khan-cropped.png";
import sadaqahImage from "@/assets/sadaqah image.jpeg";

// Restoring missing imports for other sections
import aboutStudent from "@/assets/children-group-joy.jpg";
import classroomTeaching from "@/assets/education-class.jpg";
import communityProgram from "@/assets/community-development-new.jpg";
import childDevelopment from "@/assets/child-development-new.jpg";

const heroSlides = [
  {
    id: 0,
    image: safaiYatraHome,
    title: "Safaiyatra 2026",
    highlight: "Mumbai",
    description: "Join our movement for a cleaner, greener Mumbai. Gully Classes Foundation is on a mission to restore our coastlines.",
    isFullBanner: true
  },
  {
    id: 1,
    image: ramadanHeroFull,
    title: "Ramadan 2026",
    highlight: "Maximize Your Impact",
    description: "Your Sadaqah can provide education and community support for children in Dharavi, Kurla, and across Mumbai."
  },
  {
    id: 2,
    image: heroGroup,
    title: "Together, We Can",
    highlight: "Build a Brighter Future",
    description: "Gully Classes Foundation is a non-profit organization dedicated to improving lives through education, women empowerment, animal welfare, environmental action, and poverty relief."
  },
  {
    id: 3,
    image: aboutStudent,
    title: "Empowering Minds",
    highlight: "Through Quality Education",
    description: "Providing free, quality education to underprivileged children, bridging the gap and opening doors to a world of opportunities."
  },
  {
    id: 6,
    image: classroomTeaching,
    title: "Primary Education",
    highlight: "Building Foundations",
    description: "Focusing on fundamental skills and creating a love for learning in young minds across Mumbai's urban slums."
  },
  {
    id: 4,
    image: womenEmpowerment,
    title: "Supporting Women",
    highlight: "Creating Independence",
    description: "Empowering women through skill development and vocational training to build sustainable livelihoods and self-reliance."
  },
  {
    id: 5,
    image: heroRiver,
    title: "Building Stronger",
    highlight: "Communities Together",
    description: "Foster community growth through health awareness, social welfare programs, and collective action for a better tomorrow."
  }
];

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
  const [currentSlide, setCurrentSlide] = useState(0);
  const [volunteerCount, setVolunteerCount] = useState(0);

  useEffect(() => {
    // Fetch live stats from API
    const fetchStats = async () => {
      try {
        const total = await fetchTotalVolunteerCount();
        setVolunteerCount(total);
        
        // Sync with DOM elements for instant header updates
        const topEl = document.getElementById('vol-count-top');
        const mainEl = document.getElementById('vol-count-main');
        if (topEl) topEl.innerText = total.toString();
        if (mainEl) mainEl.innerText = total.toString();
      } catch (error) {
        console.error("Error fetching homepage stats:", error);
      }
    };

    fetchStats();
    const statsInterval = setInterval(fetchStats, 5000); // Sinkronisasi setiap 5 detik

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => {
      clearInterval(timer);
      clearInterval(statsInterval);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Gully Classes Foundation | Safaiyatra 2026 Mumbai</title>
        <meta name="description" content="Providing free quality education to underprivileged children in urban slums, empowering them with knowledge and skills for a better future. Join Safaiyatra 2026 Mumbai for a cleaner Mumbai." />
        <meta name="keywords" content="Safaiyatra 2026 Mumbai, Beach Clean Mumbai, Charity in Mumbai, NGO for Education Mumbai, Environmental NGO Mumbai, Gully Classes Foundation, Best Social Initiative Mumbai" />
        <link rel="canonical" href="https://www.gcfindia.in/" />
        <meta property="og:title" content="Gully Classes Foundation | Safaiyatra 2026 Mumbai" />
        <meta property="og:description" content="Providing free quality education to underprivileged children in urban slums, empowering them with knowledge and skills for a better future. Join Safaiyatra 2026 Mumbai for a cleaner Mumbai." />
        <meta property="og:site_name" content="Gully Classes Foundation" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.gcfindia.in/" />
        <meta property="og:image" content="https://www.gcfindia.in/authentic-share-v2.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@gullyclasses" />
        <meta name="twitter:title" content="Gully Classes Foundation | Safaiyatra 2026 Mumbai" />
        <meta name="twitter:description" content="Providing free quality education to underprivileged children in urban slums, empowering them with knowledge and skills for a better future. Join Safaiyatra 2026 Mumbai for a cleaner Mumbai." />
        <meta name="twitter:image" content="https://www.gcfindia.in/authentic-share-v2.jpg" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "NGO",
              "name": "Gully Classes Foundation",
              "url": "https://www.gcfindia.in",
              "logo": "https://www.gcfindia.in/logo.png",
              "sameAs": [
                "https://www.facebook.com/gullyclasses",
                "https://www.instagram.com/gullyclasses"
              ],
              "description": "Gully Classes Foundation is a non-profit organization dedicated to improving lives through education, women empowerment, animal welfare, environmental action, and poverty relief in Mumbai."
            }
          `}
        </script>
      </Helmet>
      <Layout>
        {/* Hero Section */}
        <section className="relative h-[85vh] lg:h-[90vh] block overflow-hidden bg-gray-900 border-b border-white/10">
          <div className="relative w-full h-full lg:absolute lg:inset-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="relative w-full h-full lg:absolute lg:inset-0 lg:h-full"
              >
                <div className="relative w-full h-full bg-slate-950">
                   <img
                    src={heroSlides[currentSlide].image}
                    alt={heroSlides[currentSlide].title}
                    className={`w-full h-full ${heroSlides[currentSlide].isFullBanner ? 'object-contain' : 'object-cover'} object-center transition-transform duration-700`}
                  />
                  <div className="absolute inset-0 bg-black/40 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/40 lg:to-transparent" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Content Container */}
          <div className="absolute inset-0 container-tight flex flex-col justify-center items-start z-20 pointer-events-none px-5 md:px-0 mt-20 lg:mt-0">
            <div className={`max-w-full lg:max-w-3xl pointer-events-auto w-full text-left ${heroSlides[currentSlide].isFullBanner ? '' : 'bg-black/20 backdrop-blur-[2px] p-6 lg:p-0 rounded-2xl border border-white/5 lg:bg-transparent lg:backdrop-blur-none lg:border-none shadow-2xl lg:shadow-none'}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="mb-4 lg:mb-8 flex justify-start">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-black/40 backdrop-blur-md rounded-full text-xs lg:text-sm font-semibold text-white border border-white/20 shadow-lg">
                      <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                      Transforming Lives Through Education
                    </span>
                  </div>

                  <h1 className="text-[32px] md:text-5xl lg:text-7xl font-bold font-display text-white mb-5 lg:mb-6 leading-tight drop-shadow-[0_4px_25px_rgba(0,0,0,0.5)] text-left">
                    {heroSlides[currentSlide].title}
                    <span className="block text-secondary drop-shadow-[0_2px_15px_rgba(0,0,0,0.3)] mt-2">{heroSlides[currentSlide].highlight}</span>
                  </h1>

                  <p className="text-base md:text-xl text-white mb-6 md:mb-8 max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] leading-relaxed font-semibold text-left">
                    {heroSlides[currentSlide].description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-stretch sm:items-start justify-start mb-12 md:mb-0">
                    <Link to="/donate" className="w-full sm:w-auto">
                      <Button className="w-full sm:w-auto btn-hero bg-primary text-white border-2 border-primary hover:bg-transparent hover:border-white hover:text-white transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl group gap-2 text-base lg:text-lg px-6 py-3 min-h-[48px] h-auto">
                        <Heart className="w-5 h-5 fill-white text-white group-hover:fill-transparent transition-colors" />
                        Donate Now
                      </Button>
                    </Link>
                    {heroSlides[currentSlide].id === 0 ? (
                      <Link to="/safai-yatra" className="w-full sm:w-auto">
                        <Button
                          className="w-full sm:w-auto btn-hero bg-[#F59E0B] text-white border-2 border-[#F59E0B] hover:bg-[#D97706] hover:border-[#D97706] transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl group text-base lg:text-lg px-6 py-3 min-h-[48px] h-auto"
                        >
                          Join the Yatra
                          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    ) : (
                      <Link to="/sadqah" className="w-full sm:w-auto">
                        <Button
                          className="w-full sm:w-auto btn-hero bg-emerald-600 text-white border-2 border-emerald-600 hover:bg-emerald-700 hover:border-emerald-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl group text-base lg:text-lg px-6 py-3 min-h-[48px] h-auto"
                        >
                          Sadaqah
                          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index
                  ? "bg-secondary w-8"
                  : "bg-white/50 hover:bg-white/80"
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Impact Counter Section */}
        <section className="section-padding bg-background relative overflow-hidden">
          <div className="container-tight">
            <SectionTitle
              subtitle="Driving Positive Social Impact"
              title="Making a Difference Every Day"
              description="Delivering measurable change through education, women empowerment, animal welfare, environmental action, and poverty relief initiatives."
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-12 md:mt-16">
              <AnimatedCounter
                end={30000}
                suffix="+"
                label="Children Educated"
                icon={<BookOpen className="w-8 h-8" />}
              />
              <AnimatedCounter
                end={500}
                suffix="+"
                label="Active Volunteers"
                icon={<Users className="w-8 h-8" />}
              />
              <AnimatedCounter
                end={5}
                suffix="+"
                label="Learning Centers"
                icon={<GraduationCap className="w-8 h-8" />}
              />
              <AnimatedCounter
                end={50}
                suffix="+"
                label="Corporate Partners"
                icon={<Handshake className="w-8 h-8" />}
              />
            </div>
          </div>
        </section>

        {/* QR Registration Section */}
        <section className="section-padding bg-muted/50">
          <div className="container-tight text-center">
             <SectionTitle
              subtitle="Quick Registration"
              title="Scan to Register & Donate"
              description="Scan the QR code below with your mobile phone to quickly open the registration form."
            />
            <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-12">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-primary/20 flex flex-col items-center">
                <QRCode value={`${window.location.origin}/qr-registration`} size={200} />
                <p className="mt-4 text-sm font-medium text-muted-foreground">Point your camera here</p>
              </div>
              
              <div className="flex flex-col items-center md:items-start text-left max-w-sm">
                <h3 className="text-2xl font-bold mb-4">How it works:</h3>
                <ol className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">1</span>
                    <p className="text-muted-foreground mt-1">Scan the code to open the registration form on your phone.</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">2</span>
                    <p className="text-muted-foreground mt-1">Fill in your details and donation amount/items.</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">3</span>
                    <p className="text-muted-foreground mt-1">Get your unique Donor ID QR code instantly!</p>
                  </li>
                </ol>
                <div className="mt-6 w-full">
                  <Link to="/qr-registration">
                    <Button className="w-full h-12 text-lg">Or Click Here to Register</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section-padding section-gradient">
          <div className="container-tight">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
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
                <div className="absolute -bottom-6 -right-6 w-32 h-32 md:w-48 md:h-48 bg-secondary rounded-2xl -z-10" />
                <div className="absolute -top-6 -left-6 w-24 h-24 md:w-32 md:h-32 bg-primary/20 rounded-2xl -z-10" />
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
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  Founded in 2017, Gully Classes Foundation started with a simple
                  mission: to ensure every child, regardless of their background,
                  has access to quality education. What began as a small initiative
                  in one Mumbai slum has grown into a movement touching thousands of
                  lives.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-lg">Our Mission</h4>
                      <p className="text-sm text-muted-foreground">
                        Quality education for all
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-6 h-6 text-secondary-dark" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-lg">Our Vision</h4>
                      <p className="text-sm text-muted-foreground">
                        Empowered communities
                      </p>
                    </div>
                  </div>
                </div>
                <Link to="/about">
                  <Button className="btn-primary gap-2 h-12 px-8 text-base">
                    Learn More About Us
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="section-padding bg-muted/30">
          <div className="container-tight">
            <SectionTitle
              subtitle="Our Team"
              title="Meet the Visionaries"
              description="Guided by a shared mission to empower underprivileged children and build a better Mumbai."
            />

            <div className="grid md:grid-cols-2 gap-12 mt-16 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group card-elevated p-8 text-center"
              >
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-xl mx-auto mb-6">
                  <img src={founder} alt="Abdul Munaf" className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground mb-1">Abdul Munaf</h3>
                <p className="text-primary font-semibold mb-4 uppercase tracking-wider text-sm">Founder & Director</p>
                <p className="text-muted-foreground text-sm italic">
                  "Every child carries dreams as big as the sky. Our job is simply to give them the tools to reach those dreams."
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group card-elevated p-8 text-center"
              >
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-xl mx-auto mb-6">
                  <img src={majidKhan} alt="Majid Khan" className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground mb-1">Majid Khan</h3>
                <p className="text-primary font-semibold mb-4 uppercase tracking-wider text-sm">Director</p>
                <p className="text-muted-foreground text-sm italic">
                  "Leadership is about empowering others to see their potential. We are building a foundation of strength."
                </p>
              </motion.div>
            </div>

            <div className="text-center mt-12">
              <Link to="/team">
                <Button className="btn-primary gap-2 h-12 px-8 text-base">
                  Meet Our Full Team
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Initiatives Section */}
        <section className="section-padding bg-background">
          <div className="container-tight">
            <SectionTitle
              subtitle="Our Work"
              title="Key Initiatives"
              description="Explore our programs designed to create lasting impact in the communities we serve."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {initiatives.map((initiative, index) => (
                <InitiativeCard key={initiative.title} {...initiative} index={index} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12 md:mt-16"
            >
              <Link to="/our-work">
                <Button variant="outline" className="btn-outline gap-2 h-12 px-8 text-base">
                  View All Programs
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Sadaqah Section - NEW */}
        <section className="section-padding bg-emerald-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-100/50 -skew-x-12 translate-x-1/2" />
          <div className="container-tight relative">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold mb-6">
                  <Heart className="w-4 h-4 fill-emerald-600" /> Sadaqah Jariyah
                </span>
                <h2 className="text-3xl md:text-5xl font-bold font-display text-slate-900 mb-8 leading-tight">
                  Where to Pay <br />
                  <span className="text-emerald-600">Sadaqah in Mumbai</span>
                </h2>
                <p className="text-slate-600 text-lg mb-10 leading-relaxed max-w-xl">
                  Your Sadaqah is more than just a donation—it's a lifeline for families struggling for meals and a future for children waiting to learn. Join our mission to bring hope to the underserved.
                </p>
                
                <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-emerald-100">
                      <Shield className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">100% Transparent</h4>
                      <p className="text-sm text-slate-500">Every rupee is accounted for and documented.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-emerald-100">
                      <Target className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Direct Ground Impact</h4>
                      <p className="text-sm text-slate-500">Distributed directly to the most deserving categories.</p>
                    </div>
                  </div>
                </div>

                <Link to="/sadqah">
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 h-14 px-10 text-lg rounded-full shadow-xl shadow-emerald-200 transition-all transform hover:-translate-y-1">
                    Start Your Journey of Giving
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                  <img
                    src={sadaqahImage}
                    alt="Sadaqah Distribution"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent" />
                </div>
                
                {/* Float Card */}
                <div className="absolute -bottom-8 -left-8 md:bottom-12 md:-left-12 bg-white p-8 rounded-3xl shadow-2xl z-20 border border-emerald-50 hidden sm:block">
                  <div className="text-center">
                    <p className="text-4xl font-black text-emerald-600 mb-1 leading-none">0%</p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Admin Fees</p>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-emerald-200/50 rounded-full blur-3xl -z-10" />
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-emerald-100 rounded-[3rem] -z-10 rotate-12" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="container-tight relative">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">
                  Join Us in Creating Change
                </h2>
                <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Your support can transform a child's life. Whether you donate,
                  volunteer, or partner with us, every contribution counts.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  <Link to="/donate">
                    <Button className="btn-hero bg-primary text-white border-2 border-primary hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-xl group gap-2 h-14 px-8 text-lg">
                      <Heart className="w-6 h-6 fill-white text-white group-hover:text-primary group-hover:fill-primary transition-colors" />
                      Donate Now
                    </Button>
                  </Link>
                  <Link to="/get-involved">
                    <Button
                      className="btn-hero bg-primary text-white border-2 border-primary hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-xl group h-14 px-8 text-lg"
                    >
                      Get Involved
                      <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="section-padding bg-background">
          <div className="container-tight">
            <SectionTitle
              subtitle="Trusted by Our Partners"
              title="Building meaningful change through strong collaborations."
              description="We proudly work with organizations that support education, child development, and community upliftment."
            />

            <div className="mt-12">
              <PartnerCarousel />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link to="/partners">
                <Button variant="outline" className="btn-outline gap-2 h-12 px-8 text-base">
                  View All Partners
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="section-padding section-gradient">
          <div className="container-tight">
            <SectionTitle
              subtitle="Testimonials"
              title="Voices of Impact"
              description="Hear from the people whose lives have been touched by our work."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-elevated p-8 flex flex-col h-full"
                >
                  <Quote className="w-10 h-10 text-secondary mb-4" />
                  <p className="text-muted-foreground mb-6 italic flex-grow text-lg leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-secondary text-secondary"
                      />
                    ))}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-lg">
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
        <section className="py-16 bg-background border-t border-border/50">
          <div className="container-tight">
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
                  className="flex flex-col items-center p-4 bg-muted/30 rounded-xl"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 transition-transform hover:scale-110 duration-300">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-bold text-foreground text-lg mb-1">{item.label}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </div>
  );
}
