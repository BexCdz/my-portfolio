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
| Link-preview image | `public/og-image.jpg` |
| Colours and fonts | top of `src/index.css` |

## Deploying

Deploy to **Netlify** or **Vercel** (build command `npm run build`, publish directory `dist`). Then, in `index.html`, replace `https://YOUR-DOMAIN` with the site's address so link previews show the image.

## Contact form (Netlify Forms)

> Currently removed from the site. The code is in git history (commit 22efa13) if you want it back.

The contact form posts to **Netlify Forms** when the site is hosted on Netlify. To get messages by email:
Netlify > Site configuration > Forms > Form notifications > **Add notification > Email** (use your address).
Anywhere else (e.g. `npm run dev`), the form falls back to opening the visitor's email app.

## Google Analytics

Set `gaMeasurementId` in `src/data.js` (e.g. `'G-ABC123XYZ'`). Analytics then loads **only after the visitor accepts** the cookie banner (GDPR). Events sent:

| Event | When |
| --- | --- |
| `generate_lead` | Contact form sent successfully |
| `contact_whatsapp` | WhatsApp button clicked (`location`: floating_button / services / contact) |
| `contact_email` | Email link clicked |

In GA4, mark `generate_lead` as a **key event** to see it as a conversion.

## "Message received" page

After a successful contact-form message, visitors go to **`/thank-you.html`** (English or Spanish). Use `https://YOUR-DOMAIN/thank-you.html` as the conversion / "contact received" page in Google Ads or Analytics. The page is hidden from search results.
