# Savour House

A contemporary African restaurant website — a portfolio concept project built with Next.js, TypeScript, Tailwind CSS, and Supabase.

> **Note:** All restaurant details, prices, testimonials, contact information and business information are fictional and clearly labelled as demonstration content. This is not a real operating restaurant.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS 4**
- **Supabase** (PostgreSQL + Row Level Security)
- **Vercel** (deployment)

## Project structure

```
src/
  app/                     # Next.js App Router pages + API routes
    api/
      contact/route.ts     # POST endpoint — saves to contact_messages
      reservations/route.ts# POST endpoint — saves to reservations
    contact/page.tsx       # Contact page
    gallery/page.tsx       # Gallery page (masonry + lightbox)
    layout.tsx             # Root layout (Navbar, Footer, metadata)
    manifest.ts            # PWA manifest
    menu/page.tsx          # Menu page (category nav + filters)
    page.tsx               # Homepage
    reservations/page.tsx  # Reservations page (form + validation)
    robots.ts              # robots.txt generator
    sitemap.ts             # sitemap.xml generator
    story/page.tsx         # Our Story page
  components/
    forms/                 # Reservation + Contact form client components
    gallery/               # GalleryGrid + lightbox
    home/                  # Homepage sections (Hero, BrandStory, etc.)
    layout/                # Navbar + Footer
    menu/                  # MenuExplorer
    ui/                    # Reusable SectionHeading, DishCard, ScrollReveal
  lib/
    images.ts              # Auto-generated image manifest
    menu-data.ts           # Static menu data (25 items, 6 categories)
    site.ts                # Site constants (nav, contact info, hours)
    supabase-server.ts     # Server-side Supabase client
supabase/
  schema.sql               # Database schema + RLS policies
```

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the site runs in **mock mode** (form submissions logged to console, not persisted) until you add Supabase credentials.

## Connecting Supabase

1. Create a free project at https://supabase.com
2. Run `supabase/schema.sql` in the Supabase SQL Editor (creates 3 tables + RLS policies)
3. Copy `.env.local.example` to `.env.local`
4. Fill in your Supabase URL and secret (service_role) key
5. Restart `npm run dev` — submissions now persist to your database

The API routes auto-detect whether Supabase is configured. Without env vars, they fall back to mock mode so the site keeps working.

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to https://vercel.com and click "Add New → Project"
3. Import your GitHub repo
4. Add the same env vars (`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) in Vercel's Environment Variables settings
5. Deploy — you get a live URL like `your-project.vercel.app`

## Security

- `SUPABASE_SERVICE_ROLE_KEY` is server-only and never exposed to the browser
- Row Level Security blocks public reads on `reservations` and `contact_messages`
- Public users can only INSERT (submit forms), never SELECT/UPDATE/DELETE
- All form input is validated client-side and server-side (defence in depth)

## License

Portfolio concept project. All content is fictional and for demonstration purposes only.
