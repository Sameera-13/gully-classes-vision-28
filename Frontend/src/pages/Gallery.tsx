
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { X, Loader2 } from "lucide-react";
import plasticfreeBeachCleanup from "@/assets/beach-cleanup-group.jpg";
import { contentService } from "@/services/contentService";

import gallery1 from "@/assets/gallery-group.jpg";
import gallery3 from "@/assets/children-group-joy.jpg";
import gallery4 from "@/assets/classroom-teaching.jpg";
import gallery5 from "@/assets/education-class.jpg";
import gallery6 from "@/assets/education-group.jpg";

// import galleryChildren from "@/assets/children-group-joy.jpg";
import galleryGroup from "@/assets/gallery-group.jpg";
import bookDistributionGroup from "@/assets/book-distribution-group.jpg";
import bookDistributionDrive from "@/assets/book-distribution-drive.png";
import beachCleanupNew from "@/assets/beach-cleanup-new.jpg";
import bookDistributionGroupNew from "@/assets/book-distribution-group-new.jpg";
import librarySessionNew from "@/assets/library-session-new.jpg";
import menstrualHygieneSession from "@/assets/menstrual-hygiene-session.jpg";
import internsVisitNew from "@/assets/interns-visit-new.jpg";
import digitalLearning from "@/assets/digital-learning.jpg";
import communityVisitWalk from "@/assets/community-visit-walk.jpg";
import womenEmpowerment from "@/assets/women-empowerment-new.jpg";
import animalWelfare from "@/assets/animal-welfare.jpg";
import workshopSession from "@/assets/workshop-session.jpg";
import diyaPainting from "@/assets/diya-painting-empowerment.jpg";
import republicDayEvent from "@/assets/republic-day-event.jpg";

const categories = ["All", "Education", "Women Empowerment", "Animal", "Events", "Awareness", "Community"];

interface GalleryItem {
  id?: string;
  src: string;
  category: string;
  title: string;
  description?: string;
}

const hardcodedGalleryItems: GalleryItem[] = [
  {
    src: galleryGroup,
    category: "Community",
    title: "Mehndi Classes",
    description: "A skill-building session where women learned Mehndi designs, promoting creativity and self-reliance."
  },
  {
    src: animalWelfare,
    category: "Animal",
    title: "Animal Welfare Drive",
    description: "Feeding and caring for stray animals, ensuring they receive medical attention and love."
  },
  {
    src: beachCleanupNew,
    category: "Awareness",
    title: "Beach Cleanup Drive",
    description: "A cleanliness drive conducted to remove waste, protect marine life, and promote environmental awareness."
  },
  {
    src: bookDistributionGroupNew,
    category: "Events",
    title: "Book Distribution",
    description: "Books were distributed to children to support learning, encourage reading habits, and promote education."
  },
  {
    src: librarySessionNew,
    category: "Education",
    title: "Library Session",
    description: "A reading and learning session conducted to encourage reading habits and support children’s education"
  },
  {
    src: menstrualHygieneSession,
    category: "Awareness",
    title: "Menstrual Hygiene Session",
    description: "An awareness session conducted to educate girls on menstrual hygiene, health, and safe practices."
  },
  {
    src: internsVisitNew,
    category: "Community",
    title: "Interns’ Visit & Student Interaction",
    description: "Interns visited the Community Resource Centre and interacted with students, engaging in learning activities and knowledge sharing."
  },
  {
    src: communityVisitWalk,
    category: "Community",
    title: "Community Field Visit",
    description: "Volunteers and team members navigating the community lanes to reach out to families."
  },
  {
    src: workshopSession,
    category: "Education",
    title: "Student Workshop",
    description: "An interactive session where students engaged in learning and discussion."
  },
  {
    src: digitalLearning,
    category: "Education",
    title: "Digital Learning",
    description: "Empowering students with digital literacy and computer skills for a brighter future."
  },
  {
    src: diyaPainting,
    category: "Women Empowerment",
    title: "Diya Painting Activity",
    description: "Women from the community painting Diyas (earthen lamps) as part of our livelihood and skill development program."
  },
  {
    src: republicDayEvent,
    category: "Events",
    title: "Republic Day Celebration",
    description: "Children dressed in tricolour attire gathered to celebrate Republic Day with a special address and cultural programme."
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [items, setItems] = useState<GalleryItem[]>(hardcodedGalleryItems);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const data = await contentService.getGalleryItems();
        if (data) {
          const mappedItems: GalleryItem[] = data.map((item) => ({
            id: item.id,
            src: item.image_url,
            category: item.category || "General", // Default category if missing
            title: item.caption || "Gallery Image",
            description: item.description || "" // Use the newly added description field
          }));

          // Combine fetched items (newest) with hardcoded items (older)
          setItems([...mappedItems, ...hardcodedGalleryItems]);
        }
      } catch (error) {
        console.error("Failed to fetch gallery items:", error);
        // Fallback to hardcoded items on error is already handled by initial state
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory || (activeCategory === "All")); // simplistic filter

  return (
    <Layout>
      {/* Hero Section — full bleed image */}
      <section className="relative w-full overflow-hidden" style={{ minHeight: "480px" }}>
        {/* Full background image */}
        <img
          src={plasticfreeBeachCleanup}
          alt="PlasticFree beach cleanup drive"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />

        {/* Text over the image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 flex flex-col justify-center h-full px-8 md:px-16 py-20"
          style={{ minHeight: "480px" }}
        >
          <span className="inline-block px-4 py-1.5 bg-white/15 backdrop-blur-sm rounded-full text-sm font-semibold text-white mb-6 self-start">
            Moments of Impact
          </span>
          <h1 className="text-5xl md:text-6xl font-bold font-display text-white mb-4 max-w-lg">
            Gallery
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-md leading-relaxed">
            Glimpses of our journey, our children, and the transformations we witness every day.
          </p>
        </motion.div>
      </section>



      {/* Filters */}
      <section className="py-8 bg-background sticky top-16 z-30 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-primary"
                  : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-background">
        <div className="container-tight">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={`${item.id || item.src}-${index}`}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="gallery-item aspect-[4/3] group relative overflow-hidden rounded-xl cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                    onClick={() => setSelectedImage(item.src)}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20 opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 text-left">
                      <span className="inline-block px-2 py-1 bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-wider rounded mb-2">
                        {item.category}
                      </span>
                      <h3 className="text-white font-bold text-lg leading-tight">{item.title}</h3>
                      {item.description && (
                        <p className="text-gray-200 text-sm mt-2 line-clamp-2">{item.description}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-50"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              alt="Gallery"
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
