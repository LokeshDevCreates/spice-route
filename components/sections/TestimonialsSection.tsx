"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  const goTo = useCallback(
    (index: number, dir: number) => {
      setDirection(dir);
      setCurrent(
        (prev) => (index + testimonials.length) % testimonials.length
      );
    },
    []
  );

  const next = useCallback(() => goTo(current + 1, 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1, -1), [current, goTo]);

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000);
    return () => clearInterval(intervalRef.current);
  }, [next]);

  const pauseAutoplay = () => clearInterval(intervalRef.current);
  const resumeAutoplay = () => {
    intervalRef.current = setInterval(next, 5000);
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      transition: { duration: 0.4 },
    }),
  };

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 relative section-transition overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] rounded-full blur-[200px] bg-maroon/20 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Guest Stories"
            title="Voices of Our Guests"
            subtitle="From food critics to regular patrons, hear why Spice Route remains an unforgettable experience."
          />
        </AnimatedSection>

        {/* Featured testimonial */}
        <AnimatedSection delay={0.2}>
          <div
            className="mt-16 max-w-4xl mx-auto"
            onMouseEnter={pauseAutoplay}
            onMouseLeave={resumeAutoplay}
          >
            <div className="relative glass rounded-3xl p-8 lg:p-12 shadow-luxury">
              {/* Quote icon */}
              <div
                className="absolute top-6 right-6 lg:top-10 lg:right-10 text-saffron/20"
                aria-hidden="true"
              >
                <Quote size={60} className="fill-saffron/10" />
              </div>

              {/* Testimonial content */}
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {/* Stars */}
                  <div
                    className="flex items-center gap-1 mb-6"
                    role="img"
                    aria-label={`Rating: ${testimonial.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={
                          i < testimonial.rating
                            ? "text-saffron fill-saffron"
                            : "text-saffron/20"
                        }
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Review text */}
                  <blockquote>
                    <p className="font-playfair text-xl lg:text-2xl text-ivory leading-relaxed mb-8 italic">
                      &ldquo;{testimonial.review}&rdquo;
                    </p>
                    <footer className="flex items-center gap-4">
                      <div
                        className="w-14 h-14 rounded-full bg-cover bg-center border-2 border-saffron/30 shrink-0"
                        style={{
                          backgroundImage: `url('${testimonial.avatar}')`,
                        }}
                        role="img"
                        aria-label={`Photo of ${testimonial.name}`}
                      />
                      <div>
                        <cite className="not-italic font-semibold text-ivory font-playfair">
                          {testimonial.name}
                        </cite>
                        <p className="text-saffron text-sm">{testimonial.role}</p>
                        <p className="text-ivory/40 text-xs mt-0.5">
                          {testimonial.date}
                        </p>
                      </div>
                    </footer>
                  </blockquote>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              {/* Dot indicators */}
              <div
                role="tablist"
                aria-label="Testimonial navigation"
                className="flex items-center gap-2"
              >
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === current}
                    aria-label={`Go to testimonial ${i + 1} by ${testimonials[i].name}`}
                    onClick={() => goTo(i, i > current ? 1 : -1)}
                    className={`transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                      i === current
                        ? "w-8 h-2 bg-saffron"
                        : "w-2 h-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              {/* Arrow buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={prev}
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-ivory/70 hover:text-ivory hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  onClick={next}
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-ivory/70 hover:text-ivory hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Mini testimonial grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.slice(0, 3).map((t, i) => (
            <AnimatedSection key={t.id} delay={0.1 * i}>
              <div
                className={`glass rounded-2xl p-5 hover-lift cursor-pointer transition-all duration-300 ${
                  current === i ? "border-saffron/30" : "border-transparent"
                } border`}
                onClick={() => goTo(i, i > current ? 1 : -1)}
                role="button"
                tabIndex={0}
                aria-label={`Read review by ${t.name}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    goTo(i, i > current ? 1 : -1);
                  }
                }}
              >
                <div className="flex items-center gap-1 mb-3" aria-hidden="true">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={12}
                      className="text-saffron fill-saffron"
                    />
                  ))}
                </div>
                <p className="text-ivory/60 text-xs leading-relaxed line-clamp-3 mb-3">
                  &ldquo;{t.review}&rdquo;
                </p>
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-full bg-cover bg-center shrink-0"
                    style={{ backgroundImage: `url('${t.avatar}')` }}
                    role="img"
                    aria-label={`Photo of ${t.name}`}
                  />
                  <div>
                    <div className="text-ivory text-xs font-medium">{t.name}</div>
                    <div className="text-saffron/70 text-[10px]">{t.role}</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
