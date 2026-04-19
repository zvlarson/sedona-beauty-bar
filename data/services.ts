// =============================================================================
// SERVICES DATA — Edit service names, descriptions, pricing, and durations here.
// All service pages and components pull from this file.
// =============================================================================

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  price: string;
  priceNote?: string;
  bookingUrl?: string; // Optional per-service deep link
  featured: boolean;
  popular?: boolean;
}

export type ServiceCategory =
  | "full-sets"
  | "fills"
  | "lash-removal"
  | "specialty";

export interface ServiceCategoryInfo {
  id: ServiceCategory;
  name: string;
  description: string;
}

export const serviceCategories: ServiceCategoryInfo[] = [
  {
    id: "full-sets",
    name: "Full Sets",
    description:
      "A complete eyelash extension application for first-time clients or those starting fresh. Each lash is hand-applied for a custom, natural-to-dramatic look.",
  },
  {
    id: "fills",
    name: "Fills",
    description:
      "Maintenance appointments to replace lashes that have naturally shed and keep your set looking full and fresh.",
  },
  {
    id: "lash-removal",
    name: "Lash Removal",
    description:
      "Safe, gentle professional removal of eyelash extensions without damage to your natural lashes.",
  },
  {
    id: "specialty",
    name: "Specialty Services",
    description:
      "Additional beauty treatments and enhancements available at Sedona Beauty Bar.",
  },
];

export const services: Service[] = [
  // Full Sets
  {
    id: "classic-full-set",
    name: "Classic Full Set",
    category: "full-sets",
    description:
      "One extension per natural lash for a naturally enhanced look. Perfect for clients who want subtle length and definition without a heavy, dramatic feel.",
    duration: "2–2.5 hours",
    price: "$150",
    featured: true,
    popular: true,
  },
  {
    id: "hybrid-full-set",
    name: "Hybrid Full Set",
    category: "full-sets",
    description:
      "A textured mix of classic and volume techniques for dimension and fullness. Ideal for clients who want more than classic but less than a full volume look.",
    duration: "2–2.5 hours",
    price: "$175",
    featured: true,
    popular: true,
  },
  {
    id: "volume-full-set",
    name: "Hand-Made Volume Full Set",
    category: "full-sets",
    description:
      "Hand-made volume fans applied to each natural lash for a soft, fluffy, full look. Haley's signature technique creates lightweight fans customized to your eye shape.",
    duration: "2.5–3 hours",
    price: "$200",
    featured: true,
    popular: true,
  },
  {
    id: "mega-volume-full-set",
    name: "Mega Volume Full Set",
    category: "full-sets",
    description:
      "Ultra-full, dramatic lash look using the finest diameter extensions for maximum density with minimal weight. A bold, glamorous set for those who love a statement lash.",
    duration: "3–3.5 hours",
    price: "$250",
    featured: false,
  },

  // Fills
  {
    id: "classic-fill",
    name: "Classic Fill",
    category: "fills",
    description:
      "Refresh your classic lash set. Best scheduled every 2–3 weeks to maintain a full, polished look.",
    duration: "1–1.5 hours",
    price: "$65",
    priceNote: "2–3 week fill",
    featured: true,
  },
  {
    id: "hybrid-fill",
    name: "Hybrid Fill",
    category: "fills",
    description:
      "Maintenance for your hybrid set with a blend of classic and volume replacements.",
    duration: "1–1.5 hours",
    price: "$75",
    priceNote: "2–3 week fill",
    featured: true,
  },
  {
    id: "volume-fill",
    name: "Volume Fill",
    category: "fills",
    description:
      "Refresh your volume set with new hand-made fans to maintain that full, fluffy look.",
    duration: "1.5–2 hours",
    price: "$85",
    priceNote: "2–3 week fill",
    featured: true,
  },
  {
    id: "mega-volume-fill",
    name: "Mega Volume Fill",
    category: "fills",
    description:
      "Maintenance for mega volume sets to keep maximum fullness and drama.",
    duration: "1.5–2 hours",
    price: "$100",
    priceNote: "2–3 week fill",
    featured: false,
  },

  // Lash Removal
  {
    id: "lash-removal",
    name: "Lash Extension Removal",
    category: "lash-removal",
    description:
      "Professional, safe removal of existing eyelash extensions using a gentle cream remover. Protects the health of your natural lashes.",
    duration: "30–45 min",
    price: "$40",
    featured: false,
  },

  // Specialty
  {
    id: "lash-tint",
    name: "Lash Tint",
    category: "specialty",
    description:
      "A semi-permanent dye applied to your natural lashes for a darker, more defined look without mascara.",
    duration: "30 min",
    price: "$35",
    featured: false,
  },
  {
    id: "brow-wax",
    name: "Brow Wax & Shape",
    category: "specialty",
    description:
      "Expert brow shaping with precision waxing to frame your face and complement your lash look.",
    duration: "15–20 min",
    price: "$25",
    featured: false,
  },
];

// NOTE: Prices and durations are approximate and sourced from publicly visible
// information. Update this file when pricing changes. All components referencing
// services use this single data source.

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return services.filter((s) => s.category === category);
}

export function getFeaturedServices(): Service[] {
  return services.filter((s) => s.featured);
}

export function getPopularServices(): Service[] {
  return services.filter((s) => s.popular);
}
