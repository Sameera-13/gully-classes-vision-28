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
  Award,
  Briefcase // Added Briefcase
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const zakatAccordionData = [
  {
    id: "item-1",
    title: "Higher Education Scholarships",
    icon: GraduationCap,
    content: "Providing financial aid to deserving students pursuing professional degrees in Medicine, Engineering, and other fields to empower the next generation."
  },
  {
    id: "item-2",
    title: "Orphans & Poor Basic Education",
    icon: BookOpen,
    content: "Supporting the basic education of orphans and children from impoverished families, covering school fees, books, and uniforms."
  },
  {
    id: "item-3",
    title: "Self-Employment Support",
    icon: Briefcase,
    content: "Empowering individuals with tools, equipment, or small capital to start their own businesses and become financially independent."
  },
  {
    id: "item-4",
    title: "Ulema Livelihood Assistance",
    icon: Users,
    content: "Providing support to scholars and religious teachers who dedicate their lives to serving the community but lack sufficient income."
  },
  {
    id: "item-5",
    title: "Feeding the Poor & Needy",
    icon: Heart,
    content: "Distributing food packs and essential rations to the most vulnerable families, ensuring no one goes to sleep hungry."
  }
];
import { useState } from "react";
import { toast } from "sonner";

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


import { useSearchParams } from "react-router-dom";

// ... existing imports ...

// ... existing imports ...

