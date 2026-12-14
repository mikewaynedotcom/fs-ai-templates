# Late Bloomers Radio · podcaster website template

A five-page website for a podcast about women who changed careers after forty, plus a staff inbox.
Built on TanStack Start (React 19, Vite) as an AI Studio project.

## Pages
- `/` Home: hero with host photo, newest episode player (design element only), recent episodes on the
  numbered "episode spine", host note, listener-note placeholders, Sunday letter signup.
- `/about` About the host: story, short timeline (placeholders).
- `/episodes` Episodes: topic filter and search over the sample episodes in `src/site/episodes.ts`.
- `/work-with-me` Coaching and speaking, with an inquiry form.
- `/contact` Contact form with a reason: be a guest, sponsor the show, speaking, general.
- `/dashboard` Staff inbox for everything the forms capture (locked by STAFF_PASSCODE in Cloud mode).

## Rebrand
- `src/brand.ts`: show name, host name, tagline, email, phone, listen links (all placeholders).
- `src/site/theme.css`: palette (deep ink green, apricot, warm paper) and fonts.
- `src/site/episodes.ts`: replace the sample episodes with real ones.
- `src/lib/photo-sources.ts`: the two generated photos. Run `node scripts/fetch-images.mjs` to save them
  into `public/images/` (the generated links expire after 30 days).
- Replace every dashed placeholder block with real listener notes or press, only if they exist.

## Design
Instrument Serif (display) and Instrument Sans (text), self-hosted in `public/fonts/` (OFL, licenses included).
Asymmetric editorial layout. A vertical numbered episode spine runs down Home and Episodes. A hand-drawn SVG
waveform (`Wave` in `src/site/Layout.tsx`) is used as the section rule, in the player and atop the footer.

## How the forms work
All forms call `submitLead()` from `src/lib/leads.ts`.
Kinds used: `guest`, `sponsor`, `speaking`, `general` (Contact), `coaching`, `speaking` (Work with me),
`subscribe` (Home). With AI Studio Cloud on, rows land in the Supabase `leads` table and show in `/dashboard`.
Without Cloud (demo mode), rows are kept in the browser's localStorage and the inbox shows sample rows.
