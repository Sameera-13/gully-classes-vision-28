import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/button";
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
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import educationProgram from "@/assets/education-program.jpg";

const donationAmounts = [
  { amount: 500, impact: "Provides books for 1 child for a year" },
  { amount: 1000, impact: "Sponsors education for 1 child for a month" },
  { amount: 5000, impact: "Funds a child's complete annual supplies" },
  { amount: 10000, impact: "Sponsors 2 children for 6 months" },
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
  "100% Tax Exempt (80G)",
  "FCRA Registered",
  "Audited Annually",
  "CSR Compliant",
];

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState("");

  const handleDonate = () => {
    const amount = customAmount || selectedAmount;
    toast.success(`Thank you for your donation of ₹${amount}!`, {
      description: "You'll receive a confirmation email shortly.",
    });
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

              {/* Amount Selection */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {donationAmounts.map((item) => (
                  <button
                    key={item.amount}
                    onClick={() => {
                      setSelectedAmount(item.amount);
                      setCustomAmount("");
                    }}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedAmount === item.amount
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="text-2xl font-bold text-primary font-display">
                      ₹{item.amount.toLocaleString()}
                    </span>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.impact}
                    </p>
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Or enter custom amount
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
                  <button className="flex-1 py-3 px-4 rounded-xl border-2 border-primary bg-primary/5 flex items-center justify-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" />
                    <span className="font-medium">Card</span>
                  </button>
                  <button className="flex-1 py-3 px-4 rounded-xl border-2 border-border hover:border-primary/50 flex items-center justify-center gap-2 transition-colors">
                    <Smartphone className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium">UPI</span>
                  </button>
                  <button className="flex-1 py-3 px-4 rounded-xl border-2 border-border hover:border-primary/50 flex items-center justify-center gap-2 transition-colors">
                    <Banknote className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium">Bank</span>
                  </button>
                </div>
              </div>

              <Button
                onClick={handleDonate}
                className="w-full btn-secondary btn-hero gap-2"
              >
                <Heart className="w-5 h-5" />
                Donate ₹{customAmount || selectedAmount?.toLocaleString() || "0"}
              </Button>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center gap-3 mt-6">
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
                variant="outline"
                className="btn-hero border-2 border-white text-white hover:bg-white hover:text-primary"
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
