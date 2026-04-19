"use client";

import { motion } from "framer-motion";
import { BookingButton, TextCTAButton } from "@/components/BookingButton";

export function CTASection() {
  return (
    <section className="py-20 md:py-28 bg-charcoal relative overflow-hidden" aria-labelledby="cta-heading">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
        backgroundSize: "40px 40px",
      }} />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta-muted mb-3">
            Ready for Beautiful Lashes?
          </p>
          <h2
            id="cta-heading"
            className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl lg:text-5xl font-light text-warm-white"
          >
            Your Best Lashes Are One Appointment Away
          </h2>
          <p className="mt-4 text-warm-white/60 leading-relaxed max-w-xl mx-auto">
            Book your appointment today and experience the Sedona Beauty Bar difference.
            New clients welcome — let&apos;s create your perfect lash look.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <BookingButton variant="secondary" size="lg" />
            <a
              href="sms:+15209048470"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 border-2 border-warm-white/30 text-warm-white/80 text-sm font-medium tracking-wider uppercase rounded-sm hover:border-warm-white hover:text-warm-white transition-all duration-300"
            >
              Text to Book
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
