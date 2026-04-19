import type { Metadata } from "next";
import { BookingButton } from "@/components/BookingButton";
import { CTASection } from "@/components/home/CTASection";
import { businessInfo, siteConfig } from "@/lib/config";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Haley Larson | Master Lash Artist",
  description:
    "Meet Haley Larson, Master Lash Artist and owner of Sedona Beauty Bar in Jupiter, FL. Learn about her approach to custom eyelash extensions and why clients trust her.",
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: {
    title: "About Haley Larson | Master Lash Artist | Sedona Beauty Bar",
    description:
      "Meet Haley Larson, certified Master Lash Artist and owner of Sedona Beauty Bar in Jupiter, FL.",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-champagne-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta mb-3">Your Lash Artist</p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl lg:text-6xl font-light text-charcoal">
            Meet {businessInfo.owner}
          </h1>
          <p className="mt-2 text-sm font-medium tracking-wider uppercase text-warm-gray">{businessInfo.title}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-warm-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="relative order-2 lg:order-1">
              {/* TODO: Replace with actual photo of Haley — drop into /public/media/about/haley-portrait.jpg */}
              <div className="aspect-[3/4] bg-gradient-to-br from-sandstone-light via-blush-light to-champagne rounded-sm overflow-hidden sticky top-28">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <p className="font-[family-name:var(--font-heading)] text-2xl text-warm-gray-light">Haley Larson</p>
                    <p className="text-sm text-warm-gray-light mt-2">Drop photo into /public/media/about/</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-sandstone-light/40 rounded-sm -z-10" />
            </div>

            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-medium text-charcoal mb-4">A Passion for Precision</h2>
                <div className="space-y-4 text-warm-gray leading-relaxed">
                  <p>Haley Larson is the founder and lead artist at Sedona Beauty Bar, a boutique eyelash extension studio in the heart of Abacoa in Jupiter, Florida. As a certified Master Lash Artist, Haley brings meticulous technique, creative artistry, and genuine care to every single client.</p>
                  <p>What started as a passion for beauty evolved into a deep commitment to the craft of lash artistry. Haley has invested extensively in advanced training — specializing in hand-made volume fans, hybrid techniques, and custom mapping — to deliver results that are as technically flawless as they are beautiful.</p>
                </div>
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-medium text-charcoal mb-4">Custom Lash Design for Every Client</h2>
                <div className="space-y-4 text-warm-gray leading-relaxed">
                  <p>No two sets of eyes are the same, and Haley believes no two lash sets should be either. Every appointment starts with a personalized consultation to understand your eye shape, natural lash health, lifestyle, and aesthetic goals.</p>
                  <p>Whether you&apos;re looking for a soft, natural classic set for everyday elegance or a bold, fluffy volume look for maximum impact, Haley designs each set from scratch — mapping your lash line, selecting the perfect curl, length, and thickness, and hand-making volume fans in real time for a truly bespoke result.</p>
                </div>
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-medium text-charcoal mb-4">Why Clients Come Back</h2>
                <div className="space-y-4 text-warm-gray leading-relaxed">
                  <p>With a perfect 5.0-star rating and a growing list of loyal clients, the Sedona Beauty Bar experience goes beyond great lashes. Clients describe the studio as cozy, inviting, and immaculately clean — a space that feels personal and relaxing from the moment you arrive.</p>
                  <p>Haley uses only premium, high-quality adhesives and lash materials that are gentle on natural lashes and designed for long-lasting retention. Many clients report no irritation, no itching, and compliment-worthy results that last.</p>
                </div>
              </div>
              <div className="bg-champagne-light rounded-sm p-8 border border-sandstone-light/30">
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-medium text-charcoal mb-4">The Sedona Beauty Bar Difference</h3>
                <ul className="space-y-3">
                  {["Certified Master Lash Artist with advanced training","Hand-made volume fans — never pre-made","Custom lash mapping for every client","Premium, lightweight lash materials","Medical-grade, gentle adhesive for sensitive eyes","Immaculate, cozy private studio in Abacoa","Relaxing, unhurried appointment experience","Exceptional retention clients rave about"].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle size={18} className="shrink-0 mt-0.5 text-terracotta" />
                      <span className="text-sm text-warm-gray">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4"><BookingButton variant="primary" size="lg" /></div>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Haley Larson",
            jobTitle: "Master Lash Artist & Owner",
            worksFor: { "@type": "BeautySalon", name: "Sedona Beauty Bar", address: { "@type": "PostalAddress", streetAddress: "1533 Cades Bay Ave", addressLocality: "Jupiter", addressRegion: "FL", postalCode: "33458" } },
            url: `${siteConfig.url}/about`,
          }),
        }}
      />
      <CTASection />
      <div className="h-16 md:hidden" />
    </>
  );
}
