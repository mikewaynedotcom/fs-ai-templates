# The Second Act Circle (podcast + members site template)

A five-page website for a podcast with a paid members community for women starting something new.
Show name and host ("Your Name") are placeholders. Built on AI Studio (TanStack Start, React 19, Vite).

## Pages
- `/` Home: split hero with photo and the membership card, latest episode player (static design), who it is for, members teaser, Sunday letter signup
- `/about` About the host (story and background are placeholders)
- `/episodes` Episodes with topic filter and search (sample episodes in `src/site/episodes-data.ts`)
- `/members` What members get, placeholder price, waitlist form, membership card
- `/contact` Contact form with a reason: be a guest, sponsor the show, speaking, something else
- `/dashboard` Staff inbox (locked by `STAFF_PASSCODE`)

## Design
Gloock (display) + Figtree (text), self-hosted in `public/fonts` (OFL). Plum, blush and bone white.
Split-screen sections: headings stick on the left while content scrolls on the right (`Split` in `src/site/Layout.tsx`).
Signature detail: the membership card (`MemberCard`).

## Rebrand
- `src/brand.ts`: show name, host, contact details, listen links, member price
- `src/site/theme.css`: colors and fonts (the dashboard reads the same variables)
- `src/lib/photo-sources.ts`: the two photos. Run `node scripts/fetch-images.mjs` to save them into `public/images/` (generated links expire after 30 days)
- `public/favicon.svg`

## Forms
Every form calls `submitLead` (`src/lib/leads.ts`): kinds `guest`, `sponsor`, `speaking`, `general` (Contact), `subscribe` (Home), `member` (Members waitlist).
With AI Studio Cloud on, they go to the Supabase `leads` table; without it they are kept in the browser (demo mode) and the dashboard shows sample rows.

## Static preview
`npx vite build --config preview/vite.config.ts` writes `preview-dist/` (hash routes, e.g. `#/members`, `#/dashboard`).
