# The Founders' Desk · podcast website template

A five-page website for an interview podcast with women who build companies, plus a private staff inbox.
Built on TanStack Start (React 19, Vite). Show name, host ("Your Name") and all contact details are placeholders.

## Pages
- `/` Home: latest episode spread, studio photo with a placeholder pull quote, archive, Friday-letter signup
- `/about` About the host: bio placeholder, how an episode is made
- `/episodes` Episodes: numbered index with topic filter and search (sample episodes, marked "Sample")
- `/sponsors` Media kit: placeholder audience numbers ("add your real numbers"), placements, sponsor inquiry form
- `/contact` Contact form with a reason choice: be a guest, sponsor the show, speaking, general
- `/dashboard` Staff inbox (locked by `STAFF_PASSCODE`)

Shared header, mobile menu and footer: `src/site/Layout.tsx`. Styles: `src/site/site.css`.

## Rebrand
- Name, host, email, phone, listen links: `src/brand.ts`
- Colors and fonts: `src/site/theme.css` (near-black, chartreuse, white; Syne + Spectral, self-hosted in `public/fonts`, OFL)
- Episodes: `src/site/episodes.ts`
- Photos: `src/lib/photo-sources.ts`, then `node scripts/fetch-images.mjs` to save them into `public/images/`
- Signature detail: giant outlined numerals behind headlines, set with `className="fd-numeral" data-num="12"`

Replace every dashed placeholder box, the pull quotes and the media-kit numbers with real ones before launch.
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
