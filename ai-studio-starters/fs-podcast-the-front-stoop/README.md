# The Front Stoop · podcast website template

A five-page website for a neighborhood-stories podcast ("The Front Stoop", host "Your Name" are placeholders),
built as an AI Studio project (TanStack Start, React 19, Vite). Broadsheet newspaper layout: dateline masthead,
column rules, drop caps, and episode tags styled like enamel street signs.

## Pages
- `/` Front page: lead episode with a static player, back issues, host's desk column, Sunday newsletter signup
- `/about` About the host (story and portrait are placeholders)
- `/episodes` Episode archive with topic filter and search (sample episodes in `src/site/episodes.ts`)
- `/sponsors` Local business sponsorship options and inquiry form
- `/contact` Contact form with a reason: be a guest, sponsor the show, speaking or general
- `/dashboard` Staff inbox for every form submission (locked by `STAFF_PASSCODE` in Cloud mode)

## Rebrand
- `src/brand.ts`: show name, host, description, email, phone, listen links (all placeholders)
- `src/site/theme.css`: palette (brick red, slate blue, newsprint) and fonts
- `src/site/episodes.ts`: your real episodes
- `src/lib/photo-sources.ts`: the two photos; run `node scripts/fetch-images.mjs` to save them into `public/images/`
  (generated links expire after 30 days)
- `public/favicon.svg`
- Dashed boxes mark places for real content (listener notes, sponsor logos, host portrait). Never fill them with
  invented quotes, numbers or logos.

## Fonts
Bricolage Grotesque (display) and Literata (text), self-hosted in `public/fonts/` under the SIL Open Font License.

## How the forms work
Every form calls `submitLead()` from `src/lib/leads.ts`:
- Home newsletter: `kind: "subscribe"`
- Sponsors: `kind: "sponsor"` with business, neighborhood and option in `details`
- Contact: `kind` is the chosen reason (`guest`, `sponsor`, `speaking`, `general`)

With AI Studio Cloud enabled, rows go to the Supabase `leads` table. Without it (demo mode), they are kept in the
browser's localStorage and the dashboard shows sample rows marked as sample data.
