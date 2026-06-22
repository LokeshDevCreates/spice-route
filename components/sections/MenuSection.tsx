"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Leaf } from "lucide-react";
import { dishes } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function MenuSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="menu" className="py-24 lg:py-32 relative section-transition">
      {/* Background accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[150px] bg-saffron/5 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Our Specialties"
            title="Signature Masterpieces"
            subtitle="Each dish is a carefully crafted story — a celebration of regional Indian flavors elevated through contemporary culinary artistry."
          />
        </AnimatedSection>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {dishes.map((dish, i) => (
            <AnimatedSection key={dish.id} delay={i * 0.1}>
              <article
                className="relative group rounded-2xl overflow-hidden cursor-pointer hover-lift"
                onMouseEnter={() => setHoveredId(dish.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-label={`${dish.name} - ${dish.price}`}
              >
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${dish.image}')` }}
                    role="img"
                    aria-label={`Photo of ${dish.name}`}
                  />
                  <div className="absolute inset-0 image-overlay" aria-hidden="true" />

                  {/* Badge */}
                  {dish.badge && (
                    <div className="absolute top-4 left-4 px-3 py-1.5 glass rounded-full text-xs font-semibold text-saffron tracking-wide">
                      {dish.badge}
                    </div>
                  )}

                  {/* Dietary icons */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {dish.isVegetarian && (
                      <span
                        className="w-7 h-7 rounded-full glass flex items-center justify-center"
                        title="Vegetarian"
                        aria-label="Vegetarian dish"
                      >
                        <Leaf size={14} className="text-green-400" aria-hidden="true" />
                      </span>
                    )}
                    {dish.spiceLevel && (
                      <span
                        className="flex items-center gap-0.5 px-2 py-1 glass rounded-full"
                        aria-label={`Spice level ${dish.spiceLevel} out of 3`}
                      >
                        {Array.from({ length: dish.spiceLevel }).map((_, i) => (
                          <Flame key={i} size={10} className="text-orange-400 fill-orange-400" aria-hidden="true" />
                        ))}
                      </span>
                    )}
                  </div>

                  {/* Category tag */}
                  <div className="absolute bottom-4 left-4 px-2.5 py-1 bg-saffron/20 backdrop-blur-sm border border-saffron/30 rounded-full text-xs text-saffron font-medium">
                    {dish.category}
                  </div>
                </div>

                {/* Content overlay */}
                <div className="glass-dark p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-playfair text-xl font-bold text-ivory group-hover:text-saffron transition-colors duration-300">
                      {dish.name}
                    </h3>
                    <span className="text-saffron font-semibold text-sm whitespace-nowrap mt-1">
                      {dish.price}
                    </span>
                  </div>
                  <p className="text-ivory/60 text-sm leading-relaxed line-clamp-2">
                    {dish.description}
                  </p>

                  {/* Hover CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: hoveredId === dish.id ? 1 : 0,
                      y: hoveredId === dish.id ? 0 : 10,
                    }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 pt-4 border-t border-white/10"
                    aria-hidden={hoveredId !== dish.id}
                  >
                    <button
                      className="text-saffron text-xs font-semibold tracking-wide hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
                      onClick={() => {
                        const el = document.querySelector("#reservation");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      tabIndex={hoveredId === dish.id ? 0 : -1}
                    >
                      Reserve to Experience →
                    </button>
                  </motion.div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <AnimatedSection delay={0.4}>
          <div className="mt-14 text-center">
            <button
              onClick={() => {
                const el = document.querySelector("#reservation");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-3 px-8 py-4 glass rounded-full text-ivory font-semibold text-sm hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron border border-saffron/20 hover:border-saffron/40"
              aria-label="View our complete menu"
            >
              <span>View Full Menu</span>
              <span className="text-saffron" aria-hidden="true">→</span>
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
