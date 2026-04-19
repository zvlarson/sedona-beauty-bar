import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/SocialIcons";
import { siteConfig, businessInfo, socialLinks, bookingConfig } from "@/lib/config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-warm-white/80" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-warm-white tracking-wide">
                {siteConfig.name}
              </h2>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-warm-white/60">
              Premium eyelash extensions by Master Lash Artist {businessInfo.owner}. 
              Serving Jupiter, Palm Beach Gardens, Tequesta, and surrounding South Florida communities.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Sedona Beauty Bar on Instagram"
                className="text-warm-white/50 hover:text-terracotta-muted transition-colors duration-300"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Sedona Beauty Bar on Facebook"
                className="text-warm-white/50 hover:text-terracotta-muted transition-colors duration-300"
              >
                <FacebookIcon size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-warm-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/services", label: "Services & Pricing" },
                { href: "/about", label: "About Haley" },
                { href: "/gallery", label: "Gallery" },
                { href: "/faqs", label: "FAQs & Aftercare" },
                { href: "/contact", label: "Contact" },
                { href: "/book", label: "Book Now" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-warm-white/60 hover:text-terracotta-muted transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / NAP */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-warm-white mb-4">
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-terracotta-muted" />
                <a
                  href={businessInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-white/60 hover:text-warm-white transition-colors"
                >
                  {businessInfo.address.full}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-terracotta-muted" />
                <a
                  href={businessInfo.phoneTel}
                  className="text-warm-white/60 hover:text-warm-white transition-colors"
                >
                  {businessInfo.phoneFormatted}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-terracotta-muted" />
                <div className="text-warm-white/60">
                  <p>Tue–Fri: 10 AM – 7 PM</p>
                  <p>Sat: 10 AM – 4 PM</p>
                  <p>Sun–Mon: Closed</p>
                </div>
              </li>
            </ul>
          </div>

          {/* CTA Column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-warm-white mb-4">
              Book an Appointment
            </h3>
            <p className="text-sm text-warm-white/60 mb-6">
              Ready for your best lashes? Book online or text us directly.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={bookingConfig.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-terracotta text-warm-white text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-terracotta-muted transition-colors duration-300"
              >
                {bookingConfig.ctaText}
              </a>
              <a
                href={businessInfo.smsLink}
                className="inline-flex items-center justify-center px-6 py-3 border border-warm-white/20 text-warm-white/80 text-sm font-medium tracking-wider uppercase rounded-sm hover:border-terracotta-muted hover:text-terracotta-muted transition-colors duration-300"
              >
                Text to Book
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-warm-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warm-white/40">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Eyelash Extensions in Jupiter, FL · {businessInfo.address.full} · {businessInfo.phoneFormatted}
          </p>
        </div>
      </div>
    </footer>
  );
}
