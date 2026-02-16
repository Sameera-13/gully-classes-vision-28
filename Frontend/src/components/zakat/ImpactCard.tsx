import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface ImpactCardProps {
    amount: number;
    title: string;
    description: string;
    icon: React.ElementType;
    isSelected?: boolean;
    onClick: (amount: number) => void;
}

export const ImpactCard = ({ amount, title, description, icon: Icon, isSelected, onClick }: ImpactCardProps) => {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onClick(amount)}
            className={`relative w-full p-6 text-left border-2 rounded-xl transition-all duration-200 group
        ${isSelected
                    ? "border-emerald-600 bg-emerald-50 shadow-md"
                    : "border-slate-200 hover:border-emerald-300 bg-white hover:shadow-sm"
                }`}
        >
            {isSelected && (
                <div className="absolute top-4 right-4 text-emerald-600 bg-emerald-100 p-1 rounded-full">
                    <Check size={16} strokeWidth={3} />
                </div>
            )}

            <div className={`p-3 rounded-lg w-fit mb-4 transition-colors ${isSelected ? "bg-emerald-200 text-emerald-800" : "bg-slate-100 text-slate-600 group-hover:bg-emerald-100 group-hover:text-emerald-700"
                }`}>
                <Icon size={24} />
            </div>

            <h3 className="text-2xl font-bold text-emerald-950 font-display mb-1">
                ₹{amount.toLocaleString()}
            </h3>

            <p className="font-semibold text-slate-800 mb-2">{title}</p>

            <p className="text-sm text-slate-500 leading-relaxed">
                {description}
            </p>
        </motion.button>
    );
};
