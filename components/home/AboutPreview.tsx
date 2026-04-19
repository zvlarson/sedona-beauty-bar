"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { businessInfo } from "@/lib/config";

export function AboutPreview() {
  return (
    <section className="py-20 md:py-28 bg-warm-white" aria-labelledby="about-preview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* TODO: Replace with actual photo of Haley */}
            <div className="aspect-[4/5] bg-gradient-to-br from-sandstone-light via-blush-light to-champagne rounded-sm overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="font-[family-name:var(--font-heading)] text-2xl text-warm-gray-light">
                    Photo of Haley
                  </p>
                  <p className="text-sm text-warm-gray-light mt-2">
                    Drop image into /public/media/about/haley-portrait.jpg
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-sandstone-light/40 rounded-sm -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta mb-3">
              Meet Your Lash Artist
            </p>
            <h2
              id="about-preview-heading"
              className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl lg:text-5xl font-light text-charcoal"
            >
              {businessInfo.owner}
            </h2>
            <p className="mt-2 text-sm font-medium tracking-wider uppercase text-warm-gray">
              {businessInfo.title}
            </p>
            <div className="mt-6 space-y-4 text-warm-gray leading-relaxed">
              <p>
                With a passion for precision and an eye for what makes each client uniquely beautiful,
                Haley has built Sedona Beauty Bar into one of Jupiter&apos;s most trusted lash studios.
              </p>
              <p>
                Her approach blends artistry with meticulous technique. Every set is custom-designed —
                from mapping your eye shape to hand-making each volume fan — creating results that
                enhance your natural beauty without ever feeling heavy or overdone.
              </p>
              <p>
                Clients describe the experience as relaxing, comfortable, and personal. Many fall
                asleep in the luxurious recliner and leave feeling confident and beautiful.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-medium tracking-wider uppercase text-charcoal hover:text-terracotta transition-colors duration-300 group"
              >
                More About Haley
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
