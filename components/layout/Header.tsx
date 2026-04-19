"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { bookingConfig, siteConfig } from "@/lib/config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-warm-white/90 backdrop-blur-md border-b border-sandstone-light/40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-semibold tracking-wide text-charcoal group-hover:text-terracotta transition-colors duration-300">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-warm-gray hover:text-terracotta transition-colors duration-300 tracking-wide uppercase"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={bookingConfig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-6 py-2.5 bg-charcoal text-warm-white text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-warm-gray-dark transition-colors duration-300"
            >
              {bookingConfig.ctaText}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-charcoal hover:text-terracotta transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 bg-warm-white border-b border-sandstone-light/40 shadow-lg"
          >
            <div className="flex flex-col px-6 py-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-warm-gray hover:text-terracotta transition-colors tracking-wide uppercase py-2"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={bookingConfig.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-6 py-3 bg-charcoal text-warm-white text-center text-sm font-medium tracking-wider uppercase rounded-sm"
              >
                {bookingConfig.ctaText}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
