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
  Star
} from "lucide-react";
import feedFamilies from "@/assets/feed-families.png";
import { IslamicPatternBackground } from "@/components/zakat/IslamicPatternBackground";

const causes = [
  {
    title: "Feed Families",
    description: "Provide monthly ration kits to families struggling to afford daily meals.",
    image: feedFamilies,
    goal: 50000,
    raised: 0,
    icon: <Heart className="w-5 h-5" />
  },
  {
    title: "Educate Children",
    description: "Sponsor education kits, fees, and school supplies for underprivileged kids.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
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
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time");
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
    <div className="min-h-screen bg-[#020617] selection:bg-amber-500/30 selection:text-amber-200">
      <Helmet>
        <title>Give Sadqah | Transform Lives | Gully Classes Foundation</title>
        <meta name="description" content="Give Sadqah and change lives. Your contribution provides food, education, and medical support to those in need. 100% transparent impact." />
      </Helmet>
      
      <Layout>
        {/* 1. HERO SECTION - PREMIUM DESIGN */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&q=80" 
              alt="Charity" 
              className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/80 to-transparent" />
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
                className="inline-flex items-center gap-2 px-6 py-2.5 mb-8 text-sm font-medium tracking-widest text-amber-100 uppercase bg-amber-900/30 rounded-full border border-amber-500/30 backdrop-blur-md shadow-lg"
              >
                <span className="font-arabic text-xl leading-none pt-1">صدقة جارية</span>
                <span className="ml-2 border-l border-amber-500/30 pl-3">Sadaqah Jariyah</span>
              </motion.div>

              <h1 className="text-4xl md:text-7xl font-bold text-white mb-8 font-display leading-[1.1] drop-shadow-2xl">
                Small Acts. <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">Infinite Blessings.</span>
              </h1>
              
              <p className="text-lg md:text-2xl text-slate-300 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
                Your Sadqah is more than just a donation—it's a lifeline for families, a future for children, and a weight off the shoulders of the needy.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  onClick={() => document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' })}
                  size="lg"
                  className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-slate-950 text-lg px-10 py-7 rounded-full font-bold shadow-[0_0_30px_-5px_rgba(245,158,11,0.5)] hover:shadow-[0_0_50px_-10px_rgba(245,158,11,0.7)] transition-all transform hover:-translate-y-1"
                >
                  Donate Sadqah <HandHeart className="ml-2 w-6 h-6" />
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => document.getElementById('featured-causes')?.scrollIntoView({ behavior: 'smooth' })}
                  size="lg"
                  className="w-full sm:w-auto text-white border-white/20 bg-white/5 hover:bg-white/10 text-lg px-10 py-7 rounded-full font-semibold backdrop-blur-md transition-all"
                >
                  View Causes <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020617] to-transparent z-20" />
        </section>

        {/* 2. STATS SECTION - GLASSMORPHISM */}
        <section className="relative z-30 -mt-16 container px-4">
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
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl flex items-center gap-6 group hover:bg-white/10 transition-all cursor-default"
              >
                <div className={`p-4 rounded-2xl bg-${stat.color}-500/20 text-${stat.color}-400 group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3. QUICK DONATION SECTION - PREMIUM MODULE */}
        <section id="donate-form" className="py-24 relative">
          <div className="container max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Start Your Journey of Giving</h2>
              <p className="text-slate-400 max-w-xl mx-auto text-lg">Every rupee you contribute is documented, verified, and delivered to the most deserving categories.</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Info Column */}
              <div className="lg:col-span-5 space-y-8">
                <div className="bg-emerald-950/30 border border-emerald-500/20 p-8 rounded-3xl backdrop-blur-md">
                  <h3 className="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
                    <Info className="w-5 h-5" /> Types of Sadqah
                  </h3>
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-white/5">
                      <p className="text-white font-semibold mb-1">Nafl Sadaqah</p>
                      <p className="text-slate-400 text-sm italic">Voluntary charity given at any time to seek blessings and ward off trials.</p>
                    </div>
                    <div>
                      <p className="text-white font-semibold mb-1">Wajib Sadaqah</p>
                      <p className="text-slate-400 text-sm italic">Obligatory charity including Sadqah al-Fitr, Fidyah, and Kaffarah.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {impactTiers.map((tier, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold">
                        ₹{tier.amount}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{tier.label}</p>
                        <p className="text-slate-500 text-xs">{tier.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Donation Module */}
              <div className="lg:col-span-7 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-3xl overflow-hidden">
                <div className="bg-amber-500/10 border-b border-white/5 px-8 py-6 text-center">
                  <h2 className="text-2xl font-display font-bold text-amber-400">Quick Donation</h2>
                </div>
                
                <div className="p-8 md:p-10 space-y-8">
                  {/* Toggles */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white/5 p-1 rounded-2xl flex gap-1 border border-white/5">
                      {["nafl", "wajib"].map((t) => (
                        <button 
                          key={t}
                          onClick={() => setSadaqahType(t as any)}
                          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${sadaqahType === t ? "bg-amber-500 text-slate-950 shadow-lg" : "text-slate-400 hover:text-white"}`}
                        >
                          {t.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    <div className="bg-white/5 p-1 rounded-2xl flex gap-1 border border-white/5">
                      {["one-time", "monthly"].map((f) => (
                        <button 
                          key={f}
                          onClick={() => setDonationType(f as any)}
                          className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${donationType === f ? "bg-white text-slate-900 shadow-lg" : "text-slate-400 hover:text-white"}`}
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
                        className={`py-6 rounded-2xl font-bold text-xl transition-all border-2 relative overflow-hidden group ${selectedAmount === amount ? "border-amber-500 bg-amber-500/10 text-amber-400" : "border-white/5 text-slate-400 hover:border-white/20 hover:bg-white/5"}`}
                      >
                        ₹{amount}
                        {selectedAmount === amount && (
                          <motion.div layoutId="amountGlow" className="absolute inset-0 bg-amber-500/5 blur-xl" />
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Custom Input */}
                  <div className="relative group">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-amber-400 font-bold text-xl">₹</span>
                    <Input 
                      type="number" 
                      placeholder="Enter other amount" 
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      className="pl-12 py-8 text-xl rounded-2xl border-white/10 bg-white/5 text-white focus-visible:ring-amber-500 focus-visible:border-amber-500 placeholder:text-slate-600 transition-all"
                    />
                  </div>

                  <Button 
                    onClick={handleNavigateToDonate}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 text-xl py-8 rounded-2xl font-black transition-all shadow-xl shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98]"
                  >
                    Donate {selectedAmount ? `₹${selectedAmount}` : customAmount ? `₹${customAmount}` : ""} Now
                  </Button>
                  
                  <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 pt-2 font-medium">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-amber-500" /> Secure Encryption
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-500" /> 80G Tax Exemption
                    </div>
                    <div className="flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-amber-500" /> Instant Receipt
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURED CAUSES - PREMIUM CARDS */}
        <section id="featured-causes" className="py-24 bg-white/2 overflow-hidden">
          <div className="container relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full -z-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full -z-10" />

            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-amber-500 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Initiatives</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Ways to Contribute</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {causes.map((cause, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx} 
                  className="bg-white/5 rounded-[2rem] overflow-hidden border border-white/10 hover:border-white/20 transition-all group flex flex-col h-full shadow-2xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img src={cause.image} alt={cause.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100" />
                    <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-xl text-amber-400 p-4 rounded-2xl border border-white/20 shadow-lg group-hover:scale-110 transition-transform">
                      {cause.icon}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="font-bold text-2xl mb-3 text-white font-display group-hover:text-amber-400 transition-colors">{cause.title}</h3>
                    <p className="text-slate-400 text-sm mb-8 leading-relaxed line-clamp-3">{cause.description}</p>
                    
                    <div className="mt-auto space-y-4">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                        <span>Progress</span>
                        <span className="text-amber-400">0% Collected</span>
                      </div>
                      <Progress value={0} className="h-2 bg-white/5" indicatorColor="bg-gradient-to-r from-amber-600 to-amber-400" />
                      
                      <Button 
                        onClick={() => {
                          setSelectedAmount(cause.goal > 0 ? 1000 : 1000);
                          document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        variant="outline" 
                        className="w-full mt-6 py-6 border-white/10 text-white hover:bg-amber-500 hover:text-slate-900 hover:border-amber-500 font-bold rounded-xl transition-all"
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

        {/* 5. TRANSPARENCY SECTION - REDESIGNED */}
        <section className="py-24 border-t border-white/5">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <span className="text-emerald-400 font-bold uppercase tracking-widest text-xs mb-4 block">Trust & Verification</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">100% Transparency in Every Donation</h2>
                <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                  We maintain a rigorous auditing process to ensure your Sadqah creates the maximum possible impact. We believe transparency is the foundation of trust.
                </p>
                
                <div className="space-y-8">
                  {[
                    { label: "Direct Aid Execution", value: 85, color: "emerald" },
                    { label: "Ground Logistics", value: 10, color: "amber" },
                    { label: "Administrative Costs", value: 5, color: "slate" }
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-3">
                        <span className="font-bold text-slate-300">{item.label}</span>
                        <span className={`font-black text-${item.color}-400`}>{item.value}%</span>
                      </div>
                      <Progress value={item.value} className="h-2 bg-white/5" indicatorColor={`bg-${item.color}-500`} />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 bg-amber-500/10 blur-[100px] rounded-full -z-10" />
                <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-3xl">
                  <ShieldCheck className="w-16 h-16 text-amber-500 mb-8" />
                  <h3 className="text-3xl font-bold text-white mb-6">Registered & Verified</h3>
                  <p className="text-slate-400 text-lg leading-relaxed mb-8">
                    Gully Classes Foundation is a registered NGO under the Societies Registration Act. We are also eligible for tax exemptions under Section 80G.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex flex-col items-center">
                      <span className="text-white font-bold">80G Certificate</span>
                      <span className="text-slate-500 text-xs mt-1">Tax Exemption</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex flex-col items-center">
                      <span className="text-white font-bold">12A Registered</span>
                      <span className="text-slate-500 text-xs mt-1">Charity Status</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. TESTIMONIALS SECTION */}
        <section className="py-24 bg-white/2">
          <div className="container">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-white mb-20">Voices of Gratitude</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Fatima B.", role: "Beneficiary", quote: "The monthly ration kit has been a blessing. My children no longer sleep hungry." },
                { name: "Abdul R.", role: "Student", quote: "Thanks to the education sponsorship, I can attend school and dream of becoming a teacher." },
                { name: "Zainab M.", role: "Volunteer", quote: "Seeing the smiles on the faces of families when we distribute the kits is the best reward." }
              ].map((testimonial, i) => (
                <div key={i} className="bg-white/5 p-10 rounded-3xl border border-white/5 hover:bg-white/10 transition-all relative group shadow-xl">
                  <Quote className="w-12 h-12 text-amber-500/20 absolute top-8 right-8 group-hover:text-amber-500/40 transition-colors" />
                  <p className="text-slate-300 italic text-lg leading-relaxed mb-8 relative z-10">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FINAL CTA - HIGH IMPACT */}
        <section className="py-32 relative overflow-hidden text-center">
          <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-[#020617]/80 z-10" />
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=80')] bg-cover bg-fixed" />
          </div>
          <div className="container relative z-20 max-w-4xl px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-8">Change a Destiny.</h2>
              <p className="text-xl md:text-2xl text-slate-300 mb-12 font-light leading-relaxed">
                Start your journey of Sadqah today. Bring hope to those who have none.
              </p>
              <Button 
                onClick={() => document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-2xl px-16 py-10 rounded-full font-black transition-all hover:scale-105 shadow-2xl shadow-amber-500/30"
              >
                Donate Now <Coins className="ml-3 w-8 h-8" />
              </Button>
            </motion.div>
          </div>
        </section>
      </Layout>
    </div>
  );
}
