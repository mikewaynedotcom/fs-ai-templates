# Night Shift Notes · podcast website template

A five-page website for a podcast for nurses and night workers, built as an AI Studio project
(TanStack Start, React 19, Vite). Dark midnight palette, coral accents, Space Grotesk and Newsreader.
Every page is laid out as horizontal bands like a shift schedule, with times down the left edge.
The header carries a softly glowing "On air" lamp (static when reduced motion is on).

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page, so the site reads as finished
before every detail is in: host name, host role, email, phone, instagram, instagramUrl, apple, spotify, youtube.

- Episodes: `EPISODES` starts empty. Until the first real episode is added, the home and episode pages show what the
  show covers. Add one and the player, list, filter and search come back on their own.
- Listener notes, press and sponsor logos: add only real ones, with permission.
- Forms: until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does not reach you.
  Turn Cloud on before you share the site.

## Pages
- `/` Home: hero, latest episode with a static player design, the show, email signup
- `/about` About the host
- `/episodes` Episode list with search and topic filter (`src/site/episodes.ts`)
- `/sponsors` Placements and a media kit request form
- `/contact` Contact form with a reason: be a guest, sponsor the show, speaking or general
- `/dashboard` Staff inbox for every form submission (locked by `STAFF_PASSCODE`)

## Rebrand
1. `src/brand.ts`: show name, host name, contact details, listen links (blank values stay off the page).
2. `src/site/theme.css`: colors and fonts. Fonts are self-hosted in `public/fonts/` (OFL, licenses included).
3. `src/site/episodes.ts`: add your real episodes.
4. Photos: `src/lib/photo-sources.ts`, then `node scripts/fetch-images.mjs` to save them into `public/images/`.
   Do not add listener counts, rankings or quotes you don't have.

## How forms work
Each form calls `submitLead({ kind, name, email, message, details })` from `src/lib/leads.ts`.
Kinds used: `subscribe` (Home), `sponsor` (Sponsors and Contact), `guest`, `speaking`, `general` (Contact).
With AI Studio Cloud on, rows go to the Supabase `leads` table; without it, demo mode keeps them in
this browser's localStorage. They show up in `/dashboard`.

## Static preview
`npx vite build --config preview/vite.config.ts` writes `preview-dist/` (hash URLs: `#/about`, `#/dashboard`).
