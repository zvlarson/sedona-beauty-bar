"use client";

import { Calendar, MessageCircle } from "lucide-react";
import { bookingConfig, businessInfo } from "@/lib/config";

export function MobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-charcoal/95 backdrop-blur-sm border-t border-warm-gray-dark/50 safe-area-bottom">
      <div className="flex items-stretch">
        <a
          href={businessInfo.smsLink}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 text-warm-white/90 text-sm font-medium tracking-wide uppercase border-r border-warm-gray-dark/50 active:bg-warm-gray-dark transition-colors"
          aria-label="Text to book appointment"
        >
          <MessageCircle size={18} />
          <span>Text Us</span>
        </a>
        <a
          href={bookingConfig.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-terracotta text-warm-white text-sm font-medium tracking-wide uppercase active:bg-terracotta-muted transition-colors"
          aria-label="Book appointment online"
        >
          <Calendar size={18} />
          <span>{bookingConfig.ctaText}</span>
        </a>
      </div>
    </div>
  );
}
