import { motion } from "framer-motion";
import { User, Quote } from "lucide-react";

// Placeholder data - replace with real stories
const stories = [
    {
        name: "Ayesha",
        age: "12",
        location: "Govandi",
        impact: "Now attending school regularly",
        story: "Used to pick rags to support her family. Your Zakat provided her with books, uniform, and school fees.",
        image: null // Add image path if available
    },
    {
        name: "Rehana",
        age: "34",
        location: "Kurla",
        impact: "Started a small tailoring business",
        story: "A widow with 3 children. Zakat funds bought her a sewing machine, empowering her to earn a dignified livelihood.",
        image: null
    },
    {
        name: "Sameer",
        age: "09",
        location: "Dharavi",
        impact: "Recovered from malnutrition",
        story: "Suffered from severe malnutrition. Zakat support provided medical care and nutritious food for 6 months.",
        image: null
    }
];

export const SuccessStories = () => {
    return (
        <section className="py-20 bg-emerald-900 text-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Real Lives Changed</h2>
                    <p className="text-emerald-100/80 max-w-2xl mx-auto">
                        Behind every number is a human story. See who your Zakat is helping today.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {stories.map((story, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-emerald-800/50 backdrop-blur-sm p-8 rounded-2xl border border-emerald-700/50 relative group hover:bg-emerald-800 transition-all"
                        >
                            <Quote className="absolute top-6 right-6 text-emerald-600/30 w-12 h-12" />

                            <div className="w-16 h-16 rounded-full bg-emerald-200/20 flex items-center justify-center mb-6">
                                {story.image ? (
                                    <img src={story.image} alt={story.name} className="w-full h-full object-cover rounded-full" />
                                ) : (
                                    <User className="text-emerald-200 w-8 h-8" />
                                )}
                            </div>

                            <h3 className="text-xl font-bold mb-1">{story.name}</h3>
                            <p className="text-emerald-300 text-sm mb-4">{story.location} • {story.age} years old</p>

                            <div className="bg-emerald-950/30 px-3 py-1 rounded-full text-xs font-semibold text-emerald-200 w-fit mb-4">
                                {story.impact}
                            </div>

                            <p className="text-emerald-100/70 leading-relaxed italic">
                                "{story.story}"
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
