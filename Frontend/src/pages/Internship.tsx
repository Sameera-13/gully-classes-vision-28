import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Briefcase,
    GraduationCap,
    Users,
    CheckCircle,
    Clock,
    MapPin,
} from "lucide-react";
import { toast } from "sonner";
import aboutTeam from "@/assets/core-team-new.jpg";

const internshipRoles = [
    {
        icon: Users,
        title: "Community Outreach Intern",
        description: "Engage with local communities, conduct surveys, and help organize awareness drives.",
        department: "Operations",
        duration: "3 months",
    },
    {
        icon: GraduationCap,
        title: "Education Program Intern",
        description: "Assist teachers, develop learning materials, and mentor students in our learning centers.",
        department: "Education",
        duration: "3-6 months",
    },
    {
        icon: Briefcase,
        title: "Non-Profit Management",
        description: "Learn the ropes of NGO operations, fundraising, and project management.",
        department: "Administration",
        duration: "6 months",
    },
];

const internshipBenefits = [
    "Certificate of Internship",
    "Letter of Recommendation",
    "Mentorship from Industry Leaders",
    "Hands-on Project Experience",
    "Skill Development Workshops",
    "Networking Opportunities",
];

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Internship() {
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            first_name: formData.get("firstName"),
            last_name: formData.get("lastName"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            college: formData.get("college"),
            role: formData.get("role"), // Select needs 'name' prop
            cover_letter: formData.get("coverLetter"),
        };

        try {
            const { error } = await supabase.from("internships").insert([data]);

            if (error) throw error;

            toast.success("Application submitted successfully! We will contact you shortly.");
            (e.target as HTMLFormElement).reset();
        } catch (error: any) {
            console.error("Error submitting application:", error);
            toast.error("Failed to submit. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <PageHero
                title="Intern With Us"
                subtitle="Jumpstart Your Career"
                description="Gain real-world experience while making a tangible impact in the lives of underprivileged children."
                backgroundImage={aboutTeam}
            />

            {/* Program Overview */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <SectionTitle
                        subtitle="Our Program"
                        title="Grow With Purpose"
                        description="Our internship program is designed to provide you with practical skills, meaningful work, and a chance to contribute to social change."
                    />

                    <div className="grid md:grid-cols-3 gap-8">
                        {internshipRoles.map((role, index) => (
                            <motion.div
                                key={role.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card-elevated p-8 border-t-4 border-secondary group hover:border-primary transition-colors"
                            >
                                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 text-secondary-dark group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                    <role.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold font-display text-foreground mb-2">
                                    {role.title}
                                </h3>
                                <div className="text-sm font-semibold text-primary mb-4">
                                    {role.department}
                                </div>
                                <p className="text-muted-foreground mb-6">
                                    {role.description}
                                </p>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-4">
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        {role.duration}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MapPin className="w-4 h-4" />
                                        Mumbai
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Application Form & Benefits */}
            <section className="py-20 section-gradient">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">

                        {/* Benefits Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="sticky top-24"
                        >
                            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                                Why Intern?
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
                                What You'll Gain
                            </h2>
                            <p className="text-muted-foreground mb-8 text-lg">
                                We believe in investing in our interns. You'll not only contribute to our mission but also build a strong foundation for your future career.
                            </p>

                            <div className="bg-background rounded-2xl p-8 shadow-sm border border-border">
                                <ul className="space-y-4">
                                    {internshipBenefits.map((benefit) => (
                                        <li key={benefit} className="flex items-start gap-3">
                                            <div className="mt-1 bg-green-100 p-1 rounded-full">
                                                <CheckCircle className="w-4 h-4 text-green-600" />
                                            </div>
                                            <span className="text-foreground font-medium">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>


                        {/* Application Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="card-elevated p-8"
                        >
                            <h3 className="text-2xl font-bold font-display text-foreground mb-6">
                                Apply for Internship
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">First Name</Label>
                                        <Input name="firstName" placeholder="Jane" required disabled={loading} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName">Last Name</Label>
                                        <Input name="lastName" placeholder="Smith" required disabled={loading} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input name="email" type="email" placeholder="jane@college.edu" required disabled={loading} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input name="phone" type="tel" placeholder="+91 98765 43210" required disabled={loading} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="college">College / University</Label>
                                    <Input name="college" placeholder="Mumbai University" required disabled={loading} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="role">Preferred Role</Label>
                                    <Select name="role" required>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="outreach">Community Outreach</SelectItem>
                                            <SelectItem value="education">Education Program</SelectItem>
                                            <SelectItem value="management">Non-Profit Management</SelectItem>
                                            <SelectItem value="marketing">Social Media & Marketing</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="coverLetter">Why do you want to intern with us?</Label>
                                    <Textarea
                                        name="coverLetter"
                                        placeholder="Tell us about your motivation and what you hope to learn..."
                                        rows={5}
                                        required
                                        disabled={loading}
                                    />
                                </div>

                                <Button type="submit" className="w-full btn-primary py-6 text-lg" disabled={loading}>
                                    {loading ? "Submitting..." : "Submit Application"}
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
