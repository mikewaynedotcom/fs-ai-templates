# Still Water: podcast website template

A five-page website for a faith and rest podcast for busy women.
Built on AI Studio (TanStack Start, React 19, Vite).

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page, so the site reads as finished
before every detail is in: host name, phone, email, instagram, instagramUrl, apple, spotify, youtube.

- Episodes: `EPISODES` starts empty. Until the first real episode is added, the home and episode pages show what the
  show covers. Add one and the player, list, filter and search come back on their own.
- Listener notes, press and sponsor logos: add only real ones, with permission.
- Forms: until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does not reach you.
  Turn Cloud on before you share the site.

## Pages
- `/` Home: intro, latest episode with a static player, host note, Sunday letter signup
- `/about` About the host
- `/episodes` Episode list with topic filter and search (add episodes in `src/site/episodes.ts`)
- `/community` Prayer and rest circle, with a join form
- `/contact` Contact form with a reason choice: be a guest, sponsor the show, speaking, something else
- `/dashboard` Staff inbox for everything the forms capture (locked by `STAFF_PASSCODE`)

## Design
Palette: bone, sage, deep olive ink (`src/site/theme.css`). Type: Cormorant Garamond (display) and Jost (text), self-hosted
in `public/fonts/` (OFL, licenses included). Layout: a left-aligned single column with wide margins and marginal notes.
Signature: photos cropped in tall arched-window shapes (`Arch` in `src/site/Layout.tsx`).

## Rebrand
1. Edit `src/brand.ts` (show name, host, contact, listen links). Blank values stay off the page.
2. Edit colors and fonts in `src/site/theme.css`.
3. Replace photos: add files to `public/images/` with the names in `src/lib/photo-sources.ts`, or run
   `node scripts/fetch-images.mjs` to download the generated originals (their links expire after 30 days).
4. Add your episodes in `src/site/episodes.ts`.

## Forms
Every form calls `submitLead()` from `src/lib/leads.ts`:
- Contact: `kind` = `guest`, `sponsor`, `speaking` or `general`
- Community: `kind: "member"`
- Home signup: `kind: "subscribe"`
With AI Studio Cloud on, rows go to the Supabase `leads` table. Without it (or in the static preview) they are kept in
the browser's localStorage and the dashboard shows sample rows marked "Sample data".

## Preview
`npx vite build --config preview/vite.config.ts` builds a static, hash-routed preview (`/#/about`, `/#/dashboard`).
