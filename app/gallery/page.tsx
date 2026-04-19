"use client";

import { useState } from "react";
import { galleryItems, galleryCategories, type GalleryCategory } from "@/data/gallery";
import { motion, AnimatePresence } from "framer-motion";
import { BookingButton } from "@/components/BookingButton";

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory | "all">("all");
  const filtered = activeFilter === "all" ? galleryItems : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-champagne-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta mb-3">Our Work</p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl lg:text-6xl font-light text-charcoal">Lash Gallery</h1>
          <p className="mt-4 text-warm-gray leading-relaxed max-w-2xl mx-auto">
            Browse our portfolio of eyelash extension styles — from natural classic sets to full-volume glamour. Every set is custom-designed at Sedona Beauty Bar in Jupiter, FL.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id as GalleryCategory | "all")}
                className={`px-5 py-2 text-xs font-medium tracking-wider uppercase rounded-full border transition-all duration-300 ${
                  activeFilter === cat.id
                    ? "bg-charcoal text-warm-white border-charcoal"
                    : "bg-transparent text-warm-gray border-sandstone-light hover:border-charcoal hover:text-charcoal"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="break-inside-avoid"
                >
                  <div className={`relative overflow-hidden rounded-sm bg-champagne-light border border-sandstone-light/20 group ${
                    item.aspectRatio === "portrait" ? "aspect-[3/4]" : item.aspectRatio === "landscape" ? "aspect-[4/3]" : "aspect-square"
                  }`}>
                    {/* TODO: Replace placeholder with next/image when actual files exist in /public/media/gallery/ */}
                    <div className="absolute inset-0 bg-gradient-to-br from-sandstone-light/50 via-blush-light/30 to-champagne flex items-center justify-center">
                      <div className="text-center p-4">
                        <p className="text-xs font-medium text-warm-gray-light uppercase tracking-wider">{item.category}</p>
                        <p className="text-[10px] text-warm-gray-light/70 mt-1">{item.src.split("/").pop()}</p>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-500" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="text-center mt-16">
            <p className="text-warm-gray mb-4">Love what you see? Let&apos;s create your perfect lash look.</p>
            <BookingButton variant="primary" size="lg" />
          </div>
        </div>
      </section>
      <div className="h-16 md:hidden" />
    </>
  );
}
