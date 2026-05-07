import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { 
  Heart, 
  Droplets, 
  BookOpen, 
  Stethoscope, 
  ArrowRight, 
  ShieldCheck, 
  Users, 
  CheckCircle2, 
  Coins, 
  Quote, 
  Info,
  Calendar,
  Wallet,
  HandHeart,
  TrendingUp,
  Star,
  Truck,
  ClipboardCheck
} from "lucide-react";
import sadaqahImage from "@/assets/sadaqah image.jpeg";
import sadaqahImage1 from "@/assets/sadaqah image1.jpeg";
import { IslamicPatternBackground } from "@/components/zakat/IslamicPatternBackground";
import { SadqahSEOContent } from "@/components/zakat/SadqahSEOContent";

const causes = [
  {
    title: "Feed Families",
    description: "Provide monthly ration kits to families struggling to afford daily meals.",
    image: sadaqahImage,
    goal: 50000,
    raised: 0,
    icon: <Heart className="w-5 h-5" />
  },
  {
    title: "Educate Children",
    description: "Sponsor education kits, fees, and school supplies for underprivileged kids.",
    image: sadaqahImage1,
    goal: 100000,
    raised: 0,
    icon: <BookOpen className="w-5 h-5" />
  },
  {
    title: "Medical Emergency",
    description: "Support critical medical treatments for those who cannot afford hospital bills.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80",
    goal: 150000,
    raised: 0,
    icon: <Stethoscope className="w-5 h-5" />
  }
];

const impactTiers = [
  { amount: 100, label: "Nutritious Meal", desc: "Provides 1 healthy meal to a hungry child." },
  { amount: 500, label: "Family Support", desc: "Supports a family's needs for an entire week." },
  { amount: 1000, label: "Child Education", desc: "Sponsors essential school supplies and fees." },
  { amount: 5000, label: "Community Kit", desc: "Provides full ration kits for 5 families." }
];

