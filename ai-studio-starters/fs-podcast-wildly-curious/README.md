# Wildly Curious: podcast website template

A five-page website for a science and nature podcast hosted by a woman scientist. Built on AI Studio (TanStack Start, React 19, Vite).

Design: transcript-first. Episodes show a highlighted quote with timestamps on a strict 12-column grid.
Black and white with one vermilion accent. Bodoni Moda (display) and Manrope (text), self-hosted in `public/fonts`
(SIL Open Font License, license files included).

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page, so the site reads as finished
before every detail is in: host name, host role, email, phone, instagram, apple, spotify, youtube.

- Episodes: `EPISODES` starts empty. Until the first real episode is added, the home and episode pages show what the
  show covers. Add one and the player, list, filter and search come back on their own.
- Listener notes, press and sponsor logos: add only real ones, with permission.
- Forms: until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does not reach you.
  Turn Cloud on before you share the site.

## Pages
- `/` Home: hero, latest episodes as transcript excerpts, host intro, subscribe box
- `/about` About the host
- `/episodes` All episodes with topic filter and search (add episodes in `src/site/episodes.ts`)
- `/sponsors` Placements, media kit request form
- `/contact` Contact form with a reason: be a guest, sponsor the show, speaking, general
- `/dashboard` Staff inbox for every form (locked by `STAFF_PASSCODE`; demo mode uses sample rows)

## Rebrand
1. `src/brand.ts`: show name, host name, contact details, listen links (blank values stay off the page).
2. `src/site/theme.css`: colors and fonts. The dashboard reads the same variables.
3. `src/site/episodes.ts`: add your real episodes, quotes and timestamps.
4. Photos: `src/lib/photo-sources.ts`. Run `node scripts/fetch-images.mjs` to save them into `public/images/`
   (generated links expire after 30 days).

## Forms
Every form calls `submitLead()` from `src/lib/leads.ts`: kinds `subscribe`, `guest`, `sponsor`, `speaking`, `general`.
With AI Studio Cloud on, rows go to the Supabase `leads` table. Without it, they are kept in the browser's
localStorage (demo mode) and show up in `/dashboard`.
