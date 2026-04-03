import { motion } from "framer-motion";

import firstsourceLogo from "@/assets/firstsource-logo.png";
import svatantraLogo from "@/assets/svatantra-housing-logo.png";
import futureGeneraliLogo from "@/assets/future-generali-logo.png";
import relianceLogo from "@/assets/reliance-logo-new.png";
import freePressJournalLogo from "@/assets/free-press-journal-logo.jpg";
import shemarooLogo from "@/assets/shemaroo-logo.jpg";
import lorealLogo from "@/assets/loreal-india-logo-v2.jpg";
import connectForLogo from "@/assets/connect-for-logo.png";
import chezubaLogo from "@/assets/chezuba-logo.jpg";
import giveIndiaLogo from "@/assets/give-india-logo.jpg";
import hurmatLogo from "@/assets/hurmat-e-taleem-logo.jpg";
import tajTheTreesLogo from "@/assets/taj-the-trees-logo.jpg";
import riverCleanupLogo from "@/assets/river-cleanup-logo.png";
import unitedWayLogo from "@/assets/united_way_mumbai_logo.png";
import plasticfreeLogo from "@/assets/plasticfree.png";
import earthdayLogo from "@/assets/earthday.png";
import plasticFishermanLogo from "@/assets/plasticfisherman-logo.png";
import tataMumbaiMarathonLogo from "@/assets/tata-mumbai-marathon-logo.png";
import bhumiLogo from "@/assets/bhumi-logo.png";
import shumeiLogo from "@/assets/Shumie-India.jpg";
import bmcLogo from "@/assets/bmc-logo.jpg";
import rjclgLogo from "@/assets/rj_clg_logo.png";
import kjSomaiyaLogo from "@/assets/Kj_somaiya_logo.png";
import iVolunteerLogo from "@/assets/i-volunteer-logo.png";


const partners = [
  { name: "Firstsource", logo: firstsourceLogo },
  { name: "Svatantra Housing & Finance", logo: svatantraLogo },
  { name: "Future Generali", logo: futureGeneraliLogo },
  { name: "Reliance", logo: relianceLogo },
  { name: "Taj The Trees Mumbai", logo: tajTheTreesLogo },
  { name: "Free Press Journal", logo: freePressJournalLogo },
  { name: "Shemaroo", logo: shemarooLogo },
  { name: "Loreal India", logo: lorealLogo },
  { name: "Connect for", logo: connectForLogo },
  { name: "Chezuba", logo: chezubaLogo },
  { name: "Give India", logo: giveIndiaLogo },
  { name: "Hurmat-e-Taleem Foundation", logo: hurmatLogo },
  { name: "United Way of Mumbai", logo: unitedWayLogo },
  { name: "TATA Mumbai Marathon", logo: tataMumbaiMarathonLogo },
  { name: "River Cleanup", logo: riverCleanupLogo },
  { name: "Plasticfree", logo: plasticfreeLogo },
  { name: "EarthDay.org", logo: earthdayLogo },
  { name: "Plastic Fisherman", logo: plasticFishermanLogo },
  { name: "Bhumi", logo: bhumiLogo },
  { name: "Shumei India", logo: shumeiLogo },
  { name: "BMC", logo: bmcLogo },
  { name: "RJ College", logo: rjclgLogo },
  { name: "KJ Somaiya", logo: kjSomaiyaLogo },
  { name: "iVolunteer", logo: iVolunteerLogo },
];

export function PartnerCarousel() {
  return (
    <div className="relative overflow-hidden py-8">
      <motion.div
        className="flex gap-16 items-center w-max pr-16"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            duration: 40,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          },
        }}
      >
        {[...partners, ...partners].map((partner, index) => (
          <div
            key={`${partner.name}-${index}`}
            className="flex-shrink-0 h-20 w-40 flex items-center justify-center partner-logo transition-all duration-300"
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
