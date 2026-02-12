import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Heart,
    ArrowRight,
    Users,
    Map
} from "lucide-react";
import { Link } from "react-router-dom";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

// Contact page component
export default function Contact() {
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            name: `${formData.get("firstName")} ${formData.get("lastName")}`,
            email: formData.get("email") as string,
            subject: formData.get("subject") as string,
            message: formData.get("message") as string,
            // Phone is not in the messages table schema yet, or we can append it to message
        };

        try {
            const { error } = await supabase.from("messages").insert([data]);

            if (error) throw error;

            toast.success("Message sent successfully! We'll get back to you soon.");
            (e.target as HTMLFormElement).reset();
        } catch (error: any) {
            console.error("Error sending message:", error);
            toast.error("Failed to send message. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <PageHero
                title="Contact Us"
                subtitle="We’re here to help—reach out for queries, support, or partnership opportunities."
                backgroundImage="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80"
            />

            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <SectionTitle
                        subtitle="Contact Us"
                        title="We're Here to Help"
                        description="Have a question or want to get involved? Reach out to us through any of the following channels."
                    />

                    <div className="grid lg:grid-cols-3 gap-12 mt-12">
                        {/* Contact Information */}
                        <div className="space-y-8">
                            <Card className="border-none shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-2">Our Location</h3>
                                        <p className="text-muted-foreground">
                                            Behind Nagori Madina Sweets, Azad Nagar,
                                            <br />
                                            Ghatkopar West, Mumbai 400086
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-none shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-2">Phone Number</h3>
                                        <p className="text-muted-foreground">
                                            +91 9323263322
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-none shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-2">Email Address</h3>
                                        <p className="text-muted-foreground">
                                            info@gcfindia.in
                                            <br />
                                            gullyclasses@gmail.com
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-none shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Clock className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-2">Working Hours</h3>
                                        <p className="text-muted-foreground">
                                            Monday - Saturday: 9:00 AM - 9:00 PM
                                            <br />
                                            Sunday: Closed
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <Card className="h-full border-none shadow-lg">
                                <CardContent className="p-8">
                                    <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">First Name</label>
                                                <Input name="firstName" placeholder="John" required disabled={loading} />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">Last Name</label>
                                                <Input name="lastName" placeholder="Doe" required disabled={loading} />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">Email</label>
                                                <Input name="email" type="email" placeholder="john@example.com" required disabled={loading} />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">Phone</label>
                                                <Input name="phone" placeholder="+91 98765 43210" disabled={loading} />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Subject</label>
                                            <Input name="subject" placeholder="How can we help?" required disabled={loading} />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Message</label>
                                            <Textarea
                                                name="message"
                                                placeholder="Type your message here..."
                                                className="min-h-[150px]"
                                                required
                                                disabled={loading}
                                            />
                                        </div>

                                        <Button type="submit" className="w-full md:w-auto btn-primary" disabled={loading}>
                                            {loading ? "Sending..." : "Send Message"}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* New Contact Location Section */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Column - Impact */}
                        <div className="space-y-8">
                            <div>
                                <span className="inline-block px-4 py-1.5 bg-secondary/20 text-secondary-dark rounded-full text-sm font-semibold mb-4">
                                    Visit Us
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-6">
                                    Experience Our Impact <span className="text-primary">Firsthand</span>
                                </h2>
                                <p className="text-muted-foreground text-lg leading-relaxed">
                                    Come see the smiles we're creating every day. Visit our center to witness the transformative power of education and community support in action. We welcome volunteers, partners, and well-wishers to join our journey.
                                </p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <AnimatedCounter
                                    end={200000}
                                    suffix="+"
                                    label="Lives Touched"
                                    icon={<Heart className="w-6 h-6" />}
                                />
                                <AnimatedCounter
                                    end={5}
                                    suffix="+"
                                    label="Centers Active"
                                    icon={<Map className="w-6 h-6" />}
                                />
                            </div>

                            <div className="flex flex-wrap gap-4 pt-4">
                                <Link to="/donate">
                                    <Button className="btn-primary gap-2">
                                        <Heart className="w-4 h-4" />
                                        Support Our Cause
                                    </Button>
                                </Link>
                                <Link to="/get-involved">
                                    <Button variant="outline" className="btn-outline gap-2">
                                        <Users className="w-4 h-4" />
                                        Join as Volunteer
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Right Column - Map */}
                        <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-xl border border-white/20">
                            <iframe
                                src="https://maps.google.com/maps?q=Gully%20Classes%20Foundation%2C%20Behind%20Nagori%20Madina%20Sweets%2C%20Azad%20Nagar%2C%20Ghatkopar%20west%2C%20Mumbai%20400086&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full h-full"
                            ></iframe>

                            {/* Custom Location Card Overlay */}
                            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-sm">Gully Classes Foundation</h4>
                                        <p className="text-xs text-muted-foreground">Behind Nagori Madina Sweets, Azad Nagar, Ghatkopar west, Mumbai 400086</p>
                                    </div>
                                </div>
                                <Button size="sm" className="btn-secondary text-xs" onClick={() => window.open('https://www.google.com/maps/dir//Gully+Classes+Foundation+(Mumbai),+MADINA+MASJID,+Behind+Nagori+Madina+Sweets+NG+51-9%2F10+(B)+AKBARLALA+COMPOUND,+B%2FH,+DVS+Rd,+Azad+Nagar,+Ghatkopar+West,+Mumbai,+Maharashtra+400086/@19.0967628,72.8861227,14.78z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3be7c9b0fc2944db:0x57e851db57c453c5!2m2!1d72.8953797!2d19.0906853?entry=ttu&g_ep=EgoyMDI2MDExOS4wIKXMDSoASAFQAw%3D%3D', '_blank')}>
                                    Get Directions <ArrowRight className="w-3 h-3 ml-1" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
