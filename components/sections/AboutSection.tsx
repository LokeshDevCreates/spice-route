"use client";

import { motion } from "framer-motion";
import { Award, Users, Star, ChefHat } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

const milestones = [
  {
    year: "2009",
    title: "Founded",
    description: "Chef Rajan Mehta opened Spice Route with a dream to elevate Indian cuisine to fine dining.",
  },
  {
    year: "2013",
    title: "First Recognition",
    description: "Named 'Best Indian Restaurant' by Culinary India Awards for three consecutive years.",
  },
  {
    year: "2018",
    title: "Rooftop Expansion",
    description: "Launched our iconic rooftop terrace and private dining suites.",
  },
  {
    year: "2024",
    title: "Global Acclaim",
    description: "Featured in Asia's 50 Best Restaurants and praised by international food critics.",
  },
];

const stats = [
  { icon: Award, value: "12+", label: "Awards Won" },
  { icon: Users, value: "50K+", label: "Happy Guests" },
  { icon: Star, value: "4.9", label: "Average Rating" },
  { icon: ChefHat, value: "8", label: "Expert Chefs" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 relative section-transition overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Background elements */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px] bg-maroon/15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -left-32 top-1/4 w-[400px] h-[400px] rounded-full blur-[150px] bg-saffron/8 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats row */}
        <AnimatedSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="glass rounded-2xl p-6 text-center hover-lift"
              >
                <div className="w-12 h-12 rounded-xl bg-saffron/10 flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-saffron" aria-hidden="true" />
                </div>
                <div className="font-playfair text-3xl font-bold text-gradient-gold">
                  {value}
                </div>
                <div className="text-ivory/50 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Main about content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Images */}
          <AnimatedSection direction="left">
            <div className="relative">
              {/* Main chef image */}
              <div className="relative rounded-3xl overflow-hidden shadow-luxury">
                <div
                  className="h-[500px] bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80')`,
                  }}
                  role="img"
                  aria-label="Executive Chef Rajan Mehta in the kitchen"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-transparent to-transparent" aria-hidden="true" />
              </div>

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -right-6 glass rounded-2xl p-5 max-w-[220px]"
                aria-label="Chef spotlight"
              >
                <div
                  className="w-14 h-14 rounded-xl bg-cover bg-center mb-3"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=200&q=80')`,
                  }}
                  role="img"
                  aria-label="Chef Rajan Mehta"
                />
                <div className="font-playfair text-base font-bold text-ivory">
                  Chef Rajan Mehta
                </div>
                <div className="text-saffron text-xs mt-0.5">Executive Chef & Founder</div>
                <div className="text-ivory/50 text-xs mt-2 leading-relaxed">
                  Trained in Paris, inspired by Indian heritage
                </div>
              </motion.div>

              {/* Heritage pattern overlay */}
              <div
                className="absolute -top-6 -left-6 w-24 h-24 rounded-2xl glass flex items-center justify-center text-4xl"
                aria-hidden="true"
              >
                🪔
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Story */}
          <AnimatedSection direction="right" delay={0.2}>
            <div>
              <p className="text-saffron text-xs font-semibold tracking-[0.25em] uppercase mb-3">
                Our Story
              </p>
              <h2
                id="about-heading"
                className="font-playfair font-bold text-4xl lg:text-5xl text-ivory leading-tight mb-6"
              >
                Where Heritage
                <br />
                <span className="text-gradient-gold">Meets Artistry</span>
              </h2>
              <div className="w-20 h-px bg-gradient-to-r from-saffron to-transparent mb-8" aria-hidden="true" />

              <div className="space-y-4 text-ivory/70 leading-relaxed">
                <p>
                  Spice Route was born from Executive Chef Rajan Mehta&apos;s lifelong
                  dream — to honor India&apos;s extraordinary culinary heritage while
                  pushing the boundaries of fine dining. Having trained under
                  Michelin-starred chefs in Paris and explored India&apos;s regional
                  kitchens for over a decade, Chef Rajan returned with a singular
                  vision.
                </p>
                <p>
                  Every dish at Spice Route is a meditation on memory and
                  innovation. We source ingredients from heritage farms across
                  India — saffron from Kashmir, black pepper from Kerala,
                  Basmati from the Himalayan foothills — and transform them
                  through classical and contemporary techniques.
                </p>
                <p>
                  We believe Indian cuisine deserves the same reverence as any
                  great culinary tradition. At Spice Route, we are rewriting
                  that story — one magnificent plate at a time.
                </p>
              </div>

              {/* Timeline */}
              <div className="mt-10 space-y-4" role="list" aria-label="Our milestones">
                {milestones.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 }}
                    className="flex gap-4 group"
                    role="listitem"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-saffron/10 border border-saffron/30 flex items-center justify-center text-saffron text-xs font-bold shrink-0 group-hover:bg-saffron/20 transition-colors">
                        {item.year.slice(2)}
                      </div>
                      {i < milestones.length - 1 && (
                        <div className="w-px flex-1 min-h-[24px] bg-saffron/15 mt-1" aria-hidden="true" />
                      )}
                    </div>
                    <div className="pb-4">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-saffron text-xs font-bold">{item.year}</span>
                        <span className="font-semibold text-ivory text-sm">{item.title}</span>
                      </div>
                      <p className="text-ivory/50 text-xs leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
