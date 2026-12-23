# The Founders' Desk · podcast website template

A five-page website for an interview podcast with women who build companies, plus a private staff inbox.
Built on TanStack Start (React 19, Vite).

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page, so the site reads as finished
before every detail is in: host name, email, phone, instagram, instagramUrl, apple, spotify, youtube.

- Episodes: `EPISODES` starts empty. Until the first real episode is added, the home and episode pages show what the
  show covers. Add one and the player, list, filter and search come back on their own.
- Listener notes, press and sponsor logos: add only real ones, with permission.
- Forms: until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does not reach you.
  Turn Cloud on before you share the site.

## Pages
- `/` Home: latest episode spread, studio photo, archive, Friday-letter signup
- `/about` About the host: how an episode is made
- `/episodes` Episodes: numbered index with topic filter and search
- `/sponsors` Media kit: placements, sponsor inquiry form
- `/contact` Contact form with a reason choice: be a guest, sponsor the show, speaking, general
- `/dashboard` Staff inbox (locked by `STAFF_PASSCODE`)

Shared header, mobile menu and footer: `src/site/Layout.tsx`. Styles: `src/site/site.css`.

## Rebrand
- Name, host, email, phone, listen links: `src/brand.ts`
- Colors and fonts: `src/site/theme.css` (near-black, chartreuse, white; Syne + Spectral, self-hosted in `public/fonts`, OFL)
- Episodes: `src/site/episodes.ts`
- Photos: `src/lib/photo-sources.ts`, then `node scripts/fetch-images.mjs` to save them into `public/images/`
- Signature detail: giant outlined numerals behind headlines, set with `className="fd-numeral" data-num="12"`

Never publish invented testimonials, listener numbers or sponsor names.

## Forms
Every form calls `submitLead()` from `src/lib/leads.ts`:
- Contact: `kind` is `guest`, `sponsor`, `speaking` or `general`, with company and link in `details`
- Sponsors page: `kind: "sponsor"` with company, budget and timing
- Home signup: `kind: "subscribe"`

With AI Studio Cloud configured, leads are saved to the `leads` table (`supabase/migrations`). Without it, the site runs in
demo mode and stores leads in the browser. Read them at `/dashboard`.

## Preview
`npx vite build --config preview/vite.config.ts` writes a static copy to `preview-dist/` with hash routes (`#/about`, `#/dashboard`).
