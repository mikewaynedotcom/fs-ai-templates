# Late Bloomers Radio · podcaster website template

A five-page website for a podcast about women who changed careers after forty, plus a staff inbox.
Built on TanStack Start (React 19, Vite) as an AI Studio project.

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page, so the site reads as finished
before every detail is in: host name, email, phone, instagram, instagramUrl, apple, spotify, youtube.

- Episodes: `EPISODES` starts empty. Until the first real episode is added, the home and episode pages show what the
  show covers. Add one and the player, list, filter and search come back on their own.
- Listener notes, press and sponsor logos: add only real ones, with permission.
- Forms: until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does not reach you.
  Turn Cloud on before you share the site.

## Pages
- `/` Home: hero with host photo, newest episode player (design element only), recent episodes on the
  numbered "episode spine", host note, Sunday letter signup.
- `/about` About the host: story.
- `/episodes` Episodes: topic filter and search over the episodes in `src/site/episodes.ts`.
- `/work-with-me` Coaching and speaking, with an inquiry form.
- `/contact` Contact form with a reason: be a guest, sponsor the show, speaking, general.
- `/dashboard` Staff inbox for everything the forms capture (locked by STAFF_PASSCODE in Cloud mode).

## Rebrand
- `src/brand.ts`: show name, host name, tagline, email, phone, listen links (blank values stay off the page).
- `src/site/theme.css`: palette (deep ink green, apricot, warm paper) and fonts.
- `src/site/episodes.ts`: add your real episodes.
- `src/lib/photo-sources.ts`: the two generated photos. Run `node scripts/fetch-images.mjs` to save them
  into `public/images/` (the generated links expire after 30 days).

## Design
Instrument Serif (display) and Instrument Sans (text), self-hosted in `public/fonts/` (OFL, licenses included).
Asymmetric editorial layout. A vertical numbered episode spine runs down Home and Episodes. A hand-drawn SVG
waveform (`Wave` in `src/site/Layout.tsx`) is used as the section rule, in the player and atop the footer.

## How the forms work
All forms call `submitLead()` from `src/lib/leads.ts`.
Kinds used: `guest`, `sponsor`, `speaking`, `general` (Contact), `coaching`, `speaking` (Work with me),
`subscribe` (Home). With AI Studio Cloud on, rows land in the Supabase `leads` table and show in `/dashboard`.
Without Cloud (demo mode), rows are kept in the browser's localStorage and the inbox shows sample rows.
