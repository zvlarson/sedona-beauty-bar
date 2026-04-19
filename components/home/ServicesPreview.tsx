"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getPopularServices } from "@/data/services";
import { BookingButton } from "@/components/BookingButton";
import { Clock, ArrowRight } from "lucide-react";

export function ServicesPreview() {
  const popular = getPopularServices();

  return (
    <section className="py-20 md:py-28 bg-warm-white" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta mb-3">
            Our Services
          </p>
          <h2
            id="services-heading"
            className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl lg:text-5xl font-light text-charcoal"
          >
            Lash Extensions, Tailored to You
          </h2>
          <p className="mt-4 text-warm-gray leading-relaxed">
            Every set is custom-designed for your unique eye shape, lifestyle, and desired look.
            From natural enhancement to full-volume glamour.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {popular.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-champagne-light rounded-sm p-8 md:p-10 border border-sandstone-light/30 hover:border-sandstone/50 hover:shadow-lg transition-all duration-500"
            >
              {service.popular && (
                <span className="absolute top-4 right-4 text-[10px] font-semibold tracking-wider uppercase bg-terracotta/10 text-terracotta px-3 py-1 rounded-full">
                  Popular
                </span>
              )}
              <h3 className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-medium text-charcoal">
                {service.name}
              </h3>
              <p className="mt-3 text-sm text-warm-gray leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 flex items-center gap-4 text-sm">
                <span className="font-semibold text-charcoal text-lg">
                  {service.price}
                </span>
                {service.duration && (
                  <span className="flex items-center gap-1 text-warm-gray-light">
                    <Clock size={14} />
                    {service.duration}
                  </span>
                )}
              </div>
              <div className="mt-6">
                <BookingButton variant="text-cta" size="sm">
                  Book This Service →
                </BookingButton>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium tracking-wider uppercase text-charcoal hover:text-terracotta transition-colors duration-300 group"
          >
            View All Services & Pricing
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
