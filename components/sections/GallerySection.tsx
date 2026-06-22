"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { galleryImages } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

type Category = "all" | "food" | "interior" | "chef" | "events";

const categories: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Food", value: "food" },
  { label: "Interior", value: "interior" },
  { label: "Chef", value: "chef" },
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [lightboxImage, setLightboxImage] = useState<(typeof galleryImages)[0] | null>(null);

  const filtered =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (image: (typeof galleryImages)[0]) => {
    setLightboxImage(image);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    document.body.style.overflow = "";
  };

  return (
    <section
      id="gallery"
      className="py-24 lg:py-32 relative section-transition"
      aria-labelledby="gallery-heading"
    >
      <div
        className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full blur-[180px] bg-saffron/6 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Visual Journey"
            title="A Feast for the Eyes"
            subtitle="Step inside Spice Route through our gallery — where every frame tells a story of culinary artistry and refined ambience."
          />
        </AnimatedSection>

        {/* Category filter */}
        <AnimatedSection delay={0.2}>
          <div
            className="mt-10 flex items-center justify-center flex-wrap gap-3"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            {categories.map((cat) => (
              <button
                key={cat.value}
                role="tab"
                aria-selected={activeCategory === cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                  activeCategory === cat.value
                    ? "bg-saffron text-charcoal-900 shadow-[0_0_20px_rgba(230,163,74,0.4)]"
                    : "glass text-ivory/70 hover:text-ivory hover:bg-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Masonry grid */}
        <AnimatedSection delay={0.3}>
          <div
            className="mt-10 masonry-grid"
            role="list"
            aria-label={`Gallery images — ${activeCategory === "all" ? "all categories" : activeCategory}`}
          >
            <AnimatePresence>
              {filtered.map((image, i) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="masonry-item"
                  role="listitem"
                >
                  <button
                    onClick={() => openLightbox(image)}
                    className="relative w-full rounded-2xl overflow-hidden group cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron block"
                    aria-label={`View larger: ${image.alt}`}
                  >
                    <div
                      className="w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{
                        backgroundImage: `url('${image.src}')`,
                        paddingBottom: `${(image.height / image.width) * 100}%`,
                      }}
                      role="img"
                      aria-label={image.alt}
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/40 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100 transform">
                        <ZoomIn size={18} className="text-ivory" aria-hidden="true" />
                      </div>
                    </div>
                    {/* Category badge */}
                    <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="px-2.5 py-1 glass rounded-full text-[10px] font-medium text-saffron capitalize">
                        {image.category}
                      </span>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </AnimatedSection>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`Lightbox: ${lightboxImage.alt}`}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-11 h-11 rounded-full glass flex items-center justify-center text-ivory hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
              aria-label="Close lightbox"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl w-full rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="w-full bg-cover bg-center"
                style={{
                  backgroundImage: `url('${lightboxImage.src}')`,
                  paddingBottom: `${(lightboxImage.height / lightboxImage.width) * 75}%`,
                  maxHeight: "80vh",
                }}
                role="img"
                aria-label={lightboxImage.alt}
              />
              <div className="absolute bottom-0 left-0 right-0 glass-dark p-4">
                <p className="text-ivory/80 text-sm text-center">{lightboxImage.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
