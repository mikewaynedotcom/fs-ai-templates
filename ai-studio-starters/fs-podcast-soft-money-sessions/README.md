# Soft Money Sessions — podcaster site template

A five-page website for a podcast of calm money conversations for women, built on AI Studio
(TanStack Start, React 19, Vite).

Design: deep navy, brass and cream. Libre Caslon Display for headlines, IBM Plex Sans for text
(self-hosted in `public/fonts/`, SIL Open Font License). A ledger grid with fine ruled lines; episodes
are listed like ledger entries with right-aligned episode numbers in tabular figures, framed by
hairline double rules.

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page, so the site reads as finished
before every detail is in: host name, email, phone, instagram, instagramUrl, apple, spotify, youtube.

- Episodes: `EPISODES` starts empty. Until the first real episode is added, the home and episode pages show what the
  show covers. Add one and the player, list, filter and search come back on their own.
- Listener notes, press and sponsor logos: add only real ones, with permission.
- Forms: until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does not reach you.
  Turn Cloud on before you share the site.

## Pages
- `/` Home: latest episode (static player look), recent ledger entries, how the show works, newsletter sign-up
- `/about` About the host
- `/episodes` Every episode with a topic filter and search (add episodes in `src/site/episodes.ts`)
- `/sponsors` Audience description and a sponsor inquiry form
- `/contact` Contact form with a reason: be a guest, sponsor the show, speaking or general
- `/dashboard` Staff inbox (locked by `STAFF_PASSCODE`)

## Rebrand
1. `src/brand.ts`: show name, host, contact details, listen links (blank values stay off the page).
2. `src/site/theme.css`: colors and fonts.
3. `src/site/episodes.ts`: your real episodes.
4. Never add invented numbers or quotes.
5. Photos: `src/lib/photo-sources.ts`. Run `node scripts/fetch-images.mjs` to save them into
   `public/images/` (generated links expire after 30 days).

## How the forms work
Every form calls `submitLead()` from `src/lib/leads.ts`:
- Home newsletter: `kind: "subscribe"`
- Sponsors: `kind: "sponsor"` with company, budget and timing in `details`
- Contact: `kind` is the chosen reason (`guest`, `sponsor`, `speaking`, `general`)

With AI Studio Cloud on, entries go to the Supabase `leads` table. Without it (or in a static preview)
they are kept in the browser's localStorage. They all show in `/dashboard`, filtered by kind and status.

## Shared layout
`src/site/Layout.tsx` holds the header (nav with active state, mobile menu) and footer.
Styles are in `src/site/site.css`; the dashboard skin is `src/dashboard/dashboard.css`.
