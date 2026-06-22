"use client";

import { motion } from "framer-motion";
import { diningExperiences } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 lg:py-32 relative section-transition"
      aria-labelledby="experience-heading"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-[200px] bg-saffron/5 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            eyebrow="The Experience"
            title="Dining Beyond the Ordinary"
            subtitle="Each space at Spice Route has been designed to transport you into a world of sensory delight — from intimate candlelit suites to open-air rooftop evenings."
          />
        </AnimatedSection>

        {/* Bento Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[280px]">
          {/* Large card 1 */}
          <AnimatedSection delay={0.1} className="md:col-span-2 lg:col-span-2">
            <ExperienceCard
              experience={diningExperiences[0]}
              large
            />
          </AnimatedSection>

          {/* Small card 1 */}
          <AnimatedSection delay={0.2}>
            <ExperienceCard experience={diningExperiences[1]} />
          </AnimatedSection>

          {/* Small card 2 */}
          <AnimatedSection delay={0.3}>
            <ExperienceCard experience={diningExperiences[2]} />
          </AnimatedSection>

          {/* Small card 3 */}
          <AnimatedSection delay={0.35}>
            <ExperienceCard experience={diningExperiences[3]} />
          </AnimatedSection>

          {/* Large card 2 */}
          <AnimatedSection delay={0.4} className="md:col-span-2 lg:col-span-1">
            <ExperienceCard
              experience={diningExperiences[4]}
            />
          </AnimatedSection>
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.5}>
          <div className="mt-14 text-center">
            <p className="text-ivory/50 text-sm mb-6">
              Celebrating a special occasion? We offer bespoke private dining experiences.
            </p>
            <button
              onClick={() => {
                const el = document.querySelector("#reservation");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-saffron to-saffron-dark text-charcoal-900 font-semibold text-sm rounded-full hover:shadow-[0_0_30px_rgba(230,163,74,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-900"
              aria-label="Enquire about private dining"
            >
              Enquire About Private Dining
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function ExperienceCard({
  experience,
  large = false,
}: {
  experience: (typeof diningExperiences)[0];
  large?: boolean;
}) {
  return (
    <article
      className="relative rounded-2xl overflow-hidden h-full group cursor-pointer hover-lift"
      aria-label={experience.title}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url('${experience.image}')` }}
        role="img"
        aria-label={`${experience.title} at Spice Route`}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/30 to-transparent"
        aria-hidden="true"
      />

      {/* Top icon badge */}
      <div className="absolute top-4 left-4 glass rounded-xl px-3 py-2 text-sm">
        <span aria-hidden="true">{experience.icon}</span>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3
          className={`font-playfair font-bold text-ivory mb-2 group-hover:text-saffron transition-colors duration-300 ${
            large ? "text-xl lg:text-2xl" : "text-lg"
          }`}
        >
          {experience.title}
        </h3>
        <p className="text-ivory/60 text-sm leading-relaxed line-clamp-2">
          {experience.description}
        </p>

        {/* Hover CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="mt-3 text-saffron text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        >
          Learn More →
        </motion.div>
      </div>

      {/* Border glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-saffron/20 transition-colors duration-500"
        aria-hidden="true"
      />
    </article>
  );
}
