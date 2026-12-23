# Bookish Hours · book club podcast template

A five-page website for a book club podcast with a members reading club, plus a staff inbox.
Built on AI Studio (TanStack Start, React 19, Vite).

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page, so the site reads as finished
before every detail is in: host name, phone, email, instagram, instagramUrl, apple, spotify, youtube, member price.

- Episodes: `EPISODES` starts empty. Until the first real episode is added, the home and episode pages show what the
  show covers. Add one and the player, list, filter and search come back on their own.
- Listener notes, press and sponsor logos: add only real ones, with permission.
- Forms: until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does not reach you.
  Turn Cloud on before you share the site.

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
- `src/site/Layout.tsx`: header, footer and the episode list (`EPISODES`)
- Photos: `src/lib/photo-sources.ts`; run `node scripts/fetch-images.mjs` to save them into `public/images/`

## Forms
Every form calls `submitLead` (`src/lib/leads.ts`):
- Contact: kind `guest`, `sponsor`, `speaking` or `general`
- Members: kind `member`
- Home subscribe: kind `subscribe`
With AI Studio Cloud on, rows go to the Supabase `leads` table. Without it, the site runs in demo mode and keeps rows in this browser's localStorage. The inbox at `/dashboard` shows them with type and status filters and a detail drawer.

## Before launch
Do not add reviews or numbers you can't back up.
