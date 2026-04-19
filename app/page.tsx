import { Hero } from "@/components/home/Hero";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <AboutPreview />
      <ReviewsSection />
      <CTASection />
      {/* Bottom padding for mobile CTA bar */}
      <div className="h-16 md:hidden" />
    </>
  );
}
