"use client";

import { motion } from "framer-motion";
import { getFeaturedReviews, reviewSummary } from "@/data/reviews";
import { Star, Quote } from "lucide-react";

export function ReviewsSection() {
  const featured = getFeaturedReviews();

  return (
    <section className="py-20 md:py-28 bg-champagne" aria-labelledby="reviews-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta mb-3">
            Client Love
          </p>
          <h2
            id="reviews-heading"
            className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl lg:text-5xl font-light text-charcoal"
          >
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={20}
                className="fill-terracotta text-terracotta"
              />
            ))}
          </div>
          <p className="mt-2 text-sm text-warm-gray">
            {reviewSummary.averageRating} stars · {reviewSummary.totalReviews}+ reviews
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featured.slice(0, 6).map((review, i) => (
            <motion.blockquote
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative bg-warm-white rounded-sm p-8 border border-sandstone-light/30"
            >
              <Quote
                size={24}
                className="text-sandstone-light mb-4"
              />
              <p className="text-sm text-warm-gray leading-relaxed italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-sandstone-light flex items-center justify-center text-xs font-semibold text-warm-gray-dark">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal">
                    {review.author}
                  </p>
                  {review.service && (
                    <p className="text-xs text-warm-gray-light">{review.service}</p>
                  )}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
