"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Youtube,
} from "lucide-react";
import { toast } from "sonner";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

const hours = [
  { day: "Monday – Thursday", lunch: "12:00 PM – 3:30 PM", dinner: "7:00 PM – 11:00 PM" },
  { day: "Friday – Saturday", lunch: "12:00 PM – 3:30 PM", dinner: "7:00 PM – 11:30 PM" },
  { day: "Sunday", lunch: "12:00 PM – 4:00 PM", dinner: "7:00 PM – 10:30 PM" },
];

const socialLinks = [
  { icon: Instagram, label: "Instagram", handle: "@spiceroute.in", href: "#" },
  { icon: Facebook, label: "Facebook", handle: "Spice Route", href: "#" },
  { icon: Twitter, label: "Twitter", handle: "@SpiceRouteIN", href: "#" },
  { icon: Youtube, label: "YouTube", handle: "Spice Route Kitchen", href: "#" },
];

export default function ContactSection() {
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setContactForm({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 relative section-transition"
      aria-labelledby="contact-heading"
    >
      <div
        className="absolute bottom-0 left-1/4 w-[500px] h-[400px] rounded-full blur-[180px] bg-maroon/15 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Find Us"
            title="Come Visit Us"
            subtitle="We're nestled in the heart of Bengaluru. Whether by reservation or a spontaneous visit, we welcome you warmly."
          />
        </AnimatedSection>

        <div className="mt-16 grid lg:grid-cols-2 gap-10">
          {/* Left: Map + Address */}
          <AnimatedSection direction="left">
            <div className="space-y-5">
              {/* Embedded map */}
              <div className="rounded-2xl overflow-hidden glass border border-white/8 h-72">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0061523826!2d77.5912!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167eed679c5b%3A0x5d01e65f!2sLavelle%20Road%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Spice Route restaurant location on Google Maps"
                  aria-label="Map showing Spice Route restaurant at 12 Lavelle Road, Bengaluru"
                />
              </div>

              {/* Contact details */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-playfair text-xl font-bold text-ivory mb-5">
                  Get in Touch
                </h3>
                <address className="not-italic space-y-4">
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group hover:text-saffron transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-lg p-1"
                    aria-label="Open location in Google Maps"
                  >
                    <div className="w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center shrink-0 group-hover:bg-saffron/20 transition-colors">
                      <MapPin size={18} className="text-saffron" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-ivory/80 text-sm font-medium group-hover:text-saffron transition-colors">
                        12 Lavelle Road, Bengaluru
                      </div>
                      <div className="text-ivory/50 text-xs mt-0.5">
                        Karnataka 560001, India
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+918012345678"
                    className="flex items-center gap-4 group hover:text-saffron transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-lg p-1"
                    aria-label="Call Spice Route at +91 80 1234 5678"
                  >
                    <div className="w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center shrink-0 group-hover:bg-saffron/20 transition-colors">
                      <Phone size={18} className="text-saffron" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-ivory/80 text-sm font-medium group-hover:text-saffron transition-colors">
                        +91 80 1234 5678
                      </div>
                      <div className="text-ivory/50 text-xs mt-0.5">
                        Reservations & Enquiries
                      </div>
                    </div>
                  </a>

                  <a
                    href="mailto:reservations@spiceroute.in"
                    className="flex items-center gap-4 group hover:text-saffron transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-lg p-1"
                    aria-label="Email Spice Route at reservations@spiceroute.in"
                  >
                    <div className="w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center shrink-0 group-hover:bg-saffron/20 transition-colors">
                      <Mail size={18} className="text-saffron" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-ivory/80 text-sm font-medium group-hover:text-saffron transition-colors">
                        reservations@spiceroute.in
                      </div>
                      <div className="text-ivory/50 text-xs mt-0.5">
                        Email us anytime
                      </div>
                    </div>
                  </a>
                </address>
              </div>

              {/* Social links */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-playfair text-lg font-bold text-ivory mb-4">
                  Follow Our Journey
                </h3>
                <div className="grid grid-cols-2 gap-3" role="list" aria-label="Social media links">
                  {socialLinks.map(({ icon: Icon, label, handle, href }) => (
                    <a
                      key={label}
                      href={href}
                      role="listitem"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/8 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                      aria-label={`Follow us on ${label}: ${handle}`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-saffron/10 flex items-center justify-center shrink-0 group-hover:bg-saffron/20 transition-colors">
                        <Icon size={16} className="text-saffron" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-ivory/70 text-xs font-medium group-hover:text-ivory transition-colors">
                          {label}
                        </div>
                        <div className="text-ivory/40 text-[10px]">{handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Hours + Contact Form */}
          <AnimatedSection direction="right" delay={0.15}>
            <div className="space-y-5">
              {/* Opening hours */}
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center">
                    <Clock size={18} className="text-saffron" aria-hidden="true" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-ivory">
                    Opening Hours
                  </h3>
                </div>
                <dl className="space-y-4">
                  {hours.map(({ day, lunch, dinner }) => (
                    <div
                      key={day}
                      className="pb-4 border-b border-white/8 last:border-0 last:pb-0"
                    >
                      <dt className="text-saffron text-xs font-semibold tracking-wide uppercase mb-2">
                        {day}
                      </dt>
                      <div className="grid grid-cols-2 gap-2">
                        <dd>
                          <span className="text-ivory/40 text-[10px] block mb-0.5">Lunch</span>
                          <span className="text-ivory/80 text-sm">{lunch}</span>
                        </dd>
                        <dd>
                          <span className="text-ivory/40 text-[10px] block mb-0.5">Dinner</span>
                          <span className="text-ivory/80 text-sm">{dinner}</span>
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-ivory/40 text-xs">
                  ✦ Last seating 45 minutes before closing time
                </p>
              </div>

              {/* Contact form */}
              <div className="glass rounded-2xl p-6">
                <h3
                  id="contact-heading"
                  className="font-playfair text-xl font-bold text-ivory mb-5"
                >
                  Send a Message
                </h3>
                <form
                  onSubmit={handleContactSubmit}
                  aria-label="Contact form"
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-ivory/60 text-xs font-medium mb-1.5"
                    >
                      Name <span className="text-saffron" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      aria-required="true"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-ivory/60 text-xs font-medium mb-1.5"
                    >
                      Email <span className="text-saffron" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      aria-required="true"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="your@email.com"
                      className="w-full px-4 py-2.5 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-ivory/60 text-xs font-medium mb-1.5"
                    >
                      Message <span className="text-saffron" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      aria-required="true"
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="How can we help you?"
                      className="w-full px-4 py-2.5 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gradient-to-r from-saffron to-saffron-dark text-charcoal-900 font-semibold text-sm rounded-xl hover:shadow-[0_0_20px_rgba(230,163,74,0.4)] active:scale-95 transition-all duration-300 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    aria-label={isSubmitting ? "Sending message..." : "Send message"}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
