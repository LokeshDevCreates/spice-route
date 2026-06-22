"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Youtube, Mail, MapPin, Phone, Clock } from "lucide-react";
import { toast } from "sonner";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Menu", href: "#menu" },
  { label: "About Us", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reservation" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter / X", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast.success("You've joined the Spice Route family! Welcome aboard.");
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <footer
      role="contentinfo"
      className="bg-[#080808] border-t border-white/8"
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-saffron to-maroon flex items-center justify-center text-xl shadow-[0_0_20px_rgba(230,163,74,0.3)]">
                🌶
              </div>
              <div>
                <div className="font-playfair text-2xl font-bold text-gradient-gold">
                  Spice Route
                </div>
                <div className="text-xs text-ivory/40 tracking-[0.2em] uppercase">
                  Fine Dining
                </div>
              </div>
            </div>
            <p className="text-ivory/60 text-sm leading-relaxed mb-6">
              Where timeless Indian flavors meet modern luxury dining. An
              experience crafted for those who appreciate the finest.
            </p>
            <div className="flex items-center gap-3" role="list" aria-label="Social media links">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`Follow us on ${label}`}
                  role="listitem"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-ivory/60 hover:text-saffron hover:border-saffron/30 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="font-playfair text-lg font-semibold text-ivory mb-6">
              Quick Links
            </h3>
            <ul role="list" className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-ivory/60 hover:text-saffron text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact info */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-ivory mb-6">
              Contact Us
            </h3>
            <address className="not-italic space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="text-saffron mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-ivory/60 text-sm">
                  12 Lavelle Road, Bengaluru
                  <br />
                  Karnataka 560001, India
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  size={16}
                  className="text-saffron shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:+918012345678"
                  className="text-ivory/60 hover:text-saffron text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
                >
                  +91 80 1234 5678
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail
                  size={16}
                  className="text-saffron shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:reservations@spiceroute.in"
                  className="text-ivory/60 hover:text-saffron text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
                >
                  reservations@spiceroute.in
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock
                  size={16}
                  className="text-saffron mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="text-ivory/60 text-sm">
                  <div>Lunch: 12:00 PM – 3:30 PM</div>
                  <div>Dinner: 7:00 PM – 11:30 PM</div>
                  <div className="text-saffron/80 mt-1">Open All Days</div>
                </div>
              </div>
            </address>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-playfair text-lg font-semibold text-ivory mb-3">
              Stay in the Loop
            </h3>
            <p className="text-ivory/60 text-sm mb-5 leading-relaxed">
              Be the first to know about special menus, exclusive events, and
              seasonal offerings.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              aria-label="Newsletter subscription form"
            >
              <div className="space-y-3">
                <div>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for newsletter
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full px-4 py-3 rounded-xl form-input text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    aria-required="true"
                    autoComplete="email"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-saffron to-saffron-dark text-charcoal-900 text-sm font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(230,163,74,0.4)] active:scale-95 transition-all duration-300 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                  aria-label="Subscribe to newsletter"
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-ivory/40 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Spice Route Fine Dining. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-ivory/40 hover:text-saffron text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-ivory/40 hover:text-saffron text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
