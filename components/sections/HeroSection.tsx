"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleScrollDown = () => {
    const menuSection = document.querySelector("#menu");
    if (menuSection) menuSection.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookTable = () => {
    const reservationSection = document.querySelector("#reservation");
    if (reservationSection)
      reservationSection.scrollIntoView({ behavior: "smooth" });
  };

  const handleExploreMenu = () => {
    const menuSection = document.querySelector("#menu");
    if (menuSection) menuSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Welcome to Spice Route"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
        aria-hidden="true"
      >
        {/* Placeholder gradient background (replace with actual image) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#1a0505] via-[#0F0F0F] to-[#1a0a00]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/80 via-charcoal-900/50 to-charcoal-900/90" />
        {/* Color grading overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-maroon/30 via-transparent to-charcoal-900/40" />
      </motion.div>

      {/* Ambient glow effects */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] bg-saffron/10 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[200px] rounded-full blur-[100px] bg-maroon/20 pointer-events-none"
        aria-hidden="true"
      />

      {/* Main content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Hero copy */}
          <div className="text-center lg:text-left">
            {/* Eyebrow */}
            {mounted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6 text-xs font-semibold tracking-[0.2em] uppercase text-saffron"
                aria-label="Rating: 5 stars"
              >
                <Star size={12} className="text-saffron fill-saffron" aria-hidden="true" />
                <span>5-Star Culinary Experience</span>
                <Star size={12} className="text-saffron fill-saffron" aria-hidden="true" />
              </motion.div>
            )}

            {/* Main headline */}
            {mounted && (
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="font-playfair font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] text-ivory mb-6"
              >
                Experience the{" "}
                <span className="text-gradient-gold">Finest Indian</span>{" "}
                Culinary Journey
              </motion.h1>
            )}

            {/* Subheadline */}
            {mounted && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="text-ivory/70 text-lg sm:text-xl leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
              >
                Where timeless Indian flavors meet modern luxury dining. A
                gastronomic journey through the rich tapestry of Indian heritage.
              </motion.p>
            )}

            {/* CTA buttons */}
            {mounted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <button
                  onClick={handleBookTable}
                  className="px-8 py-4 bg-gradient-to-r from-saffron to-saffron-dark text-charcoal-900 font-semibold text-base rounded-full hover:shadow-[0_0_35px_rgba(230,163,74,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-900"
                  aria-label="Book a table at Spice Route"
                >
                  Book a Table
                </button>
                <button
                  onClick={handleExploreMenu}
                  className="px-8 py-4 glass text-ivory font-semibold text-base rounded-full hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="Explore our menu"
                >
                  Explore Menu
                </button>
              </motion.div>
            )}

            {/* Stats */}
            {mounted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.9 }}
                className="flex items-center gap-8 mt-12 justify-center lg:justify-start"
                aria-label="Restaurant highlights"
              >
                {[
                  { value: "15+", label: "Years of Excellence" },
                  { value: "200+", label: "Signature Dishes" },
                  { value: "50K+", label: "Happy Guests" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="font-playfair text-2xl font-bold text-gradient-gold">
                      {stat.value}
                    </div>
                    <div className="text-ivory/50 text-xs mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right: Glassmorphism Reservation Card */}
          {mounted && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="hidden lg:block"
            >
              <div
                className="glass rounded-3xl p-8 shadow-luxury animate-float"
                role="complementary"
                aria-label="Quick reservation card"
              >
                <div className="mb-6">
                  <h2 className="font-playfair text-2xl font-bold text-ivory mb-1">
                    Reserve Your Table
                  </h2>
                  <p className="text-ivory/50 text-sm">
                    Secure your dining experience today
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="hero-date"
                        className="block text-ivory/60 text-xs mb-1.5 font-medium"
                      >
                        Date
                      </label>
                      <input
                        id="hero-date"
                        type="date"
                        className="w-full px-3 py-2.5 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                        aria-label="Select reservation date"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="hero-time"
                        className="block text-ivory/60 text-xs mb-1.5 font-medium"
                      >
                        Time
                      </label>
                      <select
                        id="hero-time"
                        className="w-full px-3 py-2.5 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron appearance-none"
                        aria-label="Select reservation time"
                      >
                        <option value="">Select time</option>
                        <option>7:00 PM</option>
                        <option>7:30 PM</option>
                        <option>8:00 PM</option>
                        <option>8:30 PM</option>
                        <option>9:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-guests"
                      className="block text-ivory/60 text-xs mb-1.5 font-medium"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="hero-guests"
                      className="w-full px-3 py-2.5 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron appearance-none"
                      aria-label="Select number of guests"
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                      <option>5+ Guests</option>
                    </select>
                  </div>

                  <button
                    onClick={handleBookTable}
                    className="w-full py-3.5 bg-gradient-to-r from-saffron to-saffron-dark text-charcoal-900 font-semibold text-sm rounded-xl hover:shadow-[0_0_25px_rgba(230,163,74,0.5)] active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron mt-2"
                    aria-label="Proceed to full reservation form"
                  >
                    Check Availability
                  </button>
                </div>

                <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-ivory/40">
                  <span>Free cancellation up to 24 hrs</span>
                  <span className="text-saffron/70">●</span>
                  <span>No card required</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      {mounted && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={handleScrollDown}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ivory/40 hover:text-saffron transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-full p-2"
          aria-label="Scroll down to explore"
        >
          <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown size={20} aria-hidden="true" />
          </motion.div>
        </motion.button>
      )}
    </section>
  );
}
