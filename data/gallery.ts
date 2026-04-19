// =============================================================================
// GALLERY DATA — Add or update gallery images and videos here.
// Drop approved media files into /public/media/gallery/ and reference them below.
// =============================================================================

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  type: "image" | "video";
  category: GalleryCategory;
  featured: boolean;
  aspectRatio?: "portrait" | "square" | "landscape";
}

export type GalleryCategory =
  | "classic"
  | "volume"
  | "hybrid"
  | "mega-volume"
  | "studio"
  | "detail";

export const galleryCategories: { id: GalleryCategory | "all"; name: string }[] = [
  { id: "all", name: "All" },
  { id: "classic", name: "Classic" },
  { id: "hybrid", name: "Hybrid" },
  { id: "volume", name: "Volume" },
  { id: "mega-volume", name: "Mega Volume" },
  { id: "studio", name: "Studio" },
];

// TODO: Replace placeholder paths with actual approved images/videos.
// Drop media files into /public/media/gallery/ and update the src paths below.
// Recommended: use optimized JPG/WebP images at 1200px wide minimum.
// For videos: use MP4 format, 720p or 1080p, under 10MB per clip.

export const galleryItems: GalleryItem[] = [
  {
    id: "gallery-1",
    src: "/media/gallery/classic-set-01.jpg",
    alt: "Classic eyelash extensions full set - natural enhancement by Sedona Beauty Bar Jupiter FL",
    type: "image",
    category: "classic",
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "gallery-2",
    src: "/media/gallery/volume-set-01.jpg",
    alt: "Hand-made volume lash extensions - fluffy full set by Master Lash Artist Haley Larson",
    type: "image",
    category: "volume",
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "gallery-3",
    src: "/media/gallery/hybrid-set-01.jpg",
    alt: "Hybrid eyelash extensions blending classic and volume techniques at Sedona Beauty Bar",
    type: "image",
    category: "hybrid",
    featured: true,
    aspectRatio: "square",
  },
  {
    id: "gallery-4",
    src: "/media/gallery/volume-set-02.jpg",
    alt: "Volume lash extensions close-up showing lightweight hand-made fans",
    type: "image",
    category: "volume",
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "gallery-5",
    src: "/media/gallery/classic-set-02.jpg",
    alt: "Natural classic lash extensions for everyday elegance - Jupiter FL lash studio",
    type: "image",
    category: "classic",
    featured: true,
    aspectRatio: "square",
  },
  {
    id: "gallery-6",
    src: "/media/gallery/mega-volume-01.jpg",
    alt: "Mega volume eyelash extensions - dramatic full glamour set at Sedona Beauty Bar",
    type: "image",
    category: "mega-volume",
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "gallery-7",
    src: "/media/gallery/studio-01.jpg",
    alt: "Sedona Beauty Bar studio interior - clean cozy lash studio in Abacoa Jupiter Florida",
    type: "image",
    category: "studio",
    featured: false,
    aspectRatio: "landscape",
  },
  {
    id: "gallery-8",
    src: "/media/gallery/hybrid-set-02.jpg",
    alt: "Hybrid lash set with natural volume - eyelash extensions Palm Beach Gardens area",
    type: "image",
    category: "hybrid",
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "gallery-9",
    src: "/media/gallery/detail-01.jpg",
    alt: "Lash extension detail shot showing precision application technique",
    type: "image",
    category: "detail",
    featured: false,
    aspectRatio: "square",
  },
  {
    id: "gallery-10",
    src: "/media/gallery/volume-set-03.jpg",
    alt: "Wispy volume lashes - soft fluffy eyelash extensions by Haley Larson",
    type: "image",
    category: "volume",
    featured: true,
    aspectRatio: "portrait",
  },
  {
    id: "gallery-11",
    src: "/media/gallery/studio-02.jpg",
    alt: "Sedona Beauty Bar comfortable lash recliner and pristine workspace",
    type: "image",
    category: "studio",
    featured: false,
    aspectRatio: "landscape",
  },
  {
    id: "gallery-12",
    src: "/media/gallery/classic-set-03.jpg",
    alt: "Classic eyelash extensions before and after - subtle natural enhancement",
    type: "image",
    category: "classic",
    featured: false,
    aspectRatio: "square",
  },
];

export function getFeaturedGalleryItems(): GalleryItem[] {
  return galleryItems.filter((item) => item.featured);
}

export function getGalleryByCategory(
  category: GalleryCategory | "all"
): GalleryItem[] {
  if (category === "all") return galleryItems;
  return galleryItems.filter((item) => item.category === category);
}