export default function Sadqah() {
  const navigate = useNavigate();
  const [sadaqahType, setSadaqahType] = useState<"nafl" | "wajib">("nafl");
  const [donationType, setDonationType] = useState<"one-time" | "daily" | "monthly">("one-time");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [activeTab, setActiveTab] = useState(0);

  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(null);
  };

  const handleNavigateToDonate = () => {
    const amount = customAmount || selectedAmount;
    navigate(`/donate?amount=${amount}&type=sadqah&subtype=${sadaqahType}&frequency=${donationType}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-emerald-500/20 selection:text-emerald-900">
      <Helmet>
        <title>Where to Pay Sadaqah in Mumbai | Gully Classes Foundation</title>
        <meta name="description" content="Pay Sadaqah in Mumbai for Safaiyatra 2026. Trusted Sadaqah NGO serving Andheri, Bandra, Kurla & Dharavi. Fulfill your Sadaqah, Fitra & Fidyah online securely." />
        <meta name="keywords" content="Sadaqah Mumbai, Pay Sadaqah Online Mumbai, Sadaqah Jariyah Mumbai, Fitra Mumbai, Fidyah Mumbai, Kaffarah Mumbai, Donate Sadaqah Mumbai, Gully Classes Foundation" />
        <link rel="canonical" href="https://www.gcfindia.in/sadqah" />
        <meta property="og:title" content="Where to Pay Sadaqah in Mumbai | Gully Classes Foundation" />
        <meta property="og:description" content="Pay Sadaqah in Mumbai for Safaiyatra 2026. Trusted Sadaqah NGO serving Andheri, Bandra, Kurla & Dharavi. Fulfill your Sadaqah, Fitra & Fidyah online securely." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.gcfindia.in/sadqah" />
        <meta property="og:image" content="https://www.gcfindia.in/authentic-share-v2.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Where to Pay Sadaqah in Mumbai | Gully Classes Foundation" />
        <meta name="twitter:description" content="Pay Sadaqah in Mumbai for Safaiyatra 2026. Trusted Sadaqah NGO serving Andheri, Bandra, Kurla & Dharavi. Fulfill your Sadaqah, Fitra & Fidyah online securely." />
        <meta name="twitter:image" content="https://www.gcfindia.in/authentic-share-v2.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NGO",
            "name": "Gully Classes Foundation",
            "url": "https://www.gcfindia.in/sadqah",
            "logo": "https://www.gcfindia.in/logo.png",
            "description": "Trusted Sadaqah NGO in Mumbai providing education and community support in Dharavi, Kurla, and Mankhurd.",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Mumbai",
              "addressRegion": "Maharashtra",
              "addressCountry": "IN"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Where can I pay Sadaqah in Mumbai?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "You can pay Sadaqah at established charitable organizations in Mumbai like Gully Classes Foundation, Muslim Ambulance Society, and AMP. Gully Classes Foundation is a trusted NGO focusing on education and community welfare in Mumbai's underserved areas."
                }
              },
              {
                "@type": "Question",
                "name": "What are the top options for Sadaqah in Mumbai?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Top options for Sadaqah in Mumbai include Gully Classes Foundation for education, Muslim Ambulance Society for healthcare, and Association of Muslim Professionals (AMP) for scholarships. Donations are typically accepted online, via UPI, or through cheques."
                }
              },
              {
                "@type": "Question",
                "name": "How is my Sadaqah used by Gully Classes Foundation?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Your Sadaqah is used primarily for providing food security (ration kits), education kits for children, and medical support for those living in Mumbai's slums like Dharavi and Kurla."
                }
              }
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [{
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.gcfindia.in/"
            },{
              "@type": "ListItem",
              "position": 2,
              "name": "Sadaqah in Mumbai",
              "item": "https://www.gcfindia.in/sadqah"
            }]
          })}
        </script>
      </Helmet>
      
      <Layout>
        {/* 1. HERO SECTION - DEEP GREEN PREMIUM DESIGN */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-emerald-950">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&q=80" 
              alt="Charity" 
              className="w-full h-full object-cover object-center opacity-20 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/80 to-transparent" />
          </div>
          <IslamicPatternBackground />
          
          <div className="container relative z-20 px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-6 py-2.5 mb-8 text-sm font-bold tracking-widest text-emerald-100 uppercase bg-emerald-900/40 rounded-full border border-emerald-500/30 backdrop-blur-md shadow-lg"
              >
                <span className="font-arabic text-xl leading-none pt-1">صدقة جارية</span>
                <span className="ml-2 border-l border-emerald-500/30 pl-3">Sadaqah Jariyah</span>
              </motion.div>

              <h1 className="text-4xl md:text-7xl font-bold text-white mb-8 font-display leading-[1.1] drop-shadow-2xl">
                Small Acts. <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-emerald-100 to-emerald-200">Infinite Blessings.</span>
              </h1>
              
              <p className="text-lg md:text-2xl text-emerald-50/80 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
                Your Sadqah is more than just a donation—it's a lifeline for families, a future for children, and a weight off the shoulders of the needy.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12 mb-20 relative z-[999] pointer-events-auto">
                <Link 
                  to="/donate?type=sadqah" 
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white text-lg px-12 py-5 rounded-full font-bold shadow-[0_20px_50px_-10px_rgba(16,185,129,0.5)] transition-all transform hover:-translate-y-1 border border-emerald-400/30 flex items-center justify-center gap-3 cursor-pointer pointer-events-auto"
                  style={{ pointerEvents: 'auto', isolation: 'isolate' }}
                >
                  Donate Sadqah <HandHeart className="w-6 h-6" />
                </Link>
                <button 
                  onClick={() => {
                    const el = document.getElementById('featured-causes');
                    if (el) {
                      const yOffset = -100;
                      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                      window.scrollTo({ top: y, behavior: 'smooth' });
                    }
                  }}
                  className="w-full sm:w-auto text-white border border-white/20 bg-white/10 hover:bg-white/20 text-lg px-12 py-5 rounded-full font-semibold backdrop-blur-xl transition-all flex items-center justify-center gap-3 cursor-pointer pointer-events-auto hover:border-white/40"
                  style={{ pointerEvents: 'auto', isolation: 'isolate' }}
                >
                  View Causes <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent z-20" />
        </section>

        {/* 2. STATS SECTION - CLEAN OVERLAP CARDS */}
        <section className="relative z-40 -mt-24 container px-4 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { label: "Total Impact", value: "₹0", icon: TrendingUp, color: "emerald" },
              { label: "Active Causes", value: "3", icon: Star, color: "amber" },
              { label: "Support Given", value: "0", icon: Users, color: "blue" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-slate-100 p-8 rounded-[2rem] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] flex items-center gap-6 group hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] transition-all duration-500"
              >
                <div className={`w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 bg-${stat.color}-50 text-${stat.color}-600`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-black text-slate-900 font-display">{stat.value}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. QUICK DONATION SECTION - LIGHT MODULE */}
        <section id="donate-form" className="py-24 relative bg-slate-50">
          <div className="container max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">Start Your Journey of Giving</h2>
              <p className="text-slate-600 max-w-xl mx-auto text-lg">Every rupee you contribute is documented, verified, and delivered to the most deserving categories.</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Info Column */}
              <div className="lg:col-span-5 space-y-8">
                <div className="bg-white border border-emerald-100 p-8 rounded-3xl shadow-sm">
                  <h3 className="text-xl font-bold text-emerald-700 mb-4 flex items-center gap-2">
                    <Info className="w-5 h-5" /> Types of Sadqah
                  </h3>
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-slate-100">
                      <p className="text-slate-900 font-semibold mb-1">Nafl Sadaqah</p>
                      <p className="text-slate-500 text-sm italic">Voluntary charity given at any time to seek blessings and ward off trials.</p>
                    </div>
                    <div>
                      <p className="text-slate-900 font-semibold mb-1">Wajib Sadaqah</p>
                      <p className="text-slate-500 text-sm italic">Obligatory charity including Sadqah al-Fitr, Fidyah, and Kaffarah.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {impactTiers.map((tier, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 hover:border-emerald-200 transition-colors shadow-sm">
                      <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold">
                        ₹{tier.amount}
                      </div>
                      <div>
                        <p className="text-slate-900 font-semibold text-sm">{tier.label}</p>
                        <p className="text-slate-500 text-xs">{tier.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Donation Module */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl overflow-hidden">
                <div className="bg-emerald-600 px-8 py-6 text-center">
                  <h2 className="text-2xl font-display font-bold text-white">Quick Donation</h2>
                  <p className="text-emerald-50 text-sm mt-1">Hasten to do good deeds</p>
                </div>
                
                <div className="p-8 md:p-10 space-y-8">
                  {/* Toggles */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-100 p-1 rounded-2xl flex gap-1 border border-slate-200">
                      {["nafl", "wajib"].map((t) => (
                        <button 
                          key={t}
                          onClick={() => setSadaqahType(t as any)}
                          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${sadaqahType === t ? "bg-white text-emerald-700 shadow-md" : "text-slate-500 hover:text-slate-700"}`}
                        >
                          {t.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    <div className="bg-slate-100 p-1 rounded-2xl flex gap-1 border border-slate-200">
                      {["one-time", "daily", "monthly"].map((f) => (
                        <button 
                          key={f}
                          onClick={() => setDonationType(f as any)}
                          className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${donationType === f ? "bg-white text-emerald-700 shadow-md" : "text-slate-500 hover:text-slate-700"}`}
                        >
                          {f.replace("-", " ").toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Amount Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[100, 500, 1000, 5000].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => handleAmountClick(amount)}
                        className={`py-6 rounded-2xl font-bold text-xl transition-all border-2 relative overflow-hidden group ${selectedAmount === amount ? "border-emerald-600 bg-emerald-50 text-emerald-700" : "border-slate-100 text-slate-400 hover:border-emerald-200 hover:bg-emerald-50/30"}`}
                      >
                        ₹{amount}
                      </button>
                    ))}
                  </div>

                  {/* Custom Input */}
                  <div className="relative group">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-emerald-600 font-bold text-xl">₹</span>
                    <Input 
                      type="number" 
                      placeholder="Enter other amount" 
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      className="pl-12 py-8 text-xl rounded-2xl border-slate-200 bg-slate-50 text-slate-900 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 placeholder:text-slate-400 transition-all"
                    />
                  </div>

                  <Button 
                    onClick={handleNavigateToDonate}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xl py-8 rounded-2xl font-black transition-all shadow-xl shadow-emerald-200 active:scale-[0.98]"
                  >
                    Donate {selectedAmount ? `₹${selectedAmount}` : customAmount ? `₹${customAmount}` : ""} Now
                  </Button>
                  
                  <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 pt-2 font-medium">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" /> Secure Encryption
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 80G Tax Exemption
                    </div>
                    <div className="flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-emerald-600" /> Instant Receipt
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURED CAUSES - LIGHT CARDS */}
        <section id="featured-causes" className="py-24 bg-white relative overflow-hidden">
          <div className="container relative">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-emerald-600 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Initiatives</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6">Ways to Contribute</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {causes.map((cause, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx} 
                  className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 hover:border-emerald-100 transition-all group flex flex-col h-full shadow-lg hover:shadow-2xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img src={cause.image} alt={cause.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur text-emerald-600 p-4 rounded-2xl border border-white shadow-sm group-hover:scale-110 transition-transform">
                      {cause.icon}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="font-bold text-2xl mb-3 text-slate-900 font-display group-hover:text-emerald-600 transition-colors">{cause.title}</h3>
                    <p className="text-slate-500 text-sm mb-8 leading-relaxed line-clamp-3">{cause.description}</p>
                    
                    <div className="mt-auto space-y-4">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                        <span>Progress</span>
                        <span className="text-emerald-600">0% Collected</span>
                      </div>
                      <Progress value={0} className="h-2 bg-slate-100" indicatorColor="bg-gradient-to-r from-emerald-600 to-emerald-400" />
                      
                      <Button 
                        onClick={() => navigate(`/donate?amount=1000&type=sadqah&subtype=${cause.title.toLowerCase().replace(' ', '-')}`)}
                        variant="outline" 
                        className="w-full mt-6 py-6 border-emerald-100 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 font-bold rounded-xl transition-all"
                      >
                        Donate to Cause
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TRANSPARENCY SECTION - LIGHT */}
        <section className="py-24 border-t border-slate-100 bg-slate-50">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs mb-4 block">Trust & Verification</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8">100% Transparency in Every Donation</h2>
                <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                  We maintain a rigorous auditing process to ensure your Sadqah creates the maximum possible impact. We believe transparency is the foundation of trust.
                </p>
                
                <div className="space-y-8">
                  {[
                    { label: "Direct Aid Execution", value: 85, color: "emerald" },
                    { label: "Ground Logistics", value: 10, color: "emerald" },
                    { label: "Administrative Costs", value: 5, color: "slate" }
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-3">
                        <span className="font-bold text-slate-700">{item.label}</span>
                        <span className={`font-black text-emerald-600`}>{item.value}%</span>
                      </div>
                      <Progress value={item.value} className="h-2 bg-white" indicatorColor={`bg-emerald-500`} />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl relative z-10">
                  <ShieldCheck className="w-16 h-16 text-emerald-600 mb-8" />
                  <h3 className="text-3xl font-bold text-slate-900 mb-6">Registered & Verified</h3>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8">
                    Gully Classes Foundation is a registered NGO under the Societies Registration Act. We are also eligible for tax exemptions under Section 80G.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex flex-col items-center">
                      <span className="text-emerald-900 font-bold">80G Certificate</span>
                      <span className="text-emerald-600 text-xs mt-1">Tax Exemption</span>
                    </div>
                    <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex flex-col items-center">
                      <span className="text-emerald-900 font-bold">12A Registered</span>
                      <span className="text-emerald-600 text-xs mt-1">Charity Status</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. JOURNEY SECTION - AS REQUESTED */}
        <section className="py-24 bg-white border-t border-slate-100">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs mb-4 block">The Process</span>
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-6">Your Sadqah Journey</h2>
              <div className="w-24 h-1 bg-emerald-100 mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4 items-start">
              {[
                { title: "Donate", desc: "You make a secure Sadqah contribution.", icon: Coins },
                { title: "Verification", desc: "We identify eligible beneficiaries.", icon: ShieldCheck },
                { title: "Allocation", desc: "Funds are allocated to specific programs.", icon: Users },
                { title: "Distribution", desc: "Aid reaches those in need directly.", icon: Truck },
                { title: "Impact Report", desc: "You receive an update on the impact.", icon: ClipboardCheck }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center group"
                >
                  <div className="mb-6 relative mx-auto w-20 h-20 md:w-24 md:h-24">
                    <div className="absolute inset-0 bg-emerald-50 rounded-[2rem] border border-emerald-100/50 group-hover:scale-110 group-hover:bg-emerald-100 transition-all duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center text-emerald-600">
                      <step.icon className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed px-2">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. TESTIMONIALS SECTION - LIGHT */}
        <section className="py-24 bg-white">
          <div className="container">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-slate-900 mb-20">Voices of Gratitude</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Fatima B.", role: "Beneficiary", quote: "The monthly ration kit has been a blessing. My children no longer sleep hungry." },
                { name: "Abdul R.", role: "Student", quote: "Thanks to the education sponsorship, I can attend school and dream of becoming a teacher." },
                { name: "Zainab M.", role: "Volunteer", quote: "Seeing the smiles on the faces of families when we distribute the kits is the best reward." }
              ].map((testimonial, i) => (
                <div key={i} className="bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:bg-emerald-50/30 transition-all relative group shadow-sm hover:shadow-md">
                  <Quote className="w-12 h-12 text-emerald-100 absolute top-8 right-8 group-hover:text-emerald-200 transition-colors" />
                  <p className="text-slate-600 italic text-lg leading-relaxed mb-8 relative z-10">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-emerald-600">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FINAL CTA - HIGH IMPACT LIGHT */}
        <section className="py-32 relative overflow-hidden text-center bg-emerald-900">
          <div className="absolute inset-0 z-0 opacity-20">
             <div className="absolute inset-0 bg-emerald-900 z-10" />
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=80')] bg-cover bg-fixed" />
          </div>
          <div className="container relative z-20 max-w-4xl px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-8">Change a Destiny.</h2>
              <p className="text-xl md:text-2xl text-emerald-50 mb-12 font-light leading-relaxed">
                Start your journey of Sadqah today. Bring hope to those who have none.
              </p>
              <Button 
                onClick={() => navigate('/donate?type=sadqah')}
                size="lg"
                className="bg-white hover:bg-emerald-50 text-emerald-900 text-2xl px-16 py-10 rounded-full font-black transition-all hover:scale-105 shadow-2xl"
              >
                Donate Now <Coins className="ml-3 w-8 h-8" />
              </Button>
            </motion.div>
          </div>
        </section>
        {/* 8. SEO CONTENT - HIDDEN FOR CRAWLERS */}
        <SadqahSEOContent />
      </Layout>
    </div>
  );
}
