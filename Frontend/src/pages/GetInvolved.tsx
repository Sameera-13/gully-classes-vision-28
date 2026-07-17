import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import QRCode from "react-qr-code";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Users,
  Handshake,
  GraduationCap,
  Heart,
  Clock,
  MapPin,
  Calendar,
  CheckCircle,
  HeartHandshake,
} from "lucide-react";
import { toast } from "sonner";

const opportunities = [
  {
    icon: Users,
    title: "Volunteer Teacher",
    description:
      "Share your knowledge and skills with children. Teach subjects like English, Math, Science, or life skills.",
    commitment: "4-6 hours/week",
    location: "Learning Centers",
  },
  {
    icon: Handshake,
    title: "Corporate Volunteer",
    description:
      "Organize team volunteering events, mentorship sessions, or skill-sharing workshops.",
    commitment: "Flexible",
    location: "On-site or Virtual",
  },
  {
    icon: GraduationCap,
    title: "Internship Program",
    description:
      "Gain hands-on experience in education, community development, or nonprofit management.",
    commitment: "3-6 months",
    location: "Mumbai Office",
  },
  {
    icon: Heart,
    title: "Event Support",
    description:
      "Help organize and execute fundraising events, awareness campaigns, and celebrations.",
    commitment: "Event-based",
    location: "Various",
  },
  {
    icon: HeartHandshake,
    title: "Zakat Contribution",
    description:
      "Fulfill your religious obligation and transform lives by contributing your Zakat to our education and community projects.",
    commitment: "One-time or Periodic",
    location: "Online / Bank Transfer",
    href: "/zakat",
  },
];

const volunteerBenefits = [
  "Certificate of appreciation",
  "Letter of recommendation",
  "Training and development",
  "Networking opportunities",
  "Impact visibility",
  "Flexible scheduling",
];

import { supabase } from "@/lib/supabase";
import { useState } from "react";

// ... existing imports

export default function GetInvolved() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      interest: formData.get("interest"),
      message: formData.get("message"),
    };

    try {
      const { error } = await supabase.from("volunteers").insert([data]);

      if (error) throw error;

      toast.success("Thank you for your interest! We'll get back to you soon.");
      (e.target as HTMLFormElement).reset();
    } catch (error: any) {
      console.error("Error submitting form:", error);
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <PageHero
        title="Get Involved"
        subtitle="Make a Difference"
        description="Join our community of changemakers and contribute your time, skills, and passion to transform lives."
      />

      {/* Opportunities */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionTitle
            subtitle="Volunteer Opportunities"
            title="Ways to Contribute"
            description="Choose how you'd like to make an impact based on your interests and availability."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {opportunities.map((opportunity, index) => (
              <motion.div
                key={opportunity.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-elevated p-8 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                    <opportunity.icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold font-display text-foreground mb-2">
                      {opportunity.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {opportunity.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4 text-primary" />
                        {opportunity.commitment}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-4 h-4 text-primary" />
                        {opportunity.location}
                      </div>
                    </div>
                    {opportunity.href && (
                      <Link to={opportunity.href} className="mt-6 block">
                        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                          Learn More & Contribute
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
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

      {/* Benefits */}
      <section className="py-20 section-gradient">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-secondary/20 text-secondary-dark rounded-full text-sm font-semibold mb-4">
                Why Volunteer?
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
                Benefits of Volunteering
              </h2>
              <p className="text-muted-foreground mb-8">
                Volunteering with Gully Classes Foundation is not just about
                giving—it's about growing together. Here's what you gain:
              </p>
              <ul className="grid grid-cols-2 gap-4">
                {volunteerBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-secondary-dark flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Volunteer Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card-elevated p-8"
            >
              <h3 className="text-2xl font-bold font-display text-foreground mb-6">
                Register as a Volunteer
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" name="first_name" placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" name="last_name" placeholder="Doe" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="interest">Area of Interest</Label>
                  <Select name="interest">
                    <SelectTrigger>
                      <SelectValue placeholder="Select an area" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="teaching">Teaching</SelectItem>
                      <SelectItem value="mentoring">Mentoring</SelectItem>
                      <SelectItem value="events">Event Support</SelectItem>
                      <SelectItem value="corporate">Corporate Volunteering</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Tell us about yourself</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Share your skills, experience, and why you want to volunteer..."
                    rows={4}
                  />
                </div>
                <Button type="submit" className="w-full btn-primary" disabled={loading}>
                  {loading ? "Submitting..." : "Submit Application"}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-6">
              Corporate Partnerships
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Looking for meaningful CSR engagement? Partner with us for employee
              volunteering, program sponsorship, or skill-based support.
            </p>
            <Button className="btn-secondary btn-hero gap-2">
              <Handshake className="w-5 h-5" />
              Explore Partnership Options
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
