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
| Nav and full-screen menu | `src/components/Header.tsx` |
| Custom cursor | `src/components/Cursor.tsx` |
| TV switch-on intro | `src/components/TvIntro.tsx` + `.tv` in `globals.css` |
| Smooth scroll and scroll reveals | `src/components/SmoothScroll.tsx` |
| Colours, fonts, animations | `src/app/globals.css` |
| Images and video | `public/images`, `public/video` |

To add a project, add an entry to `projects` in `src/content/site.ts` and drop its still in `public/images/work/`.

## Still to do

- Replace `public/video/hero-loop.mp4` (a temporary light-leak loop) with a 15–20 second cut of the showreel, and point "Play the reel" at the reel.
- Roles for Areeba Shabbir, Mahrukh Munir and Mehmood Rehman, and a photo of Saad Bin Saeed.
- The CEO message is a draft; replace it with the CEO's own words.
- Original vector logo (SVG) and transparent client logos.
- Connect a CMS (e.g. Sanity) so the team can edit content without code.
- Deploy on Vercel and point redonfilms.com at it.
