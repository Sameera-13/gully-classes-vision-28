import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface InitiativeCardProps {
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  href?: string;
  index?: number;
}

export function InitiativeCard({
  title,
  description,
  image,
  icon,
  href = "/our-work",
  index = 0,
}: InitiativeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-elevated group overflow-hidden"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4 w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-secondary-foreground shadow-secondary">
          {icon}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold font-display mb-3 text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground mb-4 line-clamp-3">{description}</p>
        <Link
          to={href}
          className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
        >
          Learn More
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}
