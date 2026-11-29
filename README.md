# Rebecca Sarah Pearce: Portfolio

Personal portfolio of **Rebecca Sarah Pearce**, frontend developer based near Barcelona.
SheCodes Front-End graduate, NASA Space Apps Challenge 2026 participant, volunteer frontend developer for UKSEDS and Barcelona Connect Lead for SWAN.

Built with **React 19**, **Vite** and **Tailwind CSS v4**, with no UI or animation libraries. Every interaction is hand-written CSS and React.

## Highlights

- Animated hero: drifting aurora background, cursor spotlight, word-by-word headline and floating "design cards" with mouse parallax
- Featured projects with screenshot galleries, 3D tilt frames and an accessible lightbox (native `<dialog>`, keyboard navigation)
- Scroll-driven details: progress bar, timeline that fills as you scroll, staggered reveals
- Accessible by default: semantic landmarks, skip link, visible focus states, screen-reader text for animated content, and full `prefers-reduced-motion` support
- Fast: images served as WebP (about 85% smaller than the originals), lazy-loaded below the fold
- Contact form that works with Netlify Forms, with an email-app fallback anywhere else

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Editing content

All text, links, projects, timeline entries, certificates and skills live in **`src/data.js`**.

| What | Where |
| --- | --- |
| Images | `public/images/` (WebP) |
| CV | `public/cv.pdf` (used by the Download CV button) |
| Link-preview image | `public/og-image.jpg` |
| Colours and fonts | top of `src/index.css` |

## Deploying

Deploy to **Netlify** (build command `npm run build`, publish directory `dist`) so the contact form delivers messages. Then:

1. In Netlify, go to **Site configuration > Forms > Form notifications** and add an email notification.
2. In `index.html`, replace `https://YOUR-DOMAIN` with the site's address so link previews show the image.
