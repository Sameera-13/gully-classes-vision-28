import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
    BookOpen,
    Users,
    PawPrint,
    Leaf,
    HandHelping
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
    {
        name: "Education",
        slug: "education-support-program",
        icon: BookOpen,
        color: "bg-blue-500",
        lightColor: "bg-blue-50"
    },
    {
        name: "Women Empowerment",
        slug: "women-empowerment",
        icon: Users,
        color: "bg-pink-500",
        lightColor: "bg-pink-50"
    },
    {
        name: "Animal",
        slug: "animal-welfare",
        icon: PawPrint,
        color: "bg-emerald-500",
        lightColor: "bg-emerald-50"
    },
    {
        name: "Environment",
        slug: "environment-protection",
        icon: Leaf,
        color: "bg-green-600",
        lightColor: "bg-green-50"
    },
    {
        name: "Poverty",
        slug: "poverty-alleviation",
        icon: HandHelping,
        color: "bg-orange-500",
        lightColor: "bg-orange-50"
    }
];

export const ProgramNavigation = () => {
    const location = useLocation();
    const currentSlug = location.pathname.split("/").pop();

    return (
        <div className="w-full bg-white/50 backdrop-blur-md sticky top-20 z-30 border-b border-border py-4">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap justify-center gap-3 md:gap-6">
                    {navigationItems.map((item) => {
                        const isActive = currentSlug === item.slug;
                        return (
                            <Link
                                key={item.slug}
                                to={`/programs/${item.slug}`}
                                className="group"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={cn(
                                        "flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full border transition-all duration-300",
                                        isActive
                                            ? cn("border-transparent text-white shadow-md", item.color)
                                            : "border-border bg-white text-muted-foreground hover:border-primary/30 hover:shadow-sm"
                                    )}
                                >
                                    <item.icon className={cn(
                                        "w-4 h-4",
                                        isActive ? "text-white" : "text-primary"
                                    )} />
                                    <span className="text-sm font-bold font-display uppercase tracking-wider whitespace-nowrap">
                                        {item.name}
                                    </span>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
