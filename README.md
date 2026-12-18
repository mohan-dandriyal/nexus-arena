# Nexus Arena Esports & Gaming

A 31-page website for a gaming venue and esports arena concept. The site includes eight homepage sections, a venue tour, gaming gear guide, membership options, session planning, a game catalog, a playable arcade, and esports and editorial pages, as well as a help center and sample player testimonials.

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

The site uses Next.js App Router, Tailwind CSS, Framer Motion, Lucide React and React Icons. Routes live under `app/`. Page sections are grouped under `components/sections/`, with shared components in `components/common/` and `components/ui/`.

Venue imagery, game artwork and player portraits are stored as 3840-pixel-wide WebP masters under `public/art/`. Next.js serves responsive WebP derivatives at quality 92, with source sizes adjusted for cropped image slots. Barlow Condensed and Manrope are self-hosted under `public/fonts/` with their font licenses.

The venue, gaming setups, game catalog and esports listings and player testimonials are demonstration content. The session planner saves drafts in the current browser. Profiles, game saves, event saves and arcade scores are also stored locally.

# nexus-arena
