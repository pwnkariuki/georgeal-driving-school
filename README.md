# Georgeal Driving School Website

The official website for Georgeal Driving School, an NTSA-accredited driving and computer school based in Nairobi, Kenya. Built with React, TypeScript, Vite, Tailwind CSS 4, and shadcn/ui-style components.

## Features

- Pages: Home, About, Driving Courses, Computer Courses, Branches, Contact, Terms, Road Safety Pledge
- Interactive in-app sitemap visualizer (site-owner tool, not a public page)
- WhatsApp enquiry links, per-branch phone contacts and map queries
- Client-side routing with real URLs (`/driving-courses`, `/branches`, ...) and per-page SEO (titles, meta descriptions, canonical URLs, Open Graph tags)
- Structured data (schema.org `DrivingSchool` JSON-LD) for rich search results
- `robots.txt` and `sitemap.xml` for search engine crawling
- Responsive UI with mobile drawer navigation and reduced-motion-aware animations

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview production build**

   ```bash
   npm run preview
   ```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Type-check and build for production |
| `npm run typecheck` | TypeScript only (`tsc --noEmit`) |
| `npm run lint` | ESLint across the project |
| `npm run preview` | Serve the production build locally |

## Project Structure

```
src/
├── components/          # Page and UI components
│   ├── ui/              # shadcn/ui primitives (vendored)
│   └── animata/         # Vendored animation components
├── data/
│   ├── sitemapData.ts   # Primary content: nav, courses, branches, FAQs, contact
│   ├── schoolData.ts    # Legacy draft data (superseded by sitemapData)
│   ├── schoolImages.ts  # Hero/course imagery URLs
│   └── coursesData.ts   # Driving FAQ data
├── lib/
│   ├── seo.ts           # Canonical URLs, page paths, per-page meta
│   └── utils.ts         # Utility functions
├── App.tsx              # Page routing shell
├── index.css            # Global styles with Tailwind
└── main.tsx             # Entry point
public/
├── robots.txt           # Crawler rules
├── sitemap.xml          # Page sitemap
└── 404.html             # GitHub Pages SPA fallback
```

## SEO Notes

- The canonical domain is defined once in `src/lib/seo.ts` (`SITE_URL`) and mirrored in `index.html`, `public/robots.txt`, and `public/sitemap.xml`.
- Every page syncs `<title>`, meta description, canonical, and Open Graph tags on navigation.
- If you deploy to a host without SPA fallback (e.g. GitHub Pages without the 404.html trick), deep links will 404 — hosts like Vercel/Netlify handle this automatically.
