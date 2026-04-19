// =============================================================================
// REVIEWS DATA — Real reviews sourced from public listings (Google, Birdeye).
// Add or update reviews here. All review components read from this file.
// =============================================================================

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
  source: "google" | "yelp" | "birdeye" | "facebook";
  date?: string;
  service?: string;
  featured: boolean;
}

export const reviews: Review[] = [
  {
    id: "review-1",
    author: "Allyson L.",
    text: "Haley is the best!!! I actually look forward to going to get my lashes done. I always get compliments & the retention is insane. It's a very natural look & her prices are extremely reasonable considering she does an excellent job. She uses high quality glue and lashes & I think that makes all the difference.",
    rating: 5,
    source: "google",
    service: "Eyelash Extensions",
    featured: true,
  },
  {
    id: "review-2",
    author: "Mary D.",
    text: "Excellent in all ways. Haley has the perfect, lightest touch — I literally fall asleep in the luxurious recliner. The studio is immaculate. My lashes look perfect every time, and hold up very well. Highest recommendation.",
    rating: 5,
    source: "google",
    service: "Eyelash Extensions",
    featured: true,
  },
  {
    id: "review-3",
    author: "Amanda S.",
    text: "I was so nervous going into my first lash appointment, but I had nothing to worry about because Haley made the process so easy. The set up was clean and orderly. She made my lashes look natural and beautiful — I got so many compliments. 5 stars all around.",
    rating: 5,
    source: "google",
    service: "Eyelash Extensions",
    featured: true,
  },
  {
    id: "review-4",
    author: "Colleen S.",
    text: "Haley is AMAZING. I don't know what is better, the lashes or the laughs!! My lashes are always poppin and last forever. You should definitely go see her. Plus, she's in the heart of downtown Abacoa in Jupiter, so it's easy in & out. CUTE little spot.",
    rating: 5,
    source: "google",
    featured: true,
  },
  {
    id: "review-5",
    author: "Anastasia",
    text: "Hands down the BEST place for lash extensions!! I've been all over and nothing compares to the professional yet comfortable environment and staff at Sedona!!!!!",
    rating: 5,
    source: "google",
    service: "Eyelash Extensions",
    featured: true,
  },
  {
    id: "review-6",
    author: "Yin Z.",
    text: "This place is super clean and cute!! Haley is very patient and gentle, the product she uses does not burn or itch my eyes! She's creative and very detail oriented. Highly recommended!",
    rating: 5,
    source: "google",
    featured: true,
  },
  {
    id: "review-7",
    author: "Yirenia R.",
    text: "I have been going to Haley for over a year and each time she outdoes herself. I love my lashes and going to see her. So welcoming — you come out looking like a star!",
    rating: 5,
    source: "birdeye",
    service: "Eyelash Extensions",
    featured: false,
  },
  {
    id: "review-8",
    author: "Verified Client",
    text: "Haley is nothing but excellent at what she does! I had been faithfully going to her for over a year and no turning back. She is skillful, reasonably priced, and her studio is cozy, inviting, immaculate. An excellent experience every time!",
    rating: 5,
    source: "birdeye",
    featured: false,
  },
];

export const reviewSummary = {
  averageRating: 5.0,
  totalReviews: 12,
  platform: "Google & Birdeye",
};

export function getFeaturedReviews(): Review[] {
  return reviews.filter((r) => r.featured);
}
