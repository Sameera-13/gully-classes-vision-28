import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";  // assuming you have this or use simple textarea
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
  Briefcase,
  GraduationCap,
  User,
  Mail,
  Phone,
  MapPin,
  FileText
} from "lucide-react";

import { getApiUrl } from "@/lib/api";
import { supabase } from "@/lib/supabase";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LiveDonationTicker } from "@/components/ui/LiveDonationTicker";
import { Helmet } from "react-helmet-async";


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
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { trackViewContent, trackInitiateCheckout, trackPurchase } from "@/lib/metaPixel";

import educationProgram from "@/assets/education-class.jpg";
import ramadanHeroFull from "@/assets/ramadan-main-hero.png";
import aboutTeam from "@/assets/core-team-new.jpg"; // Using as placeholder for donors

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

import logo from "@/assets/gully-classes-logo-new.jpg";
import drPradeepKaur from "@/assets/dr-pradeep-kaur-white.png";
import abdulRabRehmani from "@/assets/abdul-rab-rehmani.png";
import vinodTilwani from "@/assets/vinod-tilwani-final-white.png";
import gayatriShinde from "@/assets/gayatri-shinde-aligned.png";
import gayatriShindeFinal from "@/assets/gayatri-shinde-final.png";
import aishwaryaDonar from "@/assets/Aishwarya-Donar.png";
import salithImage from "@/assets/Salith-Image.png";

// Placeholder Data for Donors
const oneTimeDonors: any[] = [
  { name: "Dr. Pardeep Kaur", amount: "", image: drPradeepKaur, story: "Committed to making a difference." },
];

const monthlyDonors = [
  { name: "Abdul Rab Rehmani", amount: "", image: abdulRabRehmani, story: "Helping us reach more children." },
  { name: "Gayatri Shinde", amount: "", image: gayatriShindeFinal, story: "Committed to making a difference." },
  { name: "Aishwarya", amount: "", image: aishwaryaDonar, story: "Empowering every child with education.", imgClass: "object-[center_18%]" },
  { name: "Salith", amount: "", image: salithImage, story: "Committed to creating lasting impact through consistent support.", imgClass: "object-[center_20%]" },
];


import { useSearchParams } from "react-router-dom";

// ... existing imports ...

