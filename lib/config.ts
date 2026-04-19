// =============================================================================
// CENTRALIZED CONFIGURATION — Edit business info, booking URLs, and contact
// details here. All components pull from this single source of truth.
// =============================================================================

export const siteConfig = {
  name: "Sedona Beauty Bar",
  tagline: "Master Lash Artist · Jupiter, FL",
  description:
    "Premium eyelash extensions in Jupiter, Florida. Sedona Beauty Bar offers classic, hybrid, and hand-made volume lash sets by Master Lash Artist Haley Larson. Serving Jupiter, Palm Beach Gardens, Tequesta, Juno Beach, and West Palm Beach.",
  url: "https://www.sedonabeautybar.com", // TODO: Update with final domain
  ogImage: "/media/hero/og-image.jpg", // TODO: Replace with actual OG image
} as const;

export const businessInfo = {
  owner: "Haley Larson",
  title: "Master Lash Artist & Owner",
  phone: "520-904-8470",
  phoneFormatted: "(520) 904-8470",
  phoneTel: "tel:+15209048470",
  smsLink: "sms:+15209048470",
  email: "info@sedonabeautybar.com", // TODO: Confirm email address
  address: {
    street: "1533 Cades Bay Ave",
    city: "Jupiter",
    state: "FL",
    zip: "33458",
    full: "1533 Cades Bay Ave, Jupiter, FL 33458",
    neighborhood: "Abacoa",
  },
  googleMapsUrl:
    "https://maps.google.com/maps?q=1533+Cades+Bay+Ave+Jupiter+FL+33458",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3556.0!2d-80.1!3d26.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s1533+Cades+Bay+Ave%2C+Jupiter%2C+FL+33458!5e0!3m2!1sen!2sus!4v1700000000000", // TODO: Replace with actual embed URL from Google Maps
  hours: {
    monday: "Closed",
    tuesday: "10:00 AM – 7:00 PM",
    wednesday: "10:00 AM – 7:00 PM",
    thursday: "10:00 AM – 7:00 PM",
    friday: "10:00 AM – 7:00 PM",
    saturday: "10:00 AM – 4:00 PM",
    sunday: "Closed",
  },
  serviceArea: [
    "Jupiter",
    "Palm Beach Gardens",
    "Tequesta",
    "Juno Beach",
    "West Palm Beach",
    "Abacoa",
    "North Palm Beach",
    "Singer Island",
    "Hobe Sound",
    "Stuart",
  ],
} as const;

export const socialLinks = {
  instagram: "https://www.instagram.com/sedonabeautybar",
  instagramHandle: "@sedonabeautybar",
  facebook: "https://www.facebook.com/SedonaBeautyBar",
  squareSite: "https://sedonabeautybar.square.site",
  yelp: "https://www.yelp.com/biz/sedona-beauty-bar-jupiter",
  google:
    "https://maps.google.com/maps?cid=482697984215843134", // TODO: Confirm Google Business Profile link
} as const;

// =============================================================================
// BOOKING CONFIGURATION
// Phase 1: Direct link to Square booking page
// Phase 2: TODO — Replace with Square embed widget code
// Phase 3: TODO — Replace with Square API-driven booking flow
// =============================================================================

export const bookingConfig = {
  // Primary booking URL — change this one value to update all CTAs sitewide
  url: "https://sedonabeautybar.square.site/s/appointments",

  // Square site base URL
  squareSiteUrl: "https://sedonabeautybar.square.site",

  // TODO Phase 2: Square embed/widget configuration
  // squareEmbedSiteId: "YOUR_SQUARE_SITE_ID",
  // squareLocationId: "YOUR_SQUARE_LOCATION_ID",

  // TODO Phase 3: Square API configuration
  // squareApiUrl: "https://connect.squareup.com/v2",
  // squareAccessToken: process.env.SQUARE_ACCESS_TOKEN,

  ctaText: "Book Now",
  ctaTextMobile: "Book Appointment",
  ctaTextSms: "Text to Book",
} as const;
