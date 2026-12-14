# Bookish Hours · book club podcast template

A five-page website for a book club podcast with a members reading club, plus a staff inbox.
Built on AI Studio (TanStack Start, React 19, Vite). Everything shown is placeholder content.

## Pages
- `/` Home: bookplate show name, latest episodes, reading club teaser, subscribe box
- `/about` About the host
- `/episodes` Episode catalog, index-card rows filed as "Episode 12 · Fiction", shelf filter and search
- `/members` Monthly reading club with a library due-date card and a join form
- `/contact` Contact form with a reason (be a guest, sponsor the show, speaking, general)
- `/dashboard` Staff inbox (locked by the STAFF_PASSCODE secret)

## Rebrand
- `src/brand.ts`: show name, host, description, contact details, listen links, member price
- `src/site/theme.css`: palette (paper, terracotta, dark walnut) and fonts (Young Serif, Outfit, self-hosted in `public/fonts`, OFL)
- `src/site/Layout.tsx`: header, footer and the sample episode list (`EPISODES`)
- Photos: `src/lib/photo-sources.ts`; run `node scripts/fetch-images.mjs` to save them into `public/images/`

## Forms
Every form calls `submitLead` (`src/lib/leads.ts`):
- Contact: kind `guest`, `sponsor`, `speaking` or `general`
- Members: kind `member`
- Home subscribe: kind `subscribe`
With AI Studio Cloud on, rows go to the Supabase `leads` table. Without it, the site runs in demo mode and keeps rows in this browser's localStorage. The inbox at `/dashboard` shows them with type and status filters and a detail drawer.

## Before launch
Replace every sample episode, the host name, price, contact details and the dashed placeholder blocks (listener notes, press). Do not add reviews or numbers you can't back up.