export default function Donate() {
  const [searchParams] = useSearchParams();
  const rawType = searchParams.get("type");
  const isZakat = rawType?.toLowerCase() === "zakat";

  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentFrequency, setPaymentFrequency] = useState("Monthly");
  const [paymentMethod, setPaymentMethod] = useState("Card");

  // Theme Constants
  const themePrimary = isZakat ? "emerald-600" : "primary";
  const themePrimaryText = isZakat ? "text-emerald-600" : "text-primary";
  const themeBgLight = isZakat ? "bg-emerald-50" : "bg-primary/5";
  const themeBorder = isZakat ? "border-emerald-600" : "border-primary";
  const themeBorderLight = isZakat ? "border-emerald-200" : "border-primary/50";
  const themeGradientClass = isZakat
    ? "bg-gradient-to-b from-emerald-900/90 via-emerald-800/80 to-emerald-900/90"
    : undefined; // Default blue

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
        toast.error("Subscription flow requires specific backend setup. Using One-time for now.");
        return;
      } else {
        // Handle One-time Payment Flow
        const response = await fetch("/api/create-order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ amount }),
        });

        const order = await response.json();

        if (!response.ok) {
          throw new Error(order.error || "Failed to create order");
        }

        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency,
          name: "Gully Classes Foundation",
          description: isZakat ? "Zakat Donation" : "Donation for Education",
          image: "https://www.gcfindia.in/logo.png",
          order_id: order.id,
          handler: async function (response: any) {
            try {
              const verifyResponse = await fetch("/api/verify-payment", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              });

              const verifyData = await verifyResponse.json();

              if (!verifyResponse.ok || verifyData.status !== "success") {
                throw new Error("Payment verification failed");
              }

              // Custom Success Message
              const successMsg = isZakat
                ? `Zakat Received! Payment ID: ${response.razorpay_payment_id}`
                : `Payment Successful! Payment ID: ${response.razorpay_payment_id}`;

              toast.success(successMsg);
            } catch (err) {
              console.error(err);
              toast.error("Payment verification failed");
            }
          },
          prefill: {
            name: "Donor Name",
            email: "donor@example.com",
            contact: "9999999999",
          },
          theme: {
            color: isZakat ? "#059669" : "#3399cc",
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
        title={isZakat ? "Donate Zakat" : "Donate Now"}
        subtitle={isZakat ? "Purify Your Wealth" : "Transform a Life"}
        description={isZakat
          ? "Your Zakat has the power to transform lives. We ensure 100% of your Zakat reaches the most deserving categories."
          : "Your contribution can change a child's future. Every rupee counts towards building a brighter tomorrow."
        }
        backgroundImage={educationProgram}
        gradientClass={themeGradientClass}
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
              <div className={`flex p-1 rounded-xl mb-6 ${isZakat ? 'bg-emerald-50' : 'bg-secondary/10'}`}>
                {["Monthly", "One-time"].map((frequency) => (
                  <button
                    key={frequency}
                    onClick={() => setPaymentFrequency(frequency as any)}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${paymentFrequency === frequency
                      ? `${isZakat ? 'bg-emerald-600' : 'bg-primary'} text-white shadow-sm`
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
                      ? `${themeBorder} ${themeBgLight}`
                      : "border-border hover:border-border/80"
                      }`}
                  >
                    <span className={`text-2xl font-bold font-display ${themePrimaryText}`}>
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
                    className={`w-full pl-8 pr-4 py-3 border rounded-xl outline-none focus:ring-2 ${isZakat ? 'focus:ring-emerald-600 focus:border-emerald-600' : 'focus:ring-primary focus:border-primary'}`}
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
                        ? `${themeBorder} ${themeBgLight}`
                        : "border-border hover:border-border/80"
                        }`}
                    >
                      <method.icon
                        className={`w-5 h-5 ${paymentMethod === method.id ? themePrimaryText : "text-muted-foreground"}`}
                      />
                      <span
                        className={`font-medium ${paymentMethod === method.id ? "text-foreground" : "text-muted-foreground"}`}
                      >
                        {method.id}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleDonate}
                className={`w-full btn-hero gap-2 ${isZakat ? 'bg-emerald-600 hover:bg-emerald-700' : 'btn-secondary'}`}
              >
                <Heart className="w-5 h-5 fill-white text-white" />
                Donate ₹{customAmount || selectedAmount?.toLocaleString() || "0"}
              </Button>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                {trustBadges.map((badge) => (
                  <span
                    key={badge}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full ${themeBgLight} ${themePrimaryText}`}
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
              {!isZakat && (
                <>
                  <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 bg-secondary/20 text-secondary-dark">
                    Where Your Money Goes
                  </span>

                  <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
                    Transparent Fund Allocation
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    We believe in complete transparency. Here's exactly how your donation creates impact:
                  </p>
                </>
              )}

              {isZakat ? (
                <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden">
                  <Accordion type="single" collapsible className="w-full">
                    {zakatAccordionData.map((item) => (
                      <AccordionItem key={item.id} value={item.id} className="border-emerald-100 last:border-0">
                        <AccordionTrigger className="px-6 py-4 hover:bg-emerald-50/50 hover:no-underline [&[data-state=open]]:bg-emerald-50">
                          <div className="flex items-center gap-3 text-left">
                            <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                              <item.icon className="w-5 h-5" />
                            </div>
                            <span className="font-bold text-emerald-900 text-lg">{item.title}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4 pt-2 text-muted-foreground bg-emerald-50/20">
                          {item.content}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ) : (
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
              )}
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  className={`h-full rounded-full ${isZakat ? 'bg-emerald-500' : 'bg-gradient-primary'}`}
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
          </div >
        </div >
      </section >

    {/* --- IMPACT MAKERS / DONORS SECTION --- */ }
    < section className = { isZakat? "hidden": "py-20 bg-muted/30" } >
      {/* ... content ... */ }
    </section >

    {/* Why Donate */ }
    < section className = { isZakat? "hidden": "py-20 section-gradient" } >
      {/* ... content ... */ }
    </section >

    {/* Other Ways to Help */ }
    < section className = {`py-20 ${isZakat ? 'bg-emerald-900' : 'bg-gradient-hero'}`
}>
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
        <Button className={`btn-hero ${isZakat ? 'bg-white text-emerald-900 hover:bg-emerald-50' : 'btn-secondary'}`}>
          Volunteer Instead
        </Button>
        <Button
          className={`btn-hero text-white border-2 ${isZakat ? 'bg-emerald-800 border-emerald-600 hover:bg-emerald-700' : 'bg-primary border-primary hover:bg-primary/90'}`}
        >
          Share Our Story
        </Button>
      </div>
    </motion.div>
  </div>
      </section >
    </Layout >
  );
}
