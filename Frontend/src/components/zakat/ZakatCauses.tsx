import { motion } from "framer-motion";
import { BookOpen, Droplets, Users, HeartHandshake, ArrowRight } from "lucide-react";

const causes = [
    {
        id: "education",
        title: "Education",
        description: "Empowering children with quality education and supplies.",
        icon: BookOpen,
        color: "text-blue-600",
        bg: "bg-blue-50"
    },
    {
        id: "hygiene",
        title: "Women Hygiene",
        description: "Providing dignity and health support to women.",
        icon: Droplets,
        color: "text-pink-600",
        bg: "bg-pink-50"
    },
    {
        id: "youth",
        title: "Youth Development",
        description: "Skill training and mentorship for a better future.",
        icon: Users,
        color: "text-amber-600",
        bg: "bg-amber-50"
    },
    {
        id: "community",
        title: "Community Relief",
        description: "Emergency aid and ration support for families.",
        icon: HeartHandshake,
        color: "text-emerald-600",
        bg: "bg-emerald-50"
    }
];

export const ZakatCauses = () => {
    return (
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="container px-4 mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-emerald-600 font-semibold tracking-wider uppercase text-sm mb-3 block">
                        Our Impact Areas
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">
                        Where Your Zakat Goes
                    </h2>
                    <p className="text-slate-600 text-lg">
                        We strategically allocate Zakat to programs with the highest long-term impact on the community.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {causes.map((cause, index) => (
                        <motion.div
                            key={cause.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-emerald-100"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${cause.bg} flex items-center justify-center mb-6 transition-transform group-hover:rotate-6 duration-300`}>
                                <cause.icon className={`w-7 h-7 ${cause.color}`} />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors">
                                {cause.title}
                            </h3>

                            <p className="text-slate-600 mb-6 leading-relaxed">
                                {cause.description}
                            </p>

                            <div className="flex items-center text-emerald-600 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                                Learn More <ArrowRight className="w-4 h-4 ml-1" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
