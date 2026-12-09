# Nandi Nursery & Gardens (`www.nandinurserygardens.com`)

Production Next.js App Router website for **Nandi Nursery & Gardens** (`Nandhi Nursery & Gardens`), located on **Veeravaram - Dulla Rd, near NandinaBabu Temple, Kadiam, Rajamahendravaram, Andhra Pradesh 533126**.

## Direct Contact
- **Phone / WhatsApp:** `+91 95054 54679` / `+91 99125 75511`
- **Email:** `Nandinurserygardens@gmail.com` / `tharun2493415@gmail.com`
- **Google Maps:** https://share.google/r1NXd4jybayPZUoiV

## Scripts
```bash
npm install
npm run dev      # Local development server
npm run lint     # ESLint validation
npm run build    # Production build (87+ routes)
npm run start    # Serve production build
```

## Key SEO Architecture
- `src/config/site.ts` — Canonical domain, Kadiam geo-coordinates, contacts & founder metadata
- `src/lib/seo.ts` — `WholesaleStore`/`GardenStore`/`LocalBusiness`, `Product` (with shipping & returns), `Service`, `CollectionPage`, `Article`, `HowTo`, `FAQPage`, and `ImageGallery` JSON-LD schemas
- `src/app/sitemap.ts` — Dynamic XML sitemap with `<image:image>` entries across all routes
- `src/app/robots.ts` — Search engine & AI search crawler rules (`sitemap.xml`)
- `public/llms.txt` & `public/llms-full.txt` — Structured directory for AI assistants
