# Wildly Curious: podcast website template

A five-page website for a science and nature podcast hosted by a woman scientist. Placeholder show "Wildly Curious",
placeholder host "Your Name". Built on AI Studio (TanStack Start, React 19, Vite).

Design: transcript-first. Episodes show a highlighted quote with timestamps on a strict 12-column grid.
Black and white with one vermilion accent. Bodoni Moda (display) and Manrope (text), self-hosted in `public/fonts`
(SIL Open Font License, license files included).

## Pages
- `/` Home: hero, latest episodes as transcript excerpts, host intro, listener-note placeholder, subscribe box
- `/about` About the host
- `/episodes` All episodes with topic filter and search (sample episodes in `src/site/episodes.ts`)
- `/sponsors` Placements, sponsor logo placeholders, media kit request form
- `/contact` Contact form with a reason: be a guest, sponsor the show, speaking, general
- `/dashboard` Staff inbox for every form (locked by `STAFF_PASSCODE`; demo mode uses sample rows)

## Rebrand
1. `src/brand.ts`: show name, host name, contact details, listen links (all placeholders now).
2. `src/site/theme.css`: colors and fonts. The dashboard reads the same variables.
3. `src/site/episodes.ts`: replace the sample episodes, quotes and timestamps.
4. Photos: `src/lib/photo-sources.ts`. Run `node scripts/fetch-images.mjs` to save them into `public/images/`
   (generated links expire after 30 days).
5. Replace the dashed placeholder boxes (listener note, credentials, sponsor logos) with real material only.

## Forms
Every form calls `submitLead()` from `src/lib/leads.ts`: kinds `subscribe`, `guest`, `sponsor`, `speaking`, `general`.
With AI Studio Cloud on, rows go to the Supabase `leads` table. Without it, they are kept in the browser's
localStorage (demo mode) and show up in `/dashboard`.
