# Nexus Arena Esports & Gaming

A multi-page website for a gaming venue and esports arena concept: a 13-section homepage, venue tour, gaming gear guide, membership and pricing, a session planner, a game catalog, a playable arcade, esports and journal pages, a help center and player testimonials.

## Run locally

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

```sh
npm run lint
npm run build
```

## Project structure

- `app/` — routes (App Router), `globals.css` (base styles) and `motion.css` (header, footer, animations and section styles).
- `components/common/` — `Header`, `Footer` and `Brand` (the logo, used in the header, footer and loading screen).
- `components/sections/` — page sections, grouped by page; `shared/` holds sections used on several pages.
- `components/ui/` — small helpers: icons, scroll reveal, count-up numbers.
- `data/template.json` — **all site content**: text, links, navigation, games, events, prices, contact details and page metadata.
- `types/template.type.ts` — reads `template.json`, exports each section's data and the TypeScript types derived from it.

To change any text, edit `data/template.json`. Icons are referenced by name (for example `"Trophy"`) and mapped in `components/ui/Icon.tsx`; images are referenced by file name under `public/art/`.

## Assets

The logo is `public/art/logo.png`. Venue imagery, game artwork and player portraits are WebP files under `public/art/`. Barlow Condensed and Manrope are self-hosted under `public/fonts/` with their font licenses.

The venue, games, events, prices and testimonials are demonstration content. Forms and the session planner save to the current browser only; nothing is sent or booked.

The site uses Next.js, Tailwind CSS, Framer Motion, Lucide React and React Icons.
