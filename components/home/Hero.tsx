"use client";

import { motion } from "framer-motion";
import { BookingButton, TextCTAButton } from "@/components/BookingButton";
import { siteConfig, businessInfo } from "@/lib/config";

export function Hero() {
  return (
    <section
      className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Welcome to Sedona Beauty Bar"
    >
      {/* Background — gradient placeholder for hero image/video */}
      {/* TODO: Replace with hero image or looping video */}
      <div className="absolute inset-0 bg-gradient-to-br from-champagne via-blush-light to-sandstone-light" />
      
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Hero image placeholder */}
      {/* 
        TODO: Add hero image. Options:
        1. Still image: Drop a high-quality image into /public/media/hero/hero-main.jpg
           and use next/image with fill and priority props
        2. Video loop: Drop a short MP4 into /public/media/hero/hero-video.mp4
           and use a <video> tag with autoPlay, muted, loop, playsInline
      */}

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-warm-gray mb-4 md:mb-6">
            {businessInfo.address.city}, Florida
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-charcoal leading-[1.1] tracking-tight"
        >
          {siteConfig.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-4 md:mt-6 text-lg md:text-xl text-warm-gray font-light max-w-2xl mx-auto leading-relaxed"
        >
          Premium eyelash extensions by Master Lash Artist{" "}
          <span className="text-charcoal font-normal">{businessInfo.owner}</span>.
          Classic, hybrid, and hand-made volume sets — designed for your eyes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
          className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <BookingButton variant="primary" size="lg" />
          <TextCTAButton />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 text-xs text-warm-gray-light tracking-wide"
        >
          ★★★★★ 5.0 Rating · 12+ Five-Star Reviews
        </motion.p>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-warm-white to-transparent" />
    </section>
  );
}
