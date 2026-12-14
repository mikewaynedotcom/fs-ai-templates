# Still Water: podcast website template

A five-page website for a faith and rest podcast for busy women. Show name and host ("Your Name") are placeholders.
Built on AI Studio (TanStack Start, React 19, Vite).

## Pages
- `/` Home: intro, latest episode with a static player, host note, Sunday letter signup
- `/about` About the host (placeholder bio, credentials placeholder)
- `/episodes` Episode list with topic filter and search (sample episodes, replace in `src/site/episodes.ts`)
- `/community` Prayer and rest circle, with a join form
- `/contact` Contact form with a reason choice: be a guest, sponsor the show, speaking, something else
- `/dashboard` Staff inbox for everything the forms capture (locked by `STAFF_PASSCODE`)

## Design
Palette: bone, sage, deep olive ink (`src/site/theme.css`). Type: Cormorant Garamond (display) and Jost (text), self-hosted
in `public/fonts/` (OFL, licenses included). Layout: a left-aligned single column with wide margins and marginal notes.
Signature: photos cropped in tall arched-window shapes (`Arch` in `src/site/Layout.tsx`).

## Rebrand
1. Edit `src/brand.ts` (show name, host, contact, listen links). All contact values are placeholders.
2. Edit colors and fonts in `src/site/theme.css`.
3. Replace photos: add files to `public/images/` with the names in `src/lib/photo-sources.ts`, or run
   `node scripts/fetch-images.mjs` to download the generated originals (their links expire after 30 days).
4. Replace sample episodes in `src/site/episodes.ts` and the dashed placeholder blocks with real content.

## Forms
Every form calls `submitLead()` from `src/lib/leads.ts`:
- Contact: `kind` = `guest`, `sponsor`, `speaking` or `general`
- Community: `kind: "member"`
- Home signup: `kind: "subscribe"`
With AI Studio Cloud on, rows go to the Supabase `leads` table. Without it (or in the static preview) they are kept in
the browser's localStorage and the dashboard shows sample rows marked "Sample data".

## Preview
`npx vite build --config preview/vite.config.ts` builds a static, hash-routed preview (`/#/about`, `/#/dashboard`).
