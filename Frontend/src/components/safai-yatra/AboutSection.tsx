import { motion } from "framer-motion";
import { Waves, Recycle, Users, Sprout } from "lucide-react";

const principles = [
    {
        icon: Waves,
        title: "Ocean Protection",
        desc: "Removing plastic and debris from marine ecosystems to protect coastal biodiversity.",
        color: "text-cyan-600",
        bg: "bg-cyan-50"
    },
    {
        icon: Recycle,
        title: "Waste Management",
        desc: "Categorizing collected waste and forwarding recyclables to authorized facilities.",
        color: "text-orange-600",
        bg: "bg-orange-50"
    },
    {
        icon: Users,
        title: "Community Unity",
        desc: "Bringing together locals, students, and corporates for a shared environmental goal.",
        color: "text-violet-600",
        bg: "bg-violet-50"
    },
    {
        icon: Sprout,
        title: "Sustainability",
        desc: "Educating communities on long-term sustainable habits to prevent future pollution.",
        color: "text-emerald-600",
        bg: "bg-emerald-50"
    }
];

const AboutSection = () => {
    return (
        <section className="pt-12 pb-20 md:pt-16 md:pb-24 bg-slate-50 relative overflow-hidden">
            <div className="container px-4 mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-2xl"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display tracking-tight">
                            More than just a cleanup. <br />
                            <span className="text-orange-500">It's a Movement.</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            Safai Yatra is a 22-day environmental movement led by Gully Classes Foundation, uniting youth, students, and community members across Mumbai, Navi Mumbai, and Thane. Through 22 structured clean-up drives at beaches, lakes, mangroves, and public spaces, the initiative aims to address the growing waste crisis while inspiring hands-on civic responsibility.
                        </p>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            More than just a cleanup campaign, Safai Yatra is a citywide call to action. By combining grassroots participation, daily impact reporting, and collaborative partnerships, the movement seeks to create visible environmental change and build a culture of long-term sustainability within local communities.
                        </p>

                        <div className="inline-flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 ring-4 ring-emerald-50">
                                <span className="font-bold text-xl">22</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900">Days of Action</h4>
                                <p className="text-sm text-slate-500">Non-stop Restoration</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Grid of principles */}
                    <div className="grid sm:grid-cols-2 gap-6 relative">
                        {/* Decorative background blob */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-cyan-100 via-emerald-50 to-orange-50 rounded-full blur-3xl opacity-50 -z-10" />

                        {principles.map((item, idx) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl shadow-slate-200/20 border border-white hover:-translate-y-1 transition-transform duration-300"
                            >
                                <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-6`}>
                                    <item.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                                <p className="text-slate-600 leading-relaxed text-sm">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;
