import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ProgramProps {
    program: {
        icon: any;
        title: string;
        description: string;
        image: string;
        content?: React.ReactNode;
        summary?: string;
        features: string[];
        imageClassName?: string;
        slug?: string;
    };
    index: number;
}

export const ProgramCard = ({ program, index }: ProgramProps) => {


    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`grid lg:grid-cols-2 gap-12 items-start ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
        >
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative sticky top-24 group">
                    <div className="overflow-hidden rounded-2xl shadow-xl">
                        <img
                            src={program.image}
                            alt={program.title}
                            className={`w-full object-cover aspect-[4/3] transform group-hover:scale-105 transition-transform duration-700 ${program.imageClassName || ""}`}
                        />
                    </div>
                    <div className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4 w-16 h-16 md:w-24 md:h-24 bg-secondary rounded-xl -z-10 group-hover:rotate-6 transition-transform duration-300" />
                </div>
            </div>

            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-primary mb-6">
                    <program.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold font-display text-foreground mb-4">
                    {program.title}
                </h3>

                {/* Summary / Introduction */}
                <div className="text-muted-foreground text-lg mb-6">
                    {program.summary ? (
                        <p>{program.summary}</p>
                    ) : (
                        <p>{program.description}</p>
                    )}
                </div>

                <Link to={`/programs/${program.slug}`}>
                    <Button
                        className="mt-6 btn-primary group"
                    >
                        View Details <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </Link>
            </div>
        </motion.div>
    );
};
