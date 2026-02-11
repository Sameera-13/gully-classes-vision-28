import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
  Heart,
  BookOpen,
  Users,
  Home,
  Shield,
  CheckCircle,
  CreditCard,
  Banknote,
  Smartphone,
  Star,
  Award
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

import educationProgram from "@/assets/education-class.jpg";
import aboutTeam from "@/assets/about-team.jpg"; // Using as placeholder for donors

const donationAmounts = [
  { amount: 100, impact: "Contributes to daily school supplies" },
  { amount: 500, impact: "Provides books for 1 child for a year" },
  { amount: 1000, impact: "Sponsors education for 1 child for a month" },
  { amount: 2000, impact: "Supports nutrition and healthcare for a child" },
];

const impactBreakdown = [
  {
    icon: BookOpen,
    percentage: 40,
    label: "Educational Materials",
    description: "Books, stationery, uniforms",
  },
  {
    icon: Users,
    percentage: 30,
    label: "Teacher Salaries",
    description: "Qualified, dedicated educators",
  },
  {
    icon: Home,
    percentage: 20,
    label: "Infrastructure",
    description: "Learning centers, equipment",
  },
  {
    icon: Heart,
    percentage: 10,
    label: "Child Welfare",
    description: "Nutrition, healthcare, counseling",
  },
];

const trustBadges = [
  "50% Tax Exempt (80G)",
  "Audited Annually",
  "CSR Compliant",
];

import drPradeepKaur from "@/assets/dr-pradeep-kaur-white.png";
import abdulRabRehmani from "@/assets/abdul-rab-rehmani.png";
import vinodTilwani from "@/assets/vinod-tilwani-final-white.png";

// Placeholder Data for Donors
const oneTimeDonors: any[] = [
  { name: "Dr. Pardeep Kaur", amount: "", image: gayatriShinde, story: "Committed to making a difference." },
];

import gayatriShinde from "@/assets/gayatri-shinde-aligned.png";
import gayatriShindeFinal from "@/assets/gayatri-shinde-final.png";

const monthlyDonors = [
  { name: "Abdul Rab Rehmani", amount: "", image: abdulRabRehmani, story: "Helping us reach more children." },
  { name: "Gayatri Shinde", amount: "", image: gayatriShindeFinal, story: "Committed to making a difference." },
];


