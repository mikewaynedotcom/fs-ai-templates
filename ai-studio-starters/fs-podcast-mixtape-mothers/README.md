# Mixtape Mothers: podcast website template

A five-page site for a podcast about motherhood and the songs that shaped us.
Built on AI Studio (TanStack Start, React 19, Vite).

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page, so the site reads as finished
before every detail is in: host name, email, phone, instagram, instagramUrl, apple, spotify, youtube.

- Episodes: `EPISODES` starts empty. Until the first real episode is added, the home and episode pages show what the
  show covers. Add one and the player, list, filter and search come back on their own.
- Listener notes, press and sponsor logos: add only real ones, with permission.
- Forms: until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does not reach you.
  Turn Cloud on before you share the site.

## Pages
- `/` Home: hero photo, Side A / Side B tracklists with run times, J-card episode grid, newsletter sign-up
- `/about` About the host, with the episode format as a two-sided tracklist
- `/episodes` Every episode as cassette J-cards, with topic filter, search and a tracklist view
- `/sponsors` Sponsorship options for family brands and an inquiry form
- `/contact` Contact form with a reason (be a guest, sponsor, speaking, general)
- `/dashboard` Staff inbox (locked by STAFF_PASSCODE)

## Rebrand
- `src/brand.ts`: show name, host, description, email, phone, listen links (blank values stay off the page)
- `src/site/theme.css`: palette (mustard, teal, tomato, off-white) and fonts (Archivo Black + Source Serif 4, self-hosted in `public/fonts/`)
- `src/site/data.ts`: your episodes. Add the real ones here.
- `src/lib/photo-sources.ts`: the two photos. Run `node scripts/fetch-images.mjs` to save them into `public/images/` (generated links expire after 30 days).

## Forms
Every form calls `submitLead()` from `src/lib/leads.ts`: kinds `subscribe` (Home), `sponsor` (Sponsors), and `guest`, `sponsor`, `speaking` or `general` (Contact).
With AI Studio Cloud on, requests land in the Supabase `leads` table. Without it (demo mode or static preview) they are kept in the browser's localStorage. Both show up in `/dashboard`.
