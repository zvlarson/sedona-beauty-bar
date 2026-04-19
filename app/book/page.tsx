import type { Metadata } from "next";
import { bookingConfig, siteConfig, businessInfo } from "@/lib/config";
import { Calendar, Phone, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Book Now",
  description: "Book your eyelash extension appointment at Sedona Beauty Bar in Jupiter, FL. Schedule online or text (520) 904-8470 for classic, hybrid, and volume lash sets.",
  alternates: { canonical: `${siteConfig.url}/book` },
};

export default function BookPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-champagne-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta mb-3">Schedule Your Visit</p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl lg:text-6xl font-light text-charcoal">Book an Appointment</h1>
          <p className="mt-4 text-warm-gray leading-relaxed max-w-2xl mx-auto">
            Ready for your best lashes? Book online through our scheduling system or text us directly.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-warm-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <a href={bookingConfig.url} target="_blank" rel="noopener noreferrer"
              className="group bg-champagne-light rounded-sm p-8 md:p-10 border border-sandstone-light/30 hover:border-terracotta/30 hover:shadow-lg transition-all duration-300 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-warm-white flex items-center justify-center mb-6 group-hover:bg-terracotta/10 transition-colors duration-300">
                <Calendar size={28} className="text-terracotta" />
              </div>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-medium text-charcoal mb-3">Book Online</h2>
              <p className="text-sm text-warm-gray leading-relaxed mb-6">
                View available appointment times and book directly through our online scheduling system. Quick, easy, and instant confirmation.
              </p>
              <span className="inline-flex items-center gap-2 px-8 py-3 bg-charcoal text-warm-white text-sm font-medium tracking-wider uppercase rounded-sm group-hover:bg-warm-gray-dark transition-colors duration-300">
                <Calendar size={16} />{bookingConfig.ctaText}
              </span>
            </a>

            <a href={businessInfo.smsLink}
              className="group bg-champagne-light rounded-sm p-8 md:p-10 border border-sandstone-light/30 hover:border-terracotta/30 hover:shadow-lg transition-all duration-300 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-warm-white flex items-center justify-center mb-6 group-hover:bg-terracotta/10 transition-colors duration-300">
                <MessageCircle size={28} className="text-terracotta" />
              </div>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-medium text-charcoal mb-3">Text to Book</h2>
              <p className="text-sm text-warm-gray leading-relaxed mb-6">
                Prefer texting? Send us a message and we&apos;ll get you scheduled. Quick responses during business hours.
              </p>
              <span className="inline-flex items-center gap-2 px-8 py-3 border-2 border-charcoal text-charcoal text-sm font-medium tracking-wider uppercase rounded-sm group-hover:bg-charcoal group-hover:text-warm-white transition-all duration-300">
                <MessageCircle size={16} />Text {businessInfo.phoneFormatted}
              </span>
            </a>
          </div>

          {/*
            TODO Phase 2: Replace the cards above with an embedded Square booking widget.
            Square embed options:
            1. Square Online Booking Widget: <script src="https://square.site/appointments/buyer/widget/YOUR_ID.js"></script>
            2. Square Appointments Button
            3. Square API Integration (Phase 3): POST /v2/bookings, GET /v2/bookings/availability
            See: https://developer.squareup.com/docs/appointments-api/overview
          */}

          <div className="mt-12 text-center">
            <p className="text-warm-gray mb-4">You can also call us directly:</p>
            <a href={businessInfo.phoneTel} className="inline-flex items-center gap-2 text-lg font-medium text-charcoal hover:text-terracotta transition-colors">
              <Phone size={20} />{businessInfo.phoneFormatted}
            </a>
          </div>
        </div>
      </section>
      <div className="h-16 md:hidden" />
    </>
  );
}
