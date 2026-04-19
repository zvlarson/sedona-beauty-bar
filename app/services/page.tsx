import type { Metadata } from "next";
import { services, serviceCategories, getServicesByCategory } from "@/data/services";
import { BookingButton } from "@/components/BookingButton";
import { CTASection } from "@/components/home/CTASection";
import { Clock } from "lucide-react";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Eyelash extension services and pricing at Sedona Beauty Bar in Jupiter, FL. Classic, hybrid, volume, and mega volume lash sets, fills, and more by Master Lash Artist Haley Larson.",
  alternates: { canonical: `${siteConfig.url}/services` },
  openGraph: {
    title: "Lash Extension Services & Pricing | Sedona Beauty Bar",
    description:
      "View our full menu of eyelash extension services including classic, hybrid, hand-made volume, and mega volume sets. Serving Jupiter, Palm Beach Gardens, Tequesta & more.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-champagne-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta mb-3">
            Services & Pricing
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl lg:text-6xl font-light text-charcoal">
            Eyelash Extension Services
          </h1>
          <p className="mt-4 text-warm-gray leading-relaxed max-w-2xl mx-auto">
            Every lash set at Sedona Beauty Bar is custom-designed by Master Lash Artist Haley Larson.
            From natural classic sets to full-volume glamour — your perfect look, tailored to you.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-warm-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {serviceCategories.map((category) => {
            const categoryServices = getServicesByCategory(category.id);
            if (categoryServices.length === 0) return null;
            return (
              <div key={category.id} className="mb-16 last:mb-0">
                <div className="mb-8">
                  <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-medium text-charcoal">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-sm text-warm-gray">{category.description}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categoryServices.map((service) => (
                    <div
                      key={service.id}
                      className="bg-champagne-light rounded-sm p-6 md:p-8 border border-sandstone-light/30 hover:border-sandstone/40 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-[family-name:var(--font-heading)] text-lg md:text-xl font-medium text-charcoal">
                            {service.name}
                          </h3>
                          <p className="mt-2 text-sm text-warm-gray leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xl font-semibold text-charcoal">{service.price}</p>
                          {service.priceNote && (
                            <p className="text-xs text-warm-gray-light mt-1">{service.priceNote}</p>
                          )}
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-sm text-warm-gray-light">
                          <Clock size={14} />
                          {service.duration}
                        </span>
                        <BookingButton variant="text-cta" size="sm">
                          Book →
                        </BookingButton>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="mt-12 p-6 bg-blush-light/50 rounded-sm border border-blush/30 text-center">
            <p className="text-sm text-warm-gray">
              <strong className="text-charcoal">Note:</strong> Prices are subject to change.
              Contact us for the most current pricing. All services include a consultation to
              determine the best style for your eye shape and desired look.
            </p>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Eyelash Extension Services at Sedona Beauty Bar",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: s.name,
                description: s.description,
                provider: { "@type": "BeautySalon", name: "Sedona Beauty Bar" },
                areaServed: { "@type": "City", name: "Jupiter, FL" },
                offers: { "@type": "Offer", price: s.price.replace("$", ""), priceCurrency: "USD" },
              },
            })),
          }),
        }}
      />
      <CTASection />
      <div className="h-16 md:hidden" />
    </>
  );
}
