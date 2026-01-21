import { motion } from "framer-motion";

const partners = [
  { name: "UNICEF", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Logo_of_UNICEF.svg/200px-Logo_of_UNICEF.svg.png" },
  { name: "Save The Children", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/86/Save_the_Children_logo.svg/200px-Save_the_Children_logo.svg.png" },
  { name: "World Vision", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0a/World_Vision_logo.svg/200px-World_Vision_logo.svg.png" },
  { name: "CRY", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/30/Child_Rights_and_You_logo.svg/200px-Child_Rights_and_You_logo.svg.png" },
  { name: "Teach For India", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b3/Teach_For_India_Logo.png/200px-Teach_For_India_Logo.png" },
  { name: "Pratham", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4e/Pratham_Education_Foundation_logo.png/200px-Pratham_Education_Foundation_logo.png" },
];

export function PartnerCarousel() {
  return (
    <div className="relative overflow-hidden py-8">
      <motion.div
        className="flex gap-16 items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            duration: 20,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          },
        }}
      >
        {[...partners, ...partners].map((partner, index) => (
          <div
            key={`${partner.name}-${index}`}
            className="flex-shrink-0 h-16 w-32 flex items-center justify-center partner-logo"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ))}
      </motion.div>
      {/* Gradient Overlays */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />
    </div>
  );
}
