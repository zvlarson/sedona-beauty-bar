import type { Metadata } from "next";
import { businessInfo, siteConfig, socialLinks, bookingConfig } from "@/lib/config";
import { MapPin, Phone, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/SocialIcons";
import { BookingButton } from "@/components/BookingButton";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Sedona Beauty Bar in Jupiter, FL. Call, text, or visit us at 1533 Cades Bay Ave in Abacoa. Book your eyelash extension appointment today.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-champagne-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-terracotta mb-3">Get in Touch</p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl lg:text-6xl font-light text-charcoal">Contact Us</h1>
          <p className="mt-4 text-warm-gray leading-relaxed max-w-2xl mx-auto">
            Ready to book your appointment or have a question? We&apos;d love to hear from you. Text, call, or visit Sedona Beauty Bar in Jupiter, FL.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-warm-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-8">
              <div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-3xl font-medium text-charcoal mb-6">Visit Sedona Beauty Bar</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-champagne-light flex items-center justify-center shrink-0"><MapPin size={18} className="text-terracotta" /></div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-charcoal mb-1">Address</h3>
                      <a href={businessInfo.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-warm-gray hover:text-terracotta transition-colors">
                        {businessInfo.address.full}<br /><span className="text-sm text-warm-gray-light">In the heart of Abacoa, Jupiter</span>
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-champagne-light flex items-center justify-center shrink-0"><Phone size={18} className="text-terracotta" /></div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-charcoal mb-1">Phone</h3>
                      <a href={businessInfo.phoneTel} className="text-warm-gray hover:text-terracotta transition-colors">{businessInfo.phoneFormatted}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-champagne-light flex items-center justify-center shrink-0"><MessageCircle size={18} className="text-terracotta" /></div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-charcoal mb-1">Text Us</h3>
                      <a href={businessInfo.smsLink} className="text-warm-gray hover:text-terracotta transition-colors">{businessInfo.phoneFormatted}</a>
                      <p className="text-xs text-warm-gray-light mt-1">Texting is the quickest way to book or ask questions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-champagne-light flex items-center justify-center shrink-0"><Clock size={18} className="text-terracotta" /></div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-charcoal mb-1">Hours</h3>
                      <div className="text-sm text-warm-gray space-y-1">
                        {Object.entries(businessInfo.hours).map(([day, hours]) => (
                          <div key={day} className="flex justify-between gap-8">
                            <span className="capitalize font-medium min-w-[90px]">{day}</span>
                            <span className={hours === "Closed" ? "text-warm-gray-light" : ""}>{hours}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-champagne-light flex items-center justify-center shrink-0"><InstagramIcon size={18} className="text-terracotta" /></div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-charcoal mb-1">Follow Us</h3>
                      <div className="flex items-center gap-4">
                        <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-warm-gray hover:text-terracotta transition-colors text-sm">Instagram {socialLinks.instagramHandle}</a>
                        <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-warm-gray hover:text-terracotta transition-colors"><FacebookIcon size={18} /></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <BookingButton variant="primary" size="md" />
                <a href={businessInfo.smsLink} className="inline-flex items-center justify-center gap-2 px-7 py-3 border-2 border-charcoal text-charcoal text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-charcoal hover:text-warm-white transition-all duration-300">
                  <MessageCircle size={16} />Text to Book
                </a>
              </div>
            </div>

            <div>
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] bg-champagne-light rounded-sm overflow-hidden border border-sandstone-light/30">
                {/* TODO: Replace with Google Maps iframe embed */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin size={48} className="mx-auto text-sandstone mb-4" />
                    <p className="font-[family-name:var(--font-heading)] text-xl text-warm-gray-light mb-2">Map Embed</p>
                    <p className="text-sm text-warm-gray-light mb-4">Replace with Google Maps iframe embed</p>
                    <a href={businessInfo.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-terracotta hover:text-terracotta-muted transition-colors">
                      <ExternalLink size={14} />Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-medium text-charcoal mb-4">Serving South Florida</h2>
            <p className="text-sm text-warm-gray max-w-2xl mx-auto">
              Sedona Beauty Bar proudly serves clients from {businessInfo.serviceArea.join(", ")}, and surrounding communities in Palm Beach County and Martin County.
            </p>
          </div>
        </div>
      </section>
      <div className="h-16 md:hidden" />
    </>
  );
}
