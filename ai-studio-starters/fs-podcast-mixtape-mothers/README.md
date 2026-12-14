# Mixtape Mothers: podcast website template

A five-page site for a podcast about motherhood and the songs that shaped us. Host name is a placeholder ("Your Name").
Built on AI Studio (TanStack Start, React 19, Vite).

## Pages
- `/` Home: hero photo, Side A / Side B tracklists with run times, J-card episode grid, newsletter sign-up
- `/about` About the host, with the episode format as a two-sided tracklist
- `/episodes` Every episode as cassette J-cards, with topic filter, search and a tracklist view
- `/sponsors` Sponsorship options for family brands and an inquiry form
- `/contact` Contact form with a reason (be a guest, sponsor, speaking, general)
- `/dashboard` Staff inbox (locked by STAFF_PASSCODE)

## Rebrand
- `src/brand.ts`: show name, host, description, email, phone, listen links (all placeholders)
- `src/site/theme.css`: palette (mustard, teal, tomato, off-white) and fonts (Archivo Black + Source Serif 4, self-hosted in `public/fonts/`)
- `src/site/data.ts`: the sample episodes. Replace every one with your real episodes.
- `src/lib/photo-sources.ts`: the two photos. Run `node scripts/fetch-images.mjs` to save them into `public/images/` (generated links expire after 30 days).
- Listener notes and sponsor logos are dashed placeholders. Add only real ones, with permission.

## Forms
Every form calls `submitLead()` from `src/lib/leads.ts`: kinds `subscribe` (Home), `sponsor` (Sponsors), and `guest`, `sponsor`, `speaking` or `general` (Contact).
With AI Studio Cloud on, requests land in the Supabase `leads` table. Without it (demo mode or static preview) they are kept in the browser's localStorage. Both show up in `/dashboard`.
