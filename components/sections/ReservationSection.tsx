"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, User, Mail, Phone, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";

const reservationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[+\d\s\-()]+$/, "Please enter a valid phone number"),
  guests: z.string().min(1, "Please select number of guests"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  occasion: z.string().optional(),
  specialRequests: z.string().max(500, "Maximum 500 characters").optional(),
});

type ReservationFormData = z.infer<typeof reservationSchema>;

const timeSlots = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
];

const occasions = [
  "No special occasion",
  "Birthday Celebration",
  "Anniversary",
  "Business Dinner",
  "Proposal / Engagement",
  "Family Gathering",
  "Date Night",
  "Other",
];

export default function ReservationSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
  });

  const onSubmit = async (data: ReservationFormData) => {
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Reservation data:", data);
    setIsSubmitted(true);
    toast.success("Table reserved! We'll send a confirmation to your email shortly.");
  };

  const handleNewReservation = () => {
    setIsSubmitted(false);
    reset();
  };

  // Get tomorrow's date as minimum
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <section
      id="reservation"
      className="py-24 lg:py-32 relative section-transition overflow-hidden"
      aria-labelledby="reservation-heading"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        role="presentation"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-charcoal-900/90 backdrop-blur-sm" aria-hidden="true" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full blur-[150px] bg-saffron/8 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Reserve Your Table"
            title="Join Us for an Unforgettable Evening"
            subtitle="Secure your place at Spice Route. We recommend booking at least 48 hours in advance for the finest experience."
          />
        </AnimatedSection>

        <div className="mt-16 grid lg:grid-cols-5 gap-10 items-start">
          {/* Left info panel */}
          <AnimatedSection direction="left" className="lg:col-span-2">
            <div className="space-y-6">
              <div className="glass rounded-2xl p-6">
                <h3 className="font-playfair text-xl font-bold text-ivory mb-4">Opening Hours</h3>
                <dl className="space-y-3">
                  {[
                    { day: "Lunch (All Days)", time: "12:00 PM – 3:30 PM" },
                    { day: "Dinner (All Days)", time: "7:00 PM – 11:30 PM" },
                  ].map(({ day, time }) => (
                    <div key={day} className="flex justify-between items-center py-2 border-b border-white/8 last:border-0">
                      <dt className="text-ivory/60 text-sm">{day}</dt>
                      <dd className="text-saffron text-sm font-medium">{time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="glass rounded-2xl p-6">
                <h3 className="font-playfair text-xl font-bold text-ivory mb-4">Good to Know</h3>
                <ul className="space-y-3" role="list">
                  {[
                    "Smart casual dress code",
                    "Free cancellation up to 24 hours",
                    "Private dining available for groups",
                    "Complimentary valet parking",
                    "Dietary needs accommodated",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-ivory/60 text-sm">
                      <span className="text-saffron mt-0.5 shrink-0" aria-hidden="true">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass rounded-2xl p-6">
                <p className="text-ivory/50 text-sm leading-relaxed">
                  For large groups (10+) or special events, please call us directly at{" "}
                  <a
                    href="tel:+918012345678"
                    className="text-saffron hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
                  >
                    +91 80 1234 5678
                  </a>
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Reservation form */}
          <AnimatedSection direction="right" delay={0.15} className="lg:col-span-3">
            <div className="glass rounded-3xl p-7 lg:p-10 shadow-luxury">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                  role="alert"
                  aria-live="polite"
                >
                  <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} className="text-green-400" aria-hidden="true" />
                  </div>
                  <h3 className="font-playfair text-2xl font-bold text-ivory mb-3">
                    Reservation Confirmed!
                  </h3>
                  <p className="text-ivory/60 leading-relaxed mb-8 max-w-sm mx-auto">
                    We&apos;re looking forward to welcoming you. A confirmation email will arrive shortly with all the details.
                  </p>
                  <button
                    onClick={handleNewReservation}
                    className="px-6 py-3 glass rounded-full text-ivory text-sm font-medium hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                  >
                    Make Another Reservation
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2
                    id="reservation-heading"
                    className="font-playfair text-2xl font-bold text-ivory mb-7"
                  >
                    Book Your Table
                  </h2>

                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    aria-label="Table reservation form"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="res-name"
                          className="block text-ivory/70 text-sm font-medium mb-2"
                        >
                          Full Name <span className="text-saffron" aria-hidden="true">*</span>
                        </label>
                        <div className="relative">
                          <User
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/30"
                            aria-hidden="true"
                          />
                          <input
                            id="res-name"
                            type="text"
                            autoComplete="name"
                            aria-required="true"
                            aria-describedby={errors.name ? "res-name-error" : undefined}
                            aria-invalid={!!errors.name}
                            placeholder="Your full name"
                            {...register("name")}
                            className="w-full pl-10 pr-4 py-3 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                          />
                        </div>
                        {errors.name && (
                          <p id="res-name-error" role="alert" className="text-red-400 text-xs mt-1.5">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="res-email"
                          className="block text-ivory/70 text-sm font-medium mb-2"
                        >
                          Email <span className="text-saffron" aria-hidden="true">*</span>
                        </label>
                        <div className="relative">
                          <Mail
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/30"
                            aria-hidden="true"
                          />
                          <input
                            id="res-email"
                            type="email"
                            autoComplete="email"
                            aria-required="true"
                            aria-describedby={errors.email ? "res-email-error" : undefined}
                            aria-invalid={!!errors.email}
                            placeholder="your@email.com"
                            {...register("email")}
                            className="w-full pl-10 pr-4 py-3 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                          />
                        </div>
                        {errors.email && (
                          <p id="res-email-error" role="alert" className="text-red-400 text-xs mt-1.5">
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="res-phone"
                          className="block text-ivory/70 text-sm font-medium mb-2"
                        >
                          Phone <span className="text-saffron" aria-hidden="true">*</span>
                        </label>
                        <div className="relative">
                          <Phone
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/30"
                            aria-hidden="true"
                          />
                          <input
                            id="res-phone"
                            type="tel"
                            autoComplete="tel"
                            aria-required="true"
                            aria-describedby={errors.phone ? "res-phone-error" : undefined}
                            aria-invalid={!!errors.phone}
                            placeholder="+91 98765 43210"
                            {...register("phone")}
                            className="w-full pl-10 pr-4 py-3 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                          />
                        </div>
                        {errors.phone && (
                          <p id="res-phone-error" role="alert" className="text-red-400 text-xs mt-1.5">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>

                      {/* Guests */}
                      <div>
                        <label
                          htmlFor="res-guests"
                          className="block text-ivory/70 text-sm font-medium mb-2"
                        >
                          Guests <span className="text-saffron" aria-hidden="true">*</span>
                        </label>
                        <div className="relative">
                          <Users
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/30"
                            aria-hidden="true"
                          />
                          <select
                            id="res-guests"
                            aria-required="true"
                            aria-describedby={errors.guests ? "res-guests-error" : undefined}
                            aria-invalid={!!errors.guests}
                            {...register("guests")}
                            className="w-full pl-10 pr-4 py-3 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron appearance-none"
                          >
                            <option value="">Select guests</option>
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? "Guest" : "Guests"}
                              </option>
                            ))}
                            <option value="9+">9+ Guests</option>
                          </select>
                        </div>
                        {errors.guests && (
                          <p id="res-guests-error" role="alert" className="text-red-400 text-xs mt-1.5">
                            {errors.guests.message}
                          </p>
                        )}
                      </div>

                      {/* Date */}
                      <div>
                        <label
                          htmlFor="res-date"
                          className="block text-ivory/70 text-sm font-medium mb-2"
                        >
                          Date <span className="text-saffron" aria-hidden="true">*</span>
                        </label>
                        <div className="relative">
                          <Calendar
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/30"
                            aria-hidden="true"
                          />
                          <input
                            id="res-date"
                            type="date"
                            min={minDate}
                            aria-required="true"
                            aria-describedby={errors.date ? "res-date-error" : undefined}
                            aria-invalid={!!errors.date}
                            {...register("date")}
                            className="w-full pl-10 pr-4 py-3 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                          />
                        </div>
                        {errors.date && (
                          <p id="res-date-error" role="alert" className="text-red-400 text-xs mt-1.5">
                            {errors.date.message}
                          </p>
                        )}
                      </div>

                      {/* Time */}
                      <div>
                        <label
                          htmlFor="res-time"
                          className="block text-ivory/70 text-sm font-medium mb-2"
                        >
                          Time <span className="text-saffron" aria-hidden="true">*</span>
                        </label>
                        <div className="relative">
                          <Clock
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory/30"
                            aria-hidden="true"
                          />
                          <select
                            id="res-time"
                            aria-required="true"
                            aria-describedby={errors.time ? "res-time-error" : undefined}
                            aria-invalid={!!errors.time}
                            {...register("time")}
                            className="w-full pl-10 pr-4 py-3 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron appearance-none"
                          >
                            <option value="">Select time</option>
                            {timeSlots.map((t) => (
                              <option key={t} value={t}>{t}</option>
                            ))}
                          </select>
                        </div>
                        {errors.time && (
                          <p id="res-time-error" role="alert" className="text-red-400 text-xs mt-1.5">
                            {errors.time.message}
                          </p>
                        )}
                      </div>

                      {/* Occasion */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="res-occasion"
                          className="block text-ivory/70 text-sm font-medium mb-2"
                        >
                          Special Occasion{" "}
                          <span className="text-ivory/30 font-normal">(Optional)</span>
                        </label>
                        <select
                          id="res-occasion"
                          {...register("occasion")}
                          className="w-full px-4 py-3 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron appearance-none"
                        >
                          {occasions.map((o) => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                      </div>

                      {/* Special Requests */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="res-requests"
                          className="block text-ivory/70 text-sm font-medium mb-2"
                        >
                          Special Requests{" "}
                          <span className="text-ivory/30 font-normal">(Optional)</span>
                        </label>
                        <textarea
                          id="res-requests"
                          rows={3}
                          placeholder="Dietary requirements, seating preferences, special arrangements..."
                          aria-describedby={errors.specialRequests ? "res-requests-error" : "res-requests-hint"}
                          {...register("specialRequests")}
                          className="w-full px-4 py-3 form-input rounded-xl text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron resize-none"
                        />
                        <p id="res-requests-hint" className="text-ivory/30 text-xs mt-1">
                          Maximum 500 characters
                        </p>
                        {errors.specialRequests && (
                          <p id="res-requests-error" role="alert" className="text-red-400 text-xs mt-1">
                            {errors.specialRequests.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-6 py-4 bg-gradient-to-r from-saffron to-saffron-dark text-charcoal-900 font-semibold text-base rounded-xl hover:shadow-[0_0_30px_rgba(230,163,74,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(15,15,15,0.95)] flex items-center justify-center gap-2"
                      aria-label={isSubmitting ? "Processing your reservation..." : "Confirm table reservation"}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        "Confirm Reservation"
                      )}
                    </button>

                    <p className="text-center text-ivory/30 text-xs mt-4">
                      By reserving, you agree to our cancellation policy. No credit card required.
                    </p>
                  </form>
                </>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
