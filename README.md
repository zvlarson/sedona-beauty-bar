# Sedona Beauty Bar — Website

Premium, conversion-focused website for **Sedona Beauty Bar**, a boutique eyelash extension studio in Jupiter, FL owned by Master Lash Artist **Haley Larson**.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** — tasteful animations
- **Lucide React** — icons
- Vercel-ready deployment

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
sedona-beauty-bar/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home
│   ├── services/          # Services & Pricing
│   ├── about/             # About Haley
│   ├── gallery/           # Lash Gallery
│   ├── faqs/              # FAQs & Aftercare
│   ├── contact/           # Contact
│   ├── book/              # Book Now
│   ├── robots.ts          # robots.txt generation
│   ├── sitemap.ts         # sitemap.xml generation
│   └── layout.tsx         # Root layout with schema markup
├── components/             # React components
│   ├── layout/            # Header, Footer, MobileCTA
│   ├── home/              # Home page sections
│   ├── BookingButton.tsx  # Reusable booking CTA
│   └── SocialIcons.tsx    # Social media icons
├── data/                   # ⭐ Content data files (edit these!)
│   ├── services.ts        # Services & pricing
│   ├── reviews.ts         # Client reviews
│   ├── faqs.ts            # FAQ content
│   └── gallery.ts         # Gallery items
├── lib/
│   ├── config.ts          # ⭐ Business info, booking URL, contacts
│   └── utils.ts           # Utility functions
└── public/
    └── media/             # Media assets (see below)
        ├── hero/          # Hero images/video
        ├── gallery/       # Gallery photos
        ├── about/         # About page photo
        └── logo/          # Logo files
```

## How to Update Content

### Change Business Info / Booking Link
Edit `lib/config.ts`:
- `bookingConfig.url` — Change Square booking URL
- `businessInfo` — Phone, address, hours
- `socialLinks` — Instagram, Facebook URLs

### Update Services & Pricing
Edit `data/services.ts` — Add, remove, or update services. All pages auto-update.

### Update Reviews
Edit `data/reviews.ts` — Add new reviews, set `featured: true` to display on home page.

### Update FAQs
Edit `data/faqs.ts` — Add questions by category. FAQ schema auto-generates.

### Update Gallery
1. Drop images into `public/media/gallery/`
2. Edit `data/gallery.ts` to add entries with matching filenames
3. Update `src` paths and `alt` text

## How to Replace Media

### Hero Image
Drop a high-quality image into `public/media/hero/hero-main.jpg` and update `components/home/Hero.tsx` to use `next/image`.

### Hero Video (Optional)
Drop a short MP4 into `public/media/hero/hero-video.mp4` and replace the gradient div in `Hero.tsx` with a `<video>` tag.

### Gallery Images
1. Optimize images (WebP or JPG, 1200px+ wide)
2. Drop into `public/media/gallery/`
3. Name files to match `data/gallery.ts` entries
4. For videos: use MP4, 720p+, under 10MB

### About Photo
Drop Haley's portrait into `public/media/about/haley-portrait.jpg` and update `app/about/page.tsx` to use `next/image`.

### OG Image
Create a 1200×630px image at `public/media/hero/og-image.jpg` for social sharing.

## Square Booking Integration

### Phase 1 (Current): Direct Link
All "Book Now" buttons link to: `https://sedonabeautybar.square.site/s/appointments`
Change in `lib/config.ts` → `bookingConfig.url`

### Phase 2: Square Embed Widget
Replace the booking cards on `/book` with Square's embed widget:
```html
<div id="square-booking-widget"></div>
<script src="https://square.site/appointments/buyer/widget/YOUR_ID.js"></script>
```
Look for `TODO Phase 2` comments in the code.

### Phase 3: Square API
Build a custom booking flow using Square Bookings API:
- `POST /v2/bookings` — Create bookings
- `GET /v2/bookings/availability` — Check availability
- Set `SQUARE_ACCESS_TOKEN` environment variable
Look for `TODO Phase 3` comments in the code.

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

Or connect the GitHub repo to Vercel for automatic deployments.

### Environment Variables (Optional, for Phase 3)
```
SQUARE_ACCESS_TOKEN=your_square_api_token
NEXT_PUBLIC_SITE_URL=https://www.sedonabeautybar.com
```

## SEO Features

- ✅ Optimized metadata per page (title, description, OG, Twitter)
- ✅ Local Business schema (JSON-LD)
- ✅ FAQ schema
- ✅ Service schema
- ✅ Person schema (About page)
- ✅ Dynamic robots.txt
- ✅ Dynamic sitemap.xml
- ✅ Canonical URLs
- ✅ Semantic HTML structure
- ✅ Image alt text
- ✅ Internal linking
- ✅ Mobile-first responsive design
- ✅ Local SEO keywords (Jupiter, Palm Beach Gardens, Tequesta, etc.)

## TODO — Manual Steps Needed

- [ ] Add actual hero image/video to `/public/media/hero/`
- [ ] Add gallery photos to `/public/media/gallery/`
- [ ] Add Haley's portrait to `/public/media/about/`
- [ ] Add logo files to `/public/media/logo/`
- [ ] Create OG image (1200×630) at `/public/media/hero/og-image.jpg`
- [ ] Replace Google Maps placeholder with actual embed iframe
- [ ] Confirm email address in `lib/config.ts`
- [ ] Update final domain URL in `lib/config.ts` → `siteConfig.url`
- [ ] Verify service pricing is current
- [ ] Set up Google Search Console and submit sitemap
- [ ] Set up Google Business Profile link
