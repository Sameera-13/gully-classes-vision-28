import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export const FloatingDonateButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(true);
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 z-50 md:bottom-8"
                >
                    <Link to="/donate?type=zakat" className="block w-full md:w-auto">
                        <Button
                            size="lg"
                            className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 py-6 text-lg md:text-xl font-bold font-display shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 border-2 border-white/10"
                        >
                            Donate Zakat <Heart className="w-5 h-5 fill-current" />
                        </Button>
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
