import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Heart, Droplets, BookOpen, Stethoscope, ArrowRight, ShieldCheck, PieChart, Users, CheckCircle2 } from "lucide-react";
import feedFamilies from "@/assets/feed-families.png";

const causes = [
  {
    title: "Feed Families",
    description: "Provide monthly ration kits to families struggling to afford daily meals.",
    image: feedFamilies,
    goal: 50000,
    raised: 35000,
    icon: <Heart className="w-5 h-5" />
  },
  {
    title: "Educate Children",
    description: "Sponsor education kits, fees, and school supplies for underprivileged kids.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
    goal: 100000,
    raised: 45000,
    icon: <BookOpen className="w-5 h-5" />
  },
  {
    title: "Medical Emergency",
    description: "Support critical medical treatments for those who cannot afford hospital bills.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80",
    goal: 150000,
    raised: 25000,
    icon: <Stethoscope className="w-5 h-5" />
  }
];

export default function Sadqah() {
  const navigate = useNavigate();
  const [sadaqahType, setSadaqahType] = useState<"nafl" | "wajib">("nafl");
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState<string>("");

  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Helmet>
        <title>Sadqah Donation | Gully Classes Foundation</title>
        <meta name="description" content="Give Sadqah and change lives. Support our causes to feed families, educate children, and bring hope." />
      </Helmet>
      
      <Layout>
        {/* 1. HERO SECTION */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-emerald-950/80 z-10" />
            <img 
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&q=80" 
              alt="Charity" 
              className="w-full h-full object-cover object-center"
            />
          </div>
          
          <div className="container relative z-20 text-center px-4 md:px-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <div className="inline-block mb-6 px-4 py-1.5 bg-amber-500/20 border border-amber-400/50 rounded-full backdrop-blur-sm">
                <span className="text-amber-400 font-medium tracking-wide uppercase text-sm">Sadaqah Jariyah</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-display leading-tight">
                Give Sadqah. <br className="hidden md:block" />
                <span className="text-amber-400">Change Lives Today.</span>
              </h1>
              <p className="text-lg md:text-2xl text-slate-200 mb-10 font-light max-w-2xl mx-auto leading-relaxed">
                Your small contribution can feed families, support education, and bring lasting hope to those in need.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-amber-500 hover:bg-amber-600 text-emerald-950 text-lg px-8 py-6 rounded-full font-semibold transition-all hover:scale-105"
                >
                  Donate Now
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => document.getElementById('featured-causes')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white/10 hover:bg-white/20 text-white border-white/30 text-lg px-8 py-6 rounded-full font-semibold transition-all backdrop-blur-md"
                >
                  View Causes
                </Button>
              </div>
            </motion.div>
          </div>
          
          {/* Islamic geometric pattern overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent z-20 pointer-events-none" />
        </section>

        {/* 3. DONATION PROGRESS SECTION */}
        <section className="py-12 bg-white border-b border-slate-200 relative -mt-16 z-30 mx-4 md:mx-auto max-w-5xl rounded-2xl shadow-xl">
          <div className="px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Total Raised</p>
                <h3 className="text-3xl md:text-4xl font-bold text-emerald-800">₹1,25,000</h3>
              </div>
              
              <div className="flex flex-col justify-center">
                <div className="flex justify-between text-sm mb-2 font-medium">
                  <span className="text-emerald-700">62% Funded</span>
                  <span className="text-slate-500">Goal: ₹2,00,000</span>
                </div>
                <Progress value={62} className="h-3 bg-emerald-100" indicatorColor="bg-emerald-600" />
              </div>
              
              <div className="md:text-right">
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Generous Donors</p>
                <h3 className="text-3xl md:text-4xl font-bold text-emerald-800">842</h3>
              </div>
            </div>
          </div>
        </section>

        {/* 4. QUICK DONATION SECTION */}
        <section id="donate-form" className="py-20 bg-slate-50">
          <div className="container max-w-4xl">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100">
              <div className="bg-emerald-900 px-8 py-6 text-center">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Make a Quick Donation</h2>
                <p className="text-emerald-100">Every rupee counts towards a better tomorrow.</p>
              </div>
              
              <div className="p-8 md:p-12">
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
                  <div className="inline-flex bg-slate-100 p-1 rounded-full w-full sm:w-auto">
                    <button 
                      onClick={() => setSadaqahType("nafl")}
                      className={`flex-1 sm:flex-none px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${sadaqahType === "nafl" ? "bg-white shadow-md text-emerald-800" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      Nafl (Voluntary)
                    </button>
                    <button 
                      onClick={() => setSadaqahType("wajib")}
                      className={`flex-1 sm:flex-none px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${sadaqahType === "wajib" ? "bg-white shadow-md text-emerald-800" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      Wajib (Obligatory)
                    </button>
                  </div>

                  <div className="hidden sm:block w-px h-8 bg-slate-200"></div>

                  <div className="inline-flex bg-slate-100 p-1 rounded-full w-full sm:w-auto">
                    <button 
                      onClick={() => setDonationType("one-time")}
                      className={`flex-1 sm:flex-none px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${donationType === "one-time" ? "bg-white shadow-md text-emerald-800" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      One-Time
                    </button>
                    <button 
                      onClick={() => setDonationType("monthly")}
                      className={`flex-1 sm:flex-none px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${donationType === "monthly" ? "bg-white shadow-md text-emerald-800" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      Monthly
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[100, 500, 1000, 5000].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => handleAmountClick(amount)}
                      className={`py-4 rounded-xl font-bold text-lg transition-all border-2 ${selectedAmount === amount ? "border-emerald-600 bg-emerald-50 text-emerald-800" : "border-slate-200 text-slate-600 hover:border-emerald-300 hover:bg-emerald-50/50"}`}
                    >
                      ₹{amount}
                    </button>
                  ))}
                </div>

                <div className="mb-8">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-lg">₹</span>
                    <Input 
                      type="number" 
                      placeholder="Custom Amount" 
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      className="pl-8 py-6 text-lg rounded-xl border-2 focus-visible:ring-emerald-600"
                    />
                  </div>
                </div>

                {sadaqahType === "wajib" && (
                  <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm text-center">
                    <strong>Wajib Sadaqah</strong> includes obligatory donations such as Fitrana (Zakat al-Fitr), Kaffarah, and Fidya.
                  </div>
                )}

                <Button 
                  onClick={() => {
                    const amount = customAmount || selectedAmount;
                    navigate(`/donate?amount=${amount}&type=sadqah&subtype=${sadaqahType}&frequency=${donationType}`);
                  }}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-lg py-6 rounded-xl font-bold transition-all shadow-lg shadow-emerald-200"
                >
                  Donate {selectedAmount ? `₹${selectedAmount}` : customAmount ? `₹${customAmount}` : ""} as {sadaqahType === "nafl" ? "Nafl" : "Wajib"} Sadaqah
                </Button>
                
                <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% Secure Payment. 80G Tax Exemption Available.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FEATURED CAUSES */}
        <section id="featured-causes" className="py-20 bg-white">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-amber-500 font-semibold uppercase tracking-wider text-sm mb-2 block">Where It Goes</span>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">Featured Causes</h2>
              <div className="w-24 h-1 bg-amber-400 mx-auto rounded-full" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {causes.map((cause, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx} 
                  className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-all group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={cause.image} alt={cause.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-emerald-800 p-2 rounded-full shadow-sm">
                      {cause.icon}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl mb-2 text-slate-900">{cause.title}</h3>
                    <p className="text-slate-600 text-sm mb-6 line-clamp-2">{cause.description}</p>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-xs font-semibold mb-2">
                        <span className="text-emerald-700">₹{cause.raised.toLocaleString()}</span>
                        <span className="text-slate-500">₹{cause.goal.toLocaleString()}</span>
                      </div>
                      <Progress value={(cause.raised / cause.goal) * 100} className="h-2 bg-slate-100" indicatorColor="bg-amber-500" />
                    </div>
                    
                    <Button 
                      onClick={() => {
                        setSelectedAmount(cause.goal - cause.raised > 0 ? cause.goal - cause.raised : 1000);
                        document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      variant="outline" 
                      className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 font-semibold rounded-lg"
                    >
                      Donate to Cause
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. IMPACT NUMBERS */}
        <section className="py-16 bg-emerald-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl opacity-50" />
          
          <div className="container relative z-10">
            <div className="grid md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-emerald-800">
              <div className="py-4">
                <div className="text-amber-400 font-bold text-4xl mb-2">₹100</div>
                <div className="text-emerald-100 font-medium">Provides 1 Nutritious Meal</div>
              </div>
              <div className="py-4">
                <div className="text-amber-400 font-bold text-4xl mb-2">₹500</div>
                <div className="text-emerald-100 font-medium">Supports 1 Family for a Week</div>
              </div>
              <div className="py-4">
                <div className="text-amber-400 font-bold text-4xl mb-2">₹1000</div>
                <div className="text-emerald-100 font-medium">Sponsors 1 Child's Education</div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. IMPACT STORY */}
        <section className="py-20 bg-slate-50">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="rounded-3xl overflow-hidden shadow-2xl relative">
                <img src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&q=80" alt="Impact Story" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                  <p className="text-white font-medium text-lg leading-relaxed">
                    "With your support, we helped 80 families with food and essentials in local communities during the hardest times."
                  </p>
                </div>
              </div>
              
              <div>
                <span className="text-emerald-600 font-bold uppercase tracking-wider text-sm mb-2 block">Real Impact</span>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6">See How Your Sadqah Transforms Lives</h2>
                <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                  Every contribution you make goes directly towards creating a sustainable change. Our volunteers work tirelessly on the ground to ensure your Sadqah reaches those who need it the most, exactly when they need it.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Zero administrative fee deduction from Sadqah funds",
                    "Direct delivery to verified beneficiaries",
                    "Regular impact reports sent to donors"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 py-6 font-semibold">
                  Read More Stories <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. TRANSPARENCY & 9. TRUST */}
        <section className="py-20 bg-white">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">100% Transparency</h2>
              <p className="text-slate-600">We believe in complete openness about where your money goes.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-slate-800">Program Execution (Direct Aid)</span>
                      <span className="font-bold text-emerald-600">85%</span>
                    </div>
                    <Progress value={85} className="h-2 bg-slate-100" indicatorColor="bg-emerald-500" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-slate-800">Logistics & Ground Operations</span>
                      <span className="font-bold text-amber-500">10%</span>
                    </div>
                    <Progress value={10} className="h-2 bg-slate-100" indicatorColor="bg-amber-400" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-slate-800">Administrative</span>
                      <span className="font-bold text-slate-500">5%</span>
                    </div>
                    <Progress value={5} className="h-2 bg-slate-100" indicatorColor="bg-slate-400" />
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
                <ShieldCheck className="w-12 h-12 text-emerald-600 mb-6" />
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Secure & Verified</h3>
                <p className="text-slate-600 mb-8">
                  All transactions are secured with industry-standard 256-bit encryption. We are a registered NGO under the Societies Registration Act and hold a valid 80G certificate for tax exemptions.
                </p>
                <div className="flex gap-4 items-center opacity-70 grayscale">
                  {/* Payment Icons Placeholder */}
                  <div className="h-8 w-16 bg-slate-300 rounded"></div>
                  <div className="h-8 w-16 bg-slate-300 rounded"></div>
                  <div className="h-8 w-16 bg-slate-300 rounded"></div>
                  <div className="h-8 w-16 bg-slate-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. TESTIMONIALS */}
        <section className="py-20 bg-emerald-50">
          <div className="container">
            <h2 className="text-3xl font-display font-bold text-center text-slate-900 mb-12">Voices of Gratitude</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Fatima B.", role: "Beneficiary", quote: "The monthly ration kit has been a blessing. My children no longer sleep hungry." },
                { name: "Abdul R.", role: "Student", quote: "Thanks to the education sponsorship, I can attend school and dream of becoming a teacher." },
                { name: "Zainab M.", role: "Volunteer", quote: "Seeing the smiles on the faces of families when we distribute the kits is the best reward." }
              ].map((testimonial, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100 relative">
                  <div className="text-amber-400 text-4xl absolute top-4 right-6 font-serif">"</div>
                  <p className="text-slate-700 italic mb-6 relative z-10">{testimonial.quote}</p>
                  <div>
                    <h4 className="font-bold text-emerald-900">{testimonial.name}</h4>
                    <span className="text-sm text-emerald-600">{testimonial.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. FINAL CTA */}
        <section className="py-24 bg-emerald-900 relative overflow-hidden text-center">
          <div className="absolute inset-0 opacity-10">
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=80')] bg-cover bg-center" />
          </div>
          <div className="container relative z-10 max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Even ₹10 can make a difference.</h2>
            <p className="text-xl text-emerald-100 mb-10 font-light">
              Start your Sadqah journey today and bring light into someone's life.
            </p>
            <Button 
              onClick={() => document.getElementById('donate-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-amber-500 hover:bg-amber-600 text-emerald-950 text-xl px-12 py-8 rounded-full font-bold transition-all hover:scale-105 shadow-xl shadow-amber-500/20"
            >
              Donate Now
            </Button>
          </div>
        </section>
      </Layout>
    </div>
  );
}
