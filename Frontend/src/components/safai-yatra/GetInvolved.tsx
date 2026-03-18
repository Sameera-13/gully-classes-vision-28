import { motion } from "framer-motion";
import { Users, Building, HandCoins, Mic } from "lucide-react";
import { Link } from "react-router-dom";
import WhatsAppCommunity from "./WhatsAppCommunity";

const options = [
    {
        title: "Volunteer Registration",
        desc: "Join our on-ground teams and get your hands dirty for a cleaner coast.",
        icon: Users,
        link: "/volunteer",
        color: "text-orange-600",
        bg: "bg-orange-50",
        border: "hover:border-orange-200"
    },
    {
        title: "Partner With Us",
        desc: "NGOs, institutions, and corporations can join forces to expand our impact.",
        icon: Building,
        link: "/partners",
        color: "text-cyan-600",
        bg: "bg-cyan-50",
        border: "hover:border-cyan-200"
    },
    {
        title: "Sponsor a Location",
        desc: "Fund the cleanup operations and logistics for a specific beach on our route.",
        icon: HandCoins,
        link: "/donate",
        color: "text-emerald-600",
        bg: "bg-emerald-50",
        border: "hover:border-emerald-200"
    },
    {
        title: "Influencer Collaboration",
        desc: "Use your platform to amplify our message and drive volunteer signups.",
        icon: Mic,
        link: "/contact",
        color: "text-violet-600",
        bg: "bg-violet-50",
        border: "hover:border-violet-200"
    }
];

const GetInvolved = () => {
    return (
        <section className="py-12 lg:py-20 bg-slate-50" id="get-involved">
            <div className="container px-4 mx-auto">
                <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display">
                        How You Can Help
                    </h2>
                    <p className="text-lg text-slate-600">
                        Whether you want to clean physically, support financially, or amplify digitally — there is a role for everyone in the Safai Yatra.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {options.map((opt, idx) => (
                        <motion.div
                            key={opt.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                        >
                            <Link
                                to={opt.link}
                                className={`block h-full bg-white p-8 rounded-3xl border-2 border-slate-100 ${opt.border} transition-colors group relative overflow-hidden`}
                            >
                                <div className={`w-14 h-14 rounded-2xl ${opt.bg} ${opt.color} flex items-center justify-center mb-6`}>
                                    <opt.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-800">
                                    {opt.title}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                    {opt.desc}
                                </p>

                                <div className={`font-bold text-sm ${opt.color} flex items-center mt-auto`}>
                                    Take Action <span className="ml-1 group-hover:translate-x-1 transition-transform">&rarr;</span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <WhatsAppCommunity />
            </div>
        </section>
    );
};

export default GetInvolved;
