# Redon Films website

The new www.redonfilms.com, built with Next.js 16 (App Router), GSAP and Lenis.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things are

| What | Where |
|---|---|
| All text, projects, team, credits, clients | `src/content/site.ts` |
| Homepage | `src/app/page.tsx` |
| Case-study pages (`/work/<slug>`) | `src/app/work/[slug]/page.tsx` |
| Services, their pages and FAQs | `src/content/services.ts` |
| Insights articles | `src/content/insights.ts` |
| Search titles and descriptions of projects, film dates, common questions (About page) | `src/content/seo.ts` |
| Page metadata and structured data (JSON-LD) | `src/lib/seo.ts` |
| `sitemap.xml`, `robots.txt`, `llms.txt` | `src/lib/crawl.ts` |
| Nav and full-screen menu | `src/components/Header.tsx` |
| Custom cursor | `src/components/Cursor.tsx` |
| TV switch-on intro | `src/components/TvIntro.tsx` + `.tv` in `globals.css` |
| Smooth scroll and scroll reveals | `src/components/SmoothScroll.tsx` |
| Colours, fonts, animations | `src/app/globals.css` |
| Images and video | `public/images`, `public/video` |

To add a project, add an entry to `projects` in `src/content/site.ts` and drop its still in `public/images/work/`. Then give it a search title, a description and its services in `projectSeo` (`src/content/seo.ts`). If it has a film, add the YouTube upload date and length to `films` there. The page, its structured data and the sitemap follow by themselves.

Only add leaders, clients, awards or reviews to these files when they are confirmed: they are published to search engines as facts.

## Two builds

`npm run build` is the normal Next.js build (Vercel). `npm run build:static` writes the plain-file site for GoDaddy to `out/`, with all pictures as WebP in four sizes. Files named `route.server.ts` and `route.static.ts` belong to one build each.

## Still to do

- Replace `public/video/hero-loop.mp4` (a temporary light-leak loop) with a 15–20 second cut of the showreel, and point "Play the reel" at the reel.
- Roles for Areeba Shabbir, Mahrukh Munir and Mehmood Rehman, and a photo of Saad Bin Saeed.
- The CEO message is a draft; replace it with the CEO's own words.
- Original vector logo (SVG) and transparent client logos.
- Connect a CMS (e.g. Sanity) so the team can edit content without code.
- Deploy on Vercel and point redonfilms.com at it.
