// =============================================================================
// FAQ DATA — Edit questions, answers, and categories here.
// Used on the FAQ page and for FAQ schema markup.
// =============================================================================

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory;
}

export type FAQCategory =
  | "general"
  | "preparation"
  | "aftercare"
  | "services"
  | "booking"
  | "location";

export const faqCategories: { id: FAQCategory; name: string }[] = [
  { id: "general", name: "General" },
  { id: "services", name: "Services & Styles" },
  { id: "preparation", name: "Before Your Appointment" },
  { id: "aftercare", name: "Aftercare" },
  { id: "booking", name: "Booking & Policies" },
  { id: "location", name: "Location" },
];

export const faqs: FAQ[] = [
  // General
  {
    id: "what-are-lash-extensions",
    question: "What are eyelash extensions?",
    answer:
      "Eyelash extensions are semi-permanent fibers individually applied to each of your natural lashes using a medical-grade adhesive. They add length, curl, and fullness to your natural lashes without mascara. At Sedona Beauty Bar in Jupiter, FL, we use premium lightweight lashes that feel comfortable and look natural — or dramatic, depending on the style you choose.",
    category: "general",
  },
  {
    id: "how-long-do-extensions-last",
    question: "How long do eyelash extensions last?",
    answer:
      "Eyelash extensions last through a full growth cycle of your natural lashes — typically 4 to 6 weeks. However, because natural lashes shed daily, most clients schedule fill appointments every 2 to 3 weeks to maintain a full, fresh look. With proper aftercare, you can enjoy beautiful retention between visits.",
    category: "general",
  },
  {
    id: "classic-vs-volume",
    question: "What is the difference between classic and volume lashes?",
    answer:
      "Classic lashes use a 1:1 ratio — one extension per natural lash — for a naturally enhanced look. Volume lashes use hand-made fans of multiple ultra-fine extensions applied to each natural lash for a fuller, fluffier result. Hybrid lashes combine both techniques for dimension and texture. During your appointment, Haley will help you choose the best style for your eye shape and desired look.",
    category: "services",
  },
  {
    id: "who-is-good-candidate",
    question: "Who is a good candidate for eyelash extensions?",
    answer:
      "Most people are great candidates for lash extensions. You should have reasonably healthy natural lashes for extensions to adhere to. Lash extensions may not be suitable if you have certain eye conditions, very sparse natural lashes, or allergies to adhesive ingredients. If you're unsure, feel free to text or call us at (520) 904-8470 and we're happy to answer your questions before booking.",
    category: "general",
  },
  {
    id: "will-extensions-damage-lashes",
    question: "Will lash extensions damage my natural lashes?",
    answer:
      "When applied correctly by a trained professional, lash extensions should not damage your natural lashes. Haley is a certified Master Lash Artist who uses proper isolation techniques, appropriate extension weight, and medical-grade adhesive. Damage typically occurs from improper application, picking or pulling at extensions, or using extensions that are too heavy. At Sedona Beauty Bar, lash health is always the priority.",
    category: "general",
  },

  // Services
  {
    id: "what-styles-offered",
    question: "What lash styles does Sedona Beauty Bar offer?",
    answer:
      "We offer classic, hybrid, hand-made volume, and mega volume eyelash extension sets. Each set is fully customized to your eye shape, natural lash condition, and desired look — from soft and natural to bold and glamorous. Haley specializes in hand-made volume fans for a lightweight, fluffy finish.",
    category: "services",
  },
  {
    id: "how-often-fills",
    question: "How often do I need lash fills?",
    answer:
      "We recommend fill appointments every 2 to 3 weeks to maintain a full, polished look. Your natural lashes shed on a cycle, and fills replace the extensions that have grown out. Waiting longer than 3 to 4 weeks may require a full set rather than a fill, depending on retention.",
    category: "services",
  },
  {
    id: "what-is-mega-volume",
    question: "What is mega volume?",
    answer:
      "Mega volume uses the finest diameter extensions (0.03–0.05mm) to create ultra-full fans with more lashes per fan than standard volume. The result is a dramatic, dense look that's still surprisingly lightweight. It's perfect for clients who love a bold, glamorous lash.",
    category: "services",
  },

  // Preparation
  {
    id: "how-to-prepare",
    question: "How should I prepare for my lash appointment?",
    answer:
      "Arrive with clean, makeup-free eyes — no mascara, eyeliner, or eye cream. Avoid curling your natural lashes beforehand. If you wear contacts, you may want to bring glasses to wear after. Avoid caffeine right before your appointment so you can relax. Your appointment is a perfect time to unwind — many clients fall asleep!",
    category: "preparation",
  },
  {
    id: "first-appointment-expectations",
    question: "What should I expect at my first appointment?",
    answer:
      "Your first appointment at Sedona Beauty Bar begins with a brief consultation where Haley will assess your natural lashes, discuss your desired look, and recommend the best style and length. You'll relax in a comfortable recliner while each extension is carefully applied. A full set takes approximately 2 to 3 hours. Most clients find the process so relaxing they fall asleep.",
    category: "preparation",
  },

  // Aftercare
  {
    id: "aftercare-basics",
    question: "How do I care for my lash extensions?",
    answer:
      "Keep your lashes dry for the first 24 to 48 hours after application. After that, gently cleanse them daily with a lash-safe foaming cleanser and a soft brush. Avoid oil-based products near your eyes, don't rub or pull your lashes, sleep on your back or side when possible, and avoid excessive steam or heat. Proper aftercare extends retention and keeps your lashes looking beautiful longer.",
    category: "aftercare",
  },
  {
    id: "can-i-wear-mascara",
    question: "Can I wear mascara with lash extensions?",
    answer:
      "Most clients find that mascara is unnecessary with lash extensions. If you want extra drama for a special occasion, you can apply a water-based, extension-safe mascara to the tips only — never the base. Avoid waterproof mascara, as the removal process can damage extensions and pull out your natural lashes.",
    category: "aftercare",
  },
  {
    id: "how-to-clean-extensions",
    question: "How do I clean my lash extensions?",
    answer:
      "Use a lash-safe foaming cleanser and a soft cleansing brush. Apply a small amount of cleanser, gently work it through your lashes with downward strokes, rinse with water, and pat dry. Clean your lashes at least every other day — daily is ideal. Clean lashes have better retention and prevent buildup that can lead to irritation.",
    category: "aftercare",
  },
  {
    id: "can-i-get-lashes-wet",
    question: "Can I get my lash extensions wet?",
    answer:
      "After the initial 24–48 hour curing period, yes! You can shower, swim, and exercise with lash extensions. In fact, keeping them clean with regular gentle washing extends their life. Just avoid direct high-pressure water on your lashes and pat dry gently afterward.",
    category: "aftercare",
  },

  // Booking
  {
    id: "how-to-book",
    question: "How do I book an appointment at Sedona Beauty Bar?",
    answer:
      "You can book online through our website by clicking any 'Book Now' button, which will take you to our online scheduling system. You can also text us directly at (520) 904-8470 to book. We recommend booking fills 2 to 3 weeks in advance as appointments fill quickly.",
    category: "booking",
  },
  {
    id: "cancellation-policy",
    question: "What is your cancellation policy?",
    answer:
      "We ask for at least 24 hours notice for cancellations or rescheduling. Late cancellations or no-shows may be subject to a fee. We understand that things come up — just communicate with us and we'll work with you. You can text us at (520) 904-8470 to reschedule.",
    category: "booking",
  },
  {
    id: "accepted-payment",
    question: "What forms of payment do you accept?",
    answer:
      "We accept all major credit and debit cards, Apple Pay, and cash. Payment is processed securely through Square at the time of your appointment.",
    category: "booking",
  },

  // Location
  {
    id: "where-located",
    question: "Where is Sedona Beauty Bar located?",
    answer:
      "Sedona Beauty Bar is located at 1533 Cades Bay Ave, Jupiter, FL 33458, in the heart of the Abacoa community. We serve clients from Jupiter, Palm Beach Gardens, Tequesta, Juno Beach, West Palm Beach, and surrounding Palm Beach County and Martin County areas.",
    category: "location",
  },
  {
    id: "parking",
    question: "Is there parking available?",
    answer:
      "Yes, free parking is available right outside the studio. The location in Abacoa is easy to access with convenient parking for all clients.",
    category: "location",
  },
  {
    id: "business-hours",
    question: "What are your hours?",
    answer:
      "Sedona Beauty Bar is open Tuesday through Friday from 10:00 AM to 7:00 PM, and Saturday from 10:00 AM to 4:00 PM. We are closed on Sunday and Monday. We recommend booking in advance as availability fills up quickly.",
    category: "location",
  },
];

export function getFAQsByCategory(category: FAQCategory): FAQ[] {
  return faqs.filter((f) => f.category === category);
}