export default function Donate() {
  console.log("Donate Component Loaded - v1.4");
  console.log("API URL:", import.meta.env.VITE_API_URL);

  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentFrequency, setPaymentFrequency] = useState("Monthly");
  const [paymentMethod, setPaymentMethod] = useState("Card");

  // Dynamic script loader for Razorpay
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const handleDonate = async () => {
    const amount = customAmount || selectedAmount;

    if (!amount) {
      toast.error("Please enter a valid amount");
      return;
    }

    const res = await loadRazorpayScript();

    if (!res) {
      toast.error("Razorpay SDK failed to load. Are you online?");
      return;
    }

    try {
      if (paymentFrequency === "Monthly") {
        // Handle Subscription Flow
        const { data, error } = await supabase.functions.invoke('razorpay', {
          body: { action: 'create_subscription', amount }
        });

        if (error) throw error;



        const options = {
          key: data.key_id,
          subscription_id: data.subscription_id,
          name: "Gully Classes Foundation",
          description: "Monthly Donation",
          image: "https://www.gcfindia.in/logo.png",
          handler: async function (response: any) {
            try {
              const verifyParams = {
                action: 'verify_payment',
                razorpay_order_id: response.razorpay_order_id || data.subscription_id, // Subscription ID acts as Order ID here
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              };

              const { data: verifyData, error: verifyError } = await supabase.functions.invoke('razorpay', {
                body: verifyParams
              });

              if (verifyError || verifyData?.status !== 'success') {
                throw new Error('Payment verification failed');
              }

              toast.success(`Subscription Successful! Payment ID: ${response.razorpay_payment_id}`);
            } catch (err) {
              console.error(err);
              toast.error('Payment verification failed');
            }
          },
          prefill: {
            name: "Donor Name",
            email: "donor@example.com",
            contact: "9999999999",
          },
          theme: {
            color: "#3399cc",
          },
        };

        const paymentObject = new (window as any).Razorpay(options);
        paymentObject.open();

      } else {
        // Handle One-time Payment Flow
        const { data: order, error } = await supabase.functions.invoke('razorpay', {
          body: { action: 'create_order', amount }
        });

        if (error) throw error;



        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency,
          name: "Gully Classes Foundation",
          description: "Donation for Education",
          image: "https://www.gcfindia.in/logo.png",
          order_id: order.id,
          handler: async function (response: any) {
            try {
              const { data: verifyData, error: verifyError } = await supabase.functions.invoke('razorpay', {
                body: {
                  action: 'verify_payment',
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature
                }
              });

              if (verifyError || verifyData?.status !== 'success') {
                throw new Error('Payment verification failed');
              }

              toast.success(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
            } catch (err) {
              console.error(err);
              toast.error('Payment verification failed');
            }
          },
          prefill: {
            name: "Donor Name",
            email: "donor@example.com",
            contact: "9999999999",
          },
          theme: {
            color: "#3399cc",
          },
        };

        const paymentObject = new (window as any).Razorpay(options);
        paymentObject.open();
      }
    } catch (error: any) {
      console.error("Payment Error:", error);
      toast.error(`Payment Error: ${error.message || "Unknown error occurred"}`);
    }
  };

  return (
    <Layout>
      <PageHero
        title="Donate Now"
        subtitle="Transform a Life"
        description="Your contribution can change a child's future. Every rupee counts towards building a brighter tomorrow."
        backgroundImage={educationProgram}
      />

      {/* Donation Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Donation Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card-elevated p-8"
            >
              <h2 className="text-2xl font-bold font-display text-foreground mb-6">
                Choose Your Impact
              </h2>

              {/* Payment Frequency */}
              <div className="flex p-1 bg-secondary/10 rounded-xl mb-6">
                {["Monthly", "One-time"].map((frequency) => (
                  <button
                    key={frequency}
                    onClick={() => setPaymentFrequency(frequency as any)}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${paymentFrequency === frequency
                      ? "bg-primary text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                      }`}
                  >
                    {frequency}
                  </button>
                ))}
              </div>

              {/* Amount Selection */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {donationAmounts.map((item) => (
                  <button
                    key={item.amount}
                    onClick={() => {
                      setSelectedAmount(item.amount);
                      setCustomAmount("");
                    }}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${selectedAmount === item.amount
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                      }`}
                  >
                    <span className="text-2xl font-bold text-primary font-display">
                      ₹{item.amount.toLocaleString()}
                    </span>
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Or enter custom amount {paymentFrequency === "Monthly" ? "(Monthly)" : ""}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    placeholder="Enter amount"
                    className="w-full pl-8 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                  />
                </div>
              </div>

              {/* Payment Options */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-3">
                  Payment Method
                </label>
                <div className="flex gap-3">
                  {[
                    { id: "Card", icon: CreditCard },
                    { id: "UPI", icon: Smartphone },
                    { id: "Bank", icon: Banknote },
                  ].map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex-1 py-3 px-4 rounded-xl border-2 flex items-center justify-center gap-2 transition-colors ${paymentMethod === method.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                        }`}
                    >
                      <method.icon
                        className={`w-5 h-5 ${paymentMethod === method.id ? "text-primary" : "text-muted-foreground"
                          }`}
                      />
                      <span
                        className={`font-medium ${paymentMethod === method.id ? "text-foreground" : "text-muted-foreground"
                          }`}
                      >
                        {method.id}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleDonate}
                className="w-full btn-secondary btn-hero gap-2"
              >
                <Heart className="w-5 h-5 fill-white text-white" />
                Donate ₹{customAmount || selectedAmount?.toLocaleString() || "0"}
              </Button>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                {trustBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/5 text-primary text-xs font-medium rounded-full"
                  >
                    <Shield className="w-3 h-3" />
                    {badge}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Impact Breakdown */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-secondary/20 text-secondary-dark rounded-full text-sm font-semibold mb-4">
                Where Your Money Goes
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
                Transparent Fund Allocation
              </h2>
              <p className="text-muted-foreground mb-8">
                We believe in complete transparency. Here's exactly how your
                donation creates impact:
              </p>

              <div className="space-y-6">
                {impactBreakdown.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-foreground">
                          {item.label}
                        </h4>
                        <span className="text-primary font-bold">
                          {item.percentage}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percentage}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          className="h-full bg-gradient-primary rounded-full"
                        />
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- IMPACT MAKERS / DONORS SECTION --- */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Community"
            title="Our Impact Makers"
            description="We are deeply grateful for the changemakers who support our mission."
          />

          <div className="grid md:grid-cols-2 gap-12 mt-12">
            {/* Monthly Donors */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-secondary/10 rounded-full">
                  <Award className="w-6 h-6 text-secondary-dark" />
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground">Monthly Donors</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {monthlyDonors.map((donor, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-background p-6 rounded-xl shadow-sm border border-border/50 flex flex-col items-center text-center gap-4"
                  >
                    <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-primary/10">
                      <img src={donor.image} alt={donor.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-lg">{donor.name}</h4>
                      {donor.amount && <p className="text-primary font-bold text-md mb-2">{donor.amount}</p>}
                      <p className="text-muted-foreground text-sm italic">"{donor.story}"</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* One-Time Donors */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-display text-foreground">Regular Donors</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {oneTimeDonors.map((donor, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-background p-6 rounded-xl shadow-sm border border-border/50 flex flex-col items-center text-center gap-4"
                  >
                    <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-primary/10">
                      <img src={donor.image} alt={donor.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-lg">{donor.name}</h4>
                      {donor.amount && <p className="text-primary font-bold text-md mb-2">{donor.amount}</p>}
                      <p className="text-muted-foreground text-sm italic">"{donor.story}"</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Donate */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
                Why Donate to Gully Classes?
              </h2>
              <p className="text-muted-foreground text-lg">
                Your support directly impacts children's lives and creates
                generational change.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Every rupee is tracked and accounted for",
                "Regular impact updates and reports",
                "Visit our centers and meet the children",
                "Tax benefits under Section 80G",
                "100% of donations go to programs",
                "Transparent financial statements",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm"
                >
                  <CheckCircle className="w-6 h-6 text-secondary-dark flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Other Ways to Help */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-6">
              Can't Donate Right Now?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              There are many ways to support our mission. Share our story,
              volunteer your time, or help us find partners.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button className="btn-secondary btn-hero">Volunteer Instead</Button>
              <Button
                className="btn-hero bg-primary text-white hover:bg-primary/90 border-2 border-primary"
              >
                Share Our Story
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
