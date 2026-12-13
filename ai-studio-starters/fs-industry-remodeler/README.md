# Holloway Build Co. — remodeler template

A website and staff dashboard for a residential remodeler or specialty trade contractor
(kitchens, baths, basements, brownstone restoration, flooring). Built as an AI Studio
project: TanStack Start, React 19 and Vite. "Holloway Build Co." is a placeholder name.

The design is an architect's drawing sheet: a 12-column sheet with faint column rules,
a title block in the corner of each section (sheet number, section name, scale 1:1),
circled sheet labels (A1 to A5), and dimension lines with arrowheads drawn around the
photos. A handwritten note in Kalam points at a detail in the hero photo.

## The request flow (the public site, `/`)

One long page: hero (A1), the work you take on (A2), how an estimate works (A3),
finished rooms (A4), and the estimate request (A5).

The estimate request has four steps, then a success screen:

1. Project type: Kitchen, Bathroom, Basement, Brownstone restoration, Flooring, Other
2. Scope in their own words, a rough budget range and when they hope to start
3. Up to 4 job photos with live thumbnails (shrunk in the browser with `filesToDataUrls`)
4. Name, phone, email, neighborhood and the best way to reach them

Each step validates before moving on. On send it calls
`submitLead({ kind: "estimate", pipeline: "sales", photos, details })` where `details`
holds `project`, `scope`, `budget`, `start`, `address` and `contact_by`.

Code: `src/site/Site.tsx`, `src/site/EstimateForm.tsx`, `src/site/Drawing.tsx`
(dimension lines, title block, sheet labels), `src/site/site.css`.

## The dashboard (`/dashboard`)

- One big number: quotes waiting on a follow-up (status Quote sent or Following up).
- Main list: "Quotes that still need a follow-up", sorted by days since the quote went out
  (oldest first). Then "New requests to price" (New request and Site visit booked).
- A quiet row with new requests, site visits booked and jobs won.
- Filter tabs: Needs action, each status, All.
- Click a row to open the drawer: job photos shown large, scope in the customer's words,
  budget, start, contact links, then status, follow-up date and notes with a Save button.
- Statuses: New request → Site visit booked → Quote sent → Following up → Won / Lost.
  The stored keys are `new`, `site_visit`, `quote_sent`, `following_up`, `won`, `lost`.
- Days since the quote was sent come from `details.quote_sent_at` when present, otherwise
  from when the request arrived. The quote amount shows from `details.quote_amount`.
- Without AI Studio Cloud the dashboard runs in demo mode with 10 sample requests
  (`src/dashboard/sample.ts`), marked "Sample data", with a "Reset samples" link.
  Sample job photos are drawn placeholders labeled "Sample job photo".

Code: `src/dashboard/Dashboard.tsx`, `src/dashboard/dashboard.css`.

## Rebrand it

- `src/site/theme.css`: every color and font as CSS variables at the top. Shared by the
  site and the dashboard.
  - plaster `#F2EDE4` (page), graphite `#23211F` (text), terracotta `#B4532A` (accent),
    a darker terracotta `#96421F` for small text, warm oak `#C9A36B`,
    hairline `rgba(35,33,31,.18)`.
- `src/brand.ts`: business name, page title, description, theme color, phone, email,
  address and hours. Contact details are placeholders.
- Copy: look for `{/* EDIT: ... */}` comments in `src/site/Site.tsx` and
  `src/site/EstimateForm.tsx` (services list, process steps, project types, budget ranges).
- Placeholders to fill with real material only: the dashed "Add a real client quote here"
  block in A4 and the license and insurance line in the footer. Do not invent them.
- Photo slots (files in `public/images/`, sources in `src/lib/photo-sources.ts`):
  - `kitchen-hero.webp` hero (A1), cropped close to square
  - `tile-hands.webp` process (A3), cropped portrait 4:5
  - `bath-finished.webp` finished rooms (A4), cropped 3:4
- The handwritten note on the hero sits at `--note-x` / `--note-y` in `.hand-note`
  (`src/site/site.css`). Move it and change its words if you change the hero photo.
- The dimension labels (for example `12' - 4"`) are decorative sheet marks. Change them in
  `Site.tsx` if you like.

## Setup and secrets

- Enable AI Studio Cloud and apply `supabase/migrations/*_leads.sql`. Until then the site
  and dashboard work in demo mode (requests are kept in the visitor's browser).
- `STAFF_PASSCODE` secret: gates `/dashboard` behind a passcode screen. Set it before going live.
- Optional `HIGHLEVEL_PIT` and `HIGHLEVEL_LOCATION_ID`: each request is also sent to
  HighLevel as a contact with a note.
- `node scripts/fetch-images.mjs` downloads every generated photo listed in
  `src/lib/photo-sources.ts` into `public/images/`. Run it soon: the generated links stop
  working after 30 days. (`tile-hands.webp` and `bath-finished.webp` are already in the repo.)

Checks: `npx tsc --noEmit`, `npx vite build`, and `npx vite build --config preview/vite.config.ts`
for a static preview in `preview-dist/` (dashboard at `#/dashboard` there).

## Photo briefs

Generated with gpt-image at high quality, webp. Re-shoot with these prompts.

**kitchen-hero.webp** (1536x1024, made before this build; brief): a renovated Brooklyn
brownstone kitchen, plaster walls, terracotta tile, a limestone counter and oak shelves,
natural light, with an empty wall on the left third for the handwritten note.

**tile-hands.webp** (1536x1024):
> Editorial documentary photograph, close detail of a woman tile setter's hands at work in a
> Brooklyn brownstone renovation: she presses a square unglazed terracotta floor tile into a
> fresh bed of mortar, a notched trowel resting nearby, plastic tile spacers, a pencil line on
> the subfloor, a few more terracotta tiles stacked to the side. Her forearms and hands visible,
> a rolled-up natural linen work shirt sleeve, a thin gold ring, slightly dusty knuckles, no
> face. Warm natural window light from the left, soft shadows, shallow depth of field. Palette:
> warm plaster off-white walls, terracotta, warm oak, graphite. Real photographic texture,
> imperfect real job-site styling, subtle mortar dust. Generous empty space in the upper
> right. No text, no logos, no brand names, no signage.

**bath-finished.webp** (1024x1536):
> Editorial interior photograph of a finished small bathroom in a renovated Brooklyn
> brownstone: hand-troweled warm off-white plaster walls, terracotta hexagon floor tile, a
> honed limestone vanity top on a simple warm oak vanity, an unlacquered brass faucet, a plain
> round mirror, a linen hand towel hung casually, a small clay pot with a sprig of greenery,
> tall window with soft daylight falling across the plaster. Slightly imperfect, lived-in
> styling, a folded towel a little crooked. Shot at eye level with a 35mm lens, real
> photographic grain and texture, natural light, calm and quiet. Palette: plaster,
> terracotta, warm oak, limestone, graphite accents. Leave some calm empty wall space in the
> upper portion. No text, no logos, no brand names, no signage, no people.

These are example photos. Replace them with photos of your own finished work when you have them.

## Fonts (self-hosted in `public/fonts/`)

- Bricolage Grotesque (display, variable weight, width and optical size): SIL Open Font
  License 1.1, `public/fonts/bricolage-grotesque-license.txt`
- Newsreader (text, roman and italic): SIL Open Font License 1.1,
  `public/fonts/newsreader-license.txt`
- Kalam (handwritten note): SIL Open Font License 1.1, `public/fonts/kalam-license.txt`
