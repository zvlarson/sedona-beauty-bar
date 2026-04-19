import { bookingConfig, businessInfo } from "@/lib/config";
import { Calendar, MessageCircle } from "lucide-react";

interface BookingButtonProps {
  variant?: "primary" | "secondary" | "outline" | "text-cta";
  size?: "sm" | "md" | "lg";
  className?: string;
  children?: React.ReactNode;
}

export function BookingButton({
  variant = "primary",
  size = "md",
  className = "",
  children,
}: BookingButtonProps) {
  const sizeClasses = {
    sm: "px-5 py-2 text-xs",
    md: "px-7 py-3 text-sm",
    lg: "px-10 py-4 text-base",
  };

  const variantClasses = {
    primary:
      "bg-charcoal text-warm-white hover:bg-warm-gray-dark",
    secondary:
      "bg-terracotta text-warm-white hover:bg-terracotta-muted",
    outline:
      "border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-warm-white",
    "text-cta":
      "bg-transparent text-terracotta hover:text-terracotta-muted underline underline-offset-4",
  };

  // TODO Phase 2: Replace this anchor with a component that opens
  // a Square embed widget or modal instead of navigating away.
  // TODO Phase 3: Replace with Square API-driven booking flow component.

  return (
    <a
      href={bookingConfig.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 font-medium tracking-wider uppercase rounded-sm transition-all duration-300 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {variant !== "text-cta" && <Calendar size={size === "sm" ? 14 : 16} />}
      {children || bookingConfig.ctaText}
    </a>
  );
}

export function TextCTAButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={businessInfo.smsLink}
      className={`inline-flex items-center justify-center gap-2 px-7 py-3 border-2 border-charcoal text-charcoal text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-charcoal hover:text-warm-white transition-all duration-300 ${className}`}
    >
      <MessageCircle size={16} />
      {bookingConfig.ctaTextSms}
    </a>
  );
}
