# Nexus Arena

A Next.js gaming venue concept with PC, console and sim racing zones, a game library, original esports scenarios, a session planner, and venue service pages. The Blog includes practical guides and editorial articles under `/blog`.

## Run locally

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` for validation. Route entries live in `app/`, page sections in `components/sections/`, and template content in `data/template.json`.

## Page structure

| Area | Sections |
| --- | --- |
| Home | Venue introduction, play zones, events, group services, featured games, player stories and FAQ |
| Play zones and gear | First-visit steps, station types, equipment highlights and venue gallery |
| Games | Search and genre filters, detail pages, saved games and Reflex Run |
| Esports | Event calendar, tournament details, teams, standings and Match Desk |
| Venue services | Private event formats, equipment comparison, quantity and duration selector, downloadable rental brief |
| Visit | Local session and inquiry drafts, membership examples and help |

Saved games and Reflex Run now live on the Games page. The schedule and standings are part of the competition pages. Familiar URLs redirect to their new sections, including the previous `/news` routes.

Venue availability, prices, tournament results, and player testimonials are demonstration content. Booking and contact forms save local drafts. The rental brief is downloaded locally. WebP artwork is served with responsive image variants.

## Homepage tournament photos

These [Pexels](https://www.pexels.com/license/) photographs are illustrative. The people pictured are not members of the fictional teams.

- Ghost Protocol by [Alena Darmel](https://www.pexels.com/photo/woman-playing-an-online-game-7862509/)
- Night Shift by [Matheus Bertelli](https://www.pexels.com/photo/gamer-in-blue-wireless-logitech-g733-headset-18966480/)
- Blaze Hunters by [Matheus Bertelli](https://www.pexels.com/photo/man-wearing-headphones-playing-on-computer-18966473/)
- Volt Raiders by [Matheus Bertelli](https://www.pexels.com/photo/man-playing-pc-game-in-tournament-19012061/)
- Iron Wall by [Matheus Bertelli](https://www.pexels.com/photo/e-sports-teams-competing-in-a-tournament-19012046/)
- Strike Unit by [Matheus Bertelli](https://www.pexels.com/photo/man-playing-on-computer-18966477/)
- Royal Order by [Matheus Bertelli](https://www.pexels.com/photo/man-with-logitech-g-pro-x-gaming-headset-18966449/)
- Orbit Squad by [Matheus Bertelli](https://www.pexels.com/photo/player-looking-at-game-on-screen-and-using-pc-mouse-19012050/)
- Dead Zone by [RDNE Stock project](https://www.pexels.com/photo/close-up-view-of-a-man-wearing-black-headphones-7915279/)

## Venue photography

Gaming and venue images are illustrative stock photographs under the [Pexels license](https://www.pexels.com/license/). Fictional game covers use the existing Nexus Arena artwork.

- `club-floor.webp` [Photo source](https://www.pexels.com/photo/a-group-of-gamers-looking-serious-in-a-tournament-9072212/)
- `arena-hero.webp` [Photo source](https://www.pexels.com/photo/a-group-of-people-playing-online-games-9072205/)
- `cafe-venue.webp` [Photo source](https://www.pexels.com/photo/gaming-chairs-and-computers-9072216/)
- `club-pc.webp` [Photo source](https://www.pexels.com/photo/gaming-setup-for-competitive-esports-9072394/)
- `cafe-stations.webp` [Photo source](https://www.pexels.com/photo/turned-on-gaming-computers-7915216/)
- `cafe-gear.webp` [Photo source](https://www.pexels.com/photo/modern-gaming-setup-with-headset-and-mouse-28993064/)
- `club-console.webp` [Photo source](https://www.pexels.com/photo/friends-playing-video-game-together-9071471/)
- `cafe-lounge.webp` [Photo source](https://www.pexels.com/photo/friends-sitting-on-the-couch-holding-game-controllers-8762797/)
- `club-sim.webp` [Photo source](https://www.pexels.com/photo/immersive-racing-simulator-at-gaming-event-28993116/)
- `cafe-sim.webp` [Photo source](https://www.pexels.com/photo/man-engaged-in-virtual-racing-on-simulated-setup-28993110/)
- `club-event.webp` [Photo source](https://www.pexels.com/photo/men-in-gaming-tournament-19228385/)
- `cafe-events.webp` [Photo source](https://www.pexels.com/photo/professional-gamer-on-stage-at-esports-event-33717081/)
- `contact-floor.webp` [Photo source](https://www.pexels.com/photo/people-playing-computer-games-at-a-convention-19012060/)
- `rental-gear.webp` [Photo source](https://www.pexels.com/photo/gaming-setups-with-modern-equipment-18966440/)
- `game-library.webp` [Photo source](https://www.pexels.com/photo/man-playing-pc-game-in-tournament-19012061/)
- `blog-floor.webp` [Photo source](https://www.pexels.com/photo/gamer-playing-video-game-on-desktop-setup-28993052/)

## Cafe menu photography

Food images in `public/menu` are illustrative stock photographs under the [Pexels license](https://www.pexels.com/license/).

- `loaded-fries.webp` [Photo source](https://www.pexels.com/photo/20535803/)
- `nachos.webp` [Photo source](https://www.pexels.com/photo/12557598/)
- `chicken-wings.webp` [Photo source](https://www.pexels.com/photo/7230625/)
- `onion-rings.webp` [Photo source](https://www.pexels.com/photo/40646651/)
- `classic-burger.webp` [Photo source](https://www.pexels.com/photo/19247575/)
- `bacon-burger.webp` [Photo source](https://www.pexels.com/photo/18713424/)
- `chicken-burger.webp` [Photo source](https://www.pexels.com/photo/17121731/)
- `veggie-burger.webp` [Photo source](https://www.pexels.com/photo/37881956/)
- `margherita.webp` [Photo source](https://www.pexels.com/photo/35017345/)
- `pepperoni.webp` [Photo source](https://www.pexels.com/photo/37417637/)
- `four-cheese.webp` [Photo source](https://www.pexels.com/photo/17849431/)
- `garden-pizza.webp` [Photo source](https://www.pexels.com/photo/6493561/)
- `iced-latte.webp` [Photo source](https://www.pexels.com/photo/10540639/)
- `blue-lagoon.webp` [Photo source](https://www.pexels.com/photo/10986583/)
- `cookie-shake.webp` [Photo source](https://www.pexels.com/photo/16825489/)
- `orange-cold-brew.webp` [Photo source](https://www.pexels.com/photo/26951885/)
- `brownies.webp` [Photo source](https://www.pexels.com/photo/28159490/)
- `berry-cheesecake.webp` [Photo source](https://www.pexels.com/photo/10510745/)
- `raspberry-donut.webp` [Photo source](https://www.pexels.com/photo/7440389/)
- `chocolate-cupcake.webp` [Photo source](https://www.pexels.com/photo/1028714/)
- `combo-solo.webp` [Photo source](https://www.pexels.com/photo/18713427/)
- `combo-ranked.webp` [Photo source](https://www.pexels.com/photo/19247574/)
- `combo-squad.webp` [Photo source](https://www.pexels.com/photo/6493572/)
- `combo-late-night.webp` [Photo source](https://www.pexels.com/photo/26560593/)
- `public/art/menu-banner.webp` [Photo source](https://www.pexels.com/photo/6493572/)