// ... existing imports ...
export default function Donate() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawType = searchParams.get("type")?.toLowerCase();
  const rawAmount = searchParams.get("amount");
  const rawFreq = searchParams.get("frequency")?.toLowerCase();

  const [donationType, setDonationType] = useState(
    rawType === "zakat" ? "Zakat" : rawType === "sadqah" ? "Sadqah" : "General"
  );
  const isZakat = donationType === "Zakat";
  const isSadqah = donationType === "Sadqah";

  // ── Meta Pixel: ViewContent (fires once per mount) ──
  const viewContentFired = useRef(false);
  useEffect(() => {
    if (viewContentFired.current) return;
    viewContentFired.current = true;
    trackViewContent({
      content_name: 'Donation Page',
      content_category: rawType === 'zakat' ? 'Zakat' : rawType === 'sadqah' ? 'Sadqah' : 'General',
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [selectedAmount, setSelectedAmount] = useState<number | null>(
    rawAmount ? parseInt(rawAmount) : 1000
  );
  const [customAmount, setCustomAmount] = useState("");
  const [paymentFrequency, setPaymentFrequency] = useState(
    isZakat ? "One-time" : rawFreq === "daily" ? "Daily" : rawFreq === "monthly" ? "Monthly" : "One-time"
  );

  const handleTypeToggle = (type: string) => {
    setDonationType(type);
    if (type === "Zakat") {
      setPaymentFrequency("One-time");
    }
    // Update URL without reload
    const newParams = new URLSearchParams(searchParams);
    if (type === "Zakat") {
      newParams.set("type", "zakat");
    } else if (type === "Sadqah") {
      newParams.set("type", "sadqah");
    } else {
      newParams.delete("type");
    }
    setSearchParams(newParams);
  };

  const [paymentMethod, setPaymentMethod] = useState("UPI");

  const [donorDetails, setDonorDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    pan: ""
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDonorDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Theme Constants
  const themePrimary = isZakat || isSadqah ? "emerald-600" : "primary";
  const themePrimaryText = isZakat || isSadqah ? "text-emerald-600" : "text-primary";
  const themeBgLight = isZakat || isSadqah ? "bg-emerald-50" : "bg-primary/5";
  const themeBorder = isZakat || isSadqah ? "border-emerald-600" : "border-primary";
  const themeBorderLight = isZakat || isSadqah ? "border-emerald-200" : "border-primary/50";
  const themeGradientClass = isZakat || isSadqah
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

  // ... inside Donate component


  // ... existing code

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = customAmount || selectedAmount;

    if (!amount && !customAmount) {
      toast.error("Please select or enter an amount");
      return;
    }

    setLoading(true);

    // ── Meta Pixel: InitiateCheckout ──
    trackInitiateCheckout({
      value: parseInt((customAmount || selectedAmount || 0).toString()),
      currency: 'INR',
      content_name: 'Education Fee Support Donation',
    });

    if (!donorDetails.fullName || !donorDetails.email || !donorDetails.phone) {
      toast.error("Please fill in your basic details (Name, Email, Phone)");
      setLoading(false);
      return;
    }

    const res = await loadRazorpayScript();

    if (!res) {
      toast.error("Razorpay SDK failed to load. Are you online?");
      return;
    }

    try {
      let order: any;

      if (paymentFrequency === "Monthly" || paymentFrequency === "Daily") {
        // Recurring Flow — use standard subscription
        const { data, error } = await supabase.functions.invoke('payment', {
          body: {
            action: 'create-subscription',
            amount: parseInt(amount.toString()),
            frequency: paymentFrequency.toLowerCase(),
            donor_details: donorDetails,
            notes: {
              is_zakat: isZakat,
              purpose: donationType,
              subtype: searchParams.get("subtype") || null
            }
          }
        });

        if (error) {
          console.error("Function Error:", error);
          let detailedError = error.message;

          if (error.context instanceof Response) {
            const status = error.context.status;
            const errorBody = await error.context.json().catch(() => ({}));
            detailedError = errorBody.error || errorBody.message || `Server Error (${status}): ${error.message}`;
          }

          throw new Error(detailedError);
        }
        if (!data) throw new Error("Failed to create subscription");

        order = data; // This will actually be a subscription object

      } else {
        // One-time Payment Flow
        const { data, error } = await supabase.functions.invoke('payment', {
          body: {
            action: 'create-order',
            amount: parseInt(amount.toString()),
            is_zakat: isZakat,
            purpose: donationType,
            subtype: searchParams.get("subtype") || null,
            donor_name: donorDetails.fullName
          }
        });

        if (error) {
          console.error("Function Error:", error);
          let detailedError = error.message;

          if (error.context instanceof Response) {
            const status = error.context.status;
            const errorBody = await error.context.json().catch(() => ({}));
            detailedError = errorBody.error || errorBody.message || `Server Error (${status}): ${error.message}`;
          }

          throw new Error(detailedError);
        }
        if (!data) throw new Error("Failed to create order");

        order = data;
      }

      const isSubscription = paymentFrequency === "Monthly" || paymentFrequency === "Daily";

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: isSubscription ? undefined : order.amount,
        currency: "INR",
        name: "Gully Classes Foundation",
        description: isZakat
          ? "Zakat Donation"
          : (paymentFrequency === "Monthly" ? "Monthly Donation" : "Donation for Education"),
        image: logo,
        order_id: isSubscription ? undefined : order.id,
        subscription_id: isSubscription ? order.id : undefined,
        handler: async function (response: any) {
          try {
            const verifyPayload = {
              action: 'verify-payment',
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_subscription_id: response.razorpay_subscription_id,
              razorpay_signature: response.razorpay_signature,
              amount: parseInt(amount.toString()),
              donor_details: {
                ...donorDetails,
                frequency: paymentFrequency,
                purpose: donationType,
                subtype: searchParams.get("subtype") || null
              },
              is_zakat: isZakat,
              purpose: donationType
            };

            const { data: verifyData, error: verifyError } = await supabase.functions.invoke('payment', {
              body: verifyPayload
            });

            console.log('[Meta Pixel] Verify response:', { verifyData, verifyError });

            // The edge function returns status "success" or "success_but_db_failed".
            // Both mean the Razorpay signature was cryptographically verified.
            const verifyStatus = typeof verifyData === 'string'
              ? verifyData
              : verifyData?.status;

            const isVerified = !verifyError
              && typeof verifyStatus === 'string'
              && verifyStatus.startsWith('success');

            if (!isVerified) throw new Error("Payment verification failed");

            // ── Meta Pixel: Purchase (only after backend confirms verification) ──
            console.log('[Meta Pixel] Firing Purchase event');
            trackPurchase({
              value: parseInt(amount.toString()),
              currency: 'INR',
              transaction_id: response.razorpay_payment_id,
              content_name: 'Education Fee Support Donation',
            });

            // Custom Success Message
            const successMsg = isZakat
              ? `JazakAllah Khair! Zakat Received. Payment ID: ${response.razorpay_payment_id}`
              : paymentFrequency === "Monthly"
                ? `Thank you for your Monthly Donation! ID: ${response.razorpay_payment_id}`
                : `Thank you! Payment Successful. ID: ${response.razorpay_payment_id}`;

            toast.success(successMsg);

            // Clear form
            setCustomAmount("");
            setSelectedAmount(null);

          } catch (err) {
            console.error('[Meta Pixel] Payment verification error:', err);
            toast.error("Payment verification failed, but payment may have been deducted. Please contact support.");
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: donorDetails.fullName || "Donor Name",
          email: donorDetails.email || "donor@example.com",
          contact: donorDetails.phone || "9999999999",
        },
        theme: {
          color: isZakat ? "#059669" : "#3399cc",
        },
        modal: {
          ondismiss: function () {
            toast.info("Payment Cancelled");
          }
        }
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();

    } catch (error: any) {
      console.error("Payment Error:", error);
      toast.error(`Payment Error: ${error.message || "Unknown error occurred"}`);
    }
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>{isZakat ? "Donate Zakat in Mumbai | Team" : "Donate Now | Gully Classes Foundation"}</title>
        <meta name="description" content={isZakat
          ? "Pay Zakat in Mumbai with our Team. Empower underprivileged children through your Zakat & Fitra. Trusted NGO with 100% Transparency."
          : "Support education in Mumbai. Donate and help transform the lives of children in slums through our Team."
        } />
        <meta name="keywords" content={`Team, Zakat Mumbai, Donate to NGO Mumbai, Clean Mumbai Initiative, ${isZakat ? 'Zakat al-Fitr Mumbai, Zakat al-Mal' : 'Charity Mumbai'}`} />
      </Helmet>
      <Layout>
        <LiveDonationTicker />
        <PageHero
          title={isZakat ? "Donate Zakat" : "Donate Now"}
          subtitle={isZakat ? "Purify Your Wealth" : "Transform a Life"}
          description={isZakat
            ? "Your Zakat has the power to transform lives. We ensure 100% of your Zakat reaches the most deserving categories."
            : "Your contribution can change a child's future. Every rupee counts towards building a brighter tomorrow."
          }
          backgroundImage={isZakat ? ramadanHeroFull : educationProgram}
          gradientClass={themeGradientClass}
        />

        {/* Donation Section */}
        <section className="py-12 md:py-16 bg-background relative overflow-hidden">
          {/* Decorative background blur */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />

          <div className="container px-4 md:px-6 max-w-[1240px] mx-auto relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Donation Form - Takes 7 cols */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-7 card-elevated p-6 md:p-8 border border-border/40 shadow-xl"
              >
                <h2 className="text-2xl font-bold font-display text-foreground mb-6">
                  Choose Your Impact
                </h2>

                <div className="mb-8">
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                    Donation Type
                  </label>
                  <div className="flex p-1 bg-muted rounded-xl gap-1">
                    {["General", "Zakat", "Sadqah"].map((type) => (
                      <button
                        key={type}
                        onClick={() => handleTypeToggle(type)}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${donationType === type
                          ? (type === 'Zakat' || type === 'Sadqah' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-primary text-white shadow-sm')
                          : "text-muted-foreground hover:text-foreground"
                          }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {!isZakat && (
                  <div className="mb-8">
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                      Donation Frequency
                    </label>
                    <div className="flex p-1 bg-muted rounded-xl gap-1">
                      {(isSadqah ? ["One-time", "Daily", "Monthly"] : ["One-time", "Monthly"]).map((freq) => (
                        <button
                          key={freq}
                          onClick={() => setPaymentFrequency(freq)}
                          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${paymentFrequency === freq
                            ? "bg-white text-primary shadow-sm ring-1 ring-black/5"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Amount Selection */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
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
                      {selectedAmount === item.amount && (
                        <motion.div
                          layoutId="activeAmount"
                          className="absolute inset-0 bg-primary/5 -z-10"
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Or enter custom amount {paymentFrequency === "Monthly" ? "(Monthly)" : ""}
                  </label>
                  <div className="relative group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold group-focus-within:text-primary transition-colors">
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

                {/* Donor Details Form (80G) */}
                <div className="mb-8 bg-muted/30 p-5 rounded-2xl border border-border/50">
                  <div className="flex items-center gap-2 mb-4 text-primary">
                    <FileText className="w-5 h-5" />
                    <h3 className="font-bold">Donor Details (for 80G Receipt)</h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Full Name *</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          name="fullName"
                          value={donorDetails.fullName}
                          onChange={handleInputChange}
                          placeholder="Your Name"
                          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Email *</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          name="email"
                          value={donorDetails.email}
                          onChange={handleInputChange}
                          placeholder="name@example.com"
                          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Phone *</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          name="phone"
                          value={donorDetails.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210"
                          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">PAN Card (Optional)</Label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          name="pan"
                          value={donorDetails.pan}
                          onChange={handleInputChange}
                          placeholder="ABCDE1234F"
                          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm uppercase"
                        />
                      </div>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Address *</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <textarea
                          name="address"
                          value={donorDetails.address}
                          onChange={handleInputChange}
                          placeholder="Your full address for tax receipt..."
                          rows={2}
                          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Options */}
                <div className="mb-8">
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                    Payment Method
                  </label>
                  <div className="flex gap-3">
                    {[
                      { id: "UPI", icon: Smartphone },
                      { id: "Card", icon: CreditCard },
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
                  disabled={loading}
                >
                  <Heart className="w-5 h-5 fill-white text-white" />
                  <span>
                    {isZakat ? "Donate Zakat" : "Donate"} ₹{customAmount || selectedAmount?.toLocaleString() || "0"}
                    {paymentFrequency === "Monthly" && !isZakat ? " / Monthly" : ""}
                  </span>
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

              {/* Impact Breakdown - Takes 5 cols */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-5 lg:sticky lg:top-32"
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
              </motion.div>
            </div >
          </div >
        </section >

        {/* --- IMPACT MAKERS / DONORS SECTION --- */}
        {/* --- IMPACT MAKERS / DONORS SECTION --- */}
        <section className={isZakat ? "hidden" : "py-12 md:py-20 bg-muted/30"}>
          <div className="container-tight">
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  {monthlyDonors.map((donor, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group bg-background p-4 sm:p-6 rounded-xl shadow-sm border border-border/50 flex flex-col items-center text-center gap-4 hover:shadow-md transition-all"
                    >
                      <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-colors duration-300">
                        <img
                          src={donor.image}
                          alt={donor.name}
                          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${donor.imgClass || ''}`}
                        />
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  {oneTimeDonors.map((donor, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group bg-background p-4 sm:p-6 rounded-xl shadow-sm border border-border/50 flex flex-col items-center text-center gap-4 hover:shadow-md transition-all"
                    >
                      <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary transition-colors duration-300">
                        <img
                          src={donor.image}
                          alt={donor.name}
                          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${donor.imgClass || ''}`}
                        />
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
        <section className={isZakat ? "hidden" : "py-12 md:py-20 section-gradient"}>
          <div className="container-tight">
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

        {/* Bank Details Section */}
        <section className={`py-12 md:py-20 ${isZakat ? 'bg-emerald-900' : 'bg-gradient-hero'} text-white`}>
          <div className="container-tight text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
                Direct Bank Transfer
              </h2>
              <p className="text-xl opacity-90 mb-10">
                Prefer a direct transfer? You can donate directly to our bank account.
              </p>

              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-left md:text-center shadow-xl">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div className="space-y-4">
                    <div className="p-5 bg-black/20 rounded-2xl border border-white/10 hover:bg-black/30 transition-colors">
                      <p className="text-xs uppercase tracking-widest opacity-70 mb-1 font-semibold">Account Name</p>
                      <p className="text-lg md:text-xl font-bold font-display text-white">Gully Classes Foundation</p>
                    </div>
                    <div className="p-5 bg-black/20 rounded-2xl border border-white/10 hover:bg-black/30 transition-colors">
                      <p className="text-xs uppercase tracking-widest opacity-70 mb-1 font-semibold">Bank Name</p>
                      <p className="text-lg md:text-xl font-bold font-display text-white">Yes Bank</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 bg-black/20 rounded-2xl border border-white/10 hover:bg-black/30 transition-colors">
                      <p className="text-xs uppercase tracking-widest opacity-70 mb-1 font-semibold">Account Number</p>
                      <p className="text-xl md:text-2xl font-bold font-mono tracking-wide text-white">045994600000259</p>
                    </div>
                    <div className="p-5 bg-black/20 rounded-2xl border border-white/10 hover:bg-black/30 transition-colors">
                      <p className="text-xs uppercase tracking-widest opacity-70 mb-1 font-semibold">IFSC Code</p>
                      <p className="text-xl md:text-2xl font-bold font-mono tracking-wide text-white">YESB0000459</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 text-center">
                  <p className="text-sm opacity-80 flex flex-col md:flex-row items-center justify-center gap-2">
                    <span>For 80G receipt, please share transaction details at:</span>
                    <a href="mailto:info@gcfindia.in" className="font-bold underline decoration-white/30 hover:decoration-white transition-all">info@gcfindia.in</a>
                  </p>
                </div>
              </div>

            </motion.div>
          </div>
        </section>
      </Layout>
    </div>
  );
}
