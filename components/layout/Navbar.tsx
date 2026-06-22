"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setIsMobileOpen(false);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <header
        role="banner"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-[rgba(15,15,15,0.95)] backdrop-blur-xl border-b border-white/8 shadow-2xl"
            : "bg-transparent"
        )}
      >
        <nav
          aria-label="Main navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="#home"
              onClick={() => handleNavClick("#home")}
              className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-lg p-1"
              aria-label="Spice Route - Go to homepage"
            >
              <div className="relative w-10 h-10 md:w-12 md:h-12">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-saffron to-maroon flex items-center justify-center text-xl font-bold text-ivory shadow-[0_0_20px_rgba(230,163,74,0.4)] group-hover:shadow-[0_0_30px_rgba(230,163,74,0.6)] transition-shadow duration-300">
                  🌶
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-playfair text-xl md:text-2xl font-bold text-gradient-gold leading-tight">
                  Spice Route
                </span>
                <span className="text-[10px] md:text-xs text-ivory/50 tracking-[0.2em] uppercase leading-tight">
                  Fine Dining
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <ul
              role="list"
              className="hidden lg:flex items-center gap-1"
            >
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={cn(
                      "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
                      activeSection === link.href.slice(1)
                        ? "text-saffron bg-white/5"
                        : "text-ivory/70 hover:text-ivory hover:bg-white/5"
                    )}
                    aria-current={
                      activeSection === link.href.slice(1) ? "page" : undefined
                    }
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNavClick("#reservation")}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-saffron to-saffron-dark text-charcoal-900 text-sm font-semibold rounded-full hover:shadow-[0_0_25px_rgba(230,163,74,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-900"
                aria-label="Book a table reservation"
              >
                Book a Table
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2 rounded-lg text-ivory hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                aria-label={isMobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileOpen}
                aria-controls="mobile-menu"
              >
                {isMobileOpen ? (
                  <X size={24} aria-hidden="true" />
                ) : (
                  <Menu size={24} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setIsMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] z-50 lg:hidden glass-dark border-l border-white/10 flex flex-col"
              role="dialog"
              aria-label="Mobile navigation"
              aria-modal="true"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <span className="font-playfair text-xl font-bold text-gradient-gold">
                  Spice Route
                </span>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/10 text-ivory/70 hover:text-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                  aria-label="Close navigation menu"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation links"
                className="flex-1 py-6 px-4 overflow-y-auto"
              >
                <ul role="list" className="space-y-1">
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                    >
                      <button
                        onClick={() => handleNavClick(link.href)}
                        className={cn(
                          "w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
                          activeSection === link.href.slice(1)
                            ? "text-saffron bg-white/8"
                            : "text-ivory/80 hover:text-ivory hover:bg-white/6"
                        )}
                        aria-current={
                          activeSection === link.href.slice(1)
                            ? "page"
                            : undefined
                        }
                      >
                        {link.label}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="p-6 border-t border-white/10">
                <button
                  onClick={() => handleNavClick("#reservation")}
                  className="w-full py-3 bg-gradient-to-r from-saffron to-saffron-dark text-charcoal-900 font-semibold rounded-full hover:shadow-[0_0_25px_rgba(230,163,74,0.5)] active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                  aria-label="Book a table reservation"
                >
                  Book a Table
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
