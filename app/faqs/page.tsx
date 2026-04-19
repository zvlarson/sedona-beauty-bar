import type { Metadata } from "next";
import { faqs, faqCategories, getFAQsByCategory } from "@/data/faqs";
import { CTASection } from "@/components/home/CTASection";
import { siteConfig } from "@/lib/config";
import { FAQAccordion } from "./FAQAccordion";

export const metadata: Metadata = {
  title: "FAQs & Lash Aftercare",
  description:
    "Frequently asked questions about eyelash extensions at Sedona Beauty Bar in Jupiter, FL. Learn about lash aftercare, preparation, styles, pricing, and more.",
  alternates: { canonical: `${siteConfig.url}/faqs` },
  openGraph: {
    title: "FAQs & Aftercare | Eyelash Extensions | Sedona Beauty Bar",
    description:
      "Everything you need to know about eyelash extensions — preparation, aftercare, styles, pricing, and booking at Sedona Beauty Bar in Jupiter, FL.",
  },
};

export default function FAQsPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-champagne-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta mb-3">Questions & Aftercare</p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl lg:text-6xl font-light text-charcoal">Frequently Asked Questions</h1>
          <p className="mt-4 text-warm-gray leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about eyelash extensions, aftercare, and your visit to Sedona Beauty Bar in Jupiter, FL.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-warm-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category) => {
            const categoryFaqs = getFAQsByCategory(category.id);
            if (categoryFaqs.length === 0) return null;
            return (
              <div key={category.id} className="mb-12 last:mb-0">
                <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-medium text-charcoal mb-6">{category.name}</h2>
                <div className="space-y-3">
                  {categoryFaqs.map((faq) => (
                    <FAQAccordion key={faq.id} question={faq.question} answer={faq.answer} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />
      <CTASection />
      <div className="h-16 md:hidden" />
    </>
  );
}
