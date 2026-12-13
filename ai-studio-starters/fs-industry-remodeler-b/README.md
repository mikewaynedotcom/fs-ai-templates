# Marlowe Field Builders: remodeler template

A website and staff dashboard for a residential remodeler or specialty trade contractor
(kitchens, baths, basements, brownstone restoration, flooring). Built as an AI Studio
project: TanStack Start, React 19 and Vite. "Marlowe Field Builders" is a placeholder name.

The design is a materials sample board. The page is limestone, and every section is made of
paper swatch cards pinned up with small brass pins: a clay tile chip, a white oak plank,
brushed brass, lime plaster, moss paint and honed limestone. Each card carries a small
hand-lettered paper tag set in Fraunces italic with its soft and wonky axes turned on.
The swatches are drawn in CSS (no image files), so they stay sharp at any size.

## The request flow (the public site, `/`)

One long page: the hero (a collage of pinned swatches beside one large kitchen photo),
what we take on (six swatch cards of different sizes), how an estimate works (four steps,
one material each), finishes (a finished bath and its material list) and the estimate request.

The estimate request has four steps, then a success screen. The step marker is a row of
four swatches (tile, oak, brass, plaster) that light up as the visitor moves through:

1. Project type: Kitchen, Bathroom, Basement, Brownstone restoration, Flooring, Other
   (each choice has its own swatch)
2. Scope in their own words, a rough budget range and when they hope to start
3. Up to 4 job photos with live thumbnails (shrunk in the browser with `filesToDataUrls`)
4. Name, phone, email, neighborhood and the best way to reach them

Each step validates before moving on. On send it calls
`submitLead({ kind: "estimate", pipeline: "sales", photos, details })` where `details`
holds `project`, `scope`, `budget`, `start`, `address` and `contact_by`.

Code: `src/site/Site.tsx`, `src/site/EstimateForm.tsx`, `src/site/Board.tsx`
(swatches, pins and tags), `src/site/site.css`.

## The dashboard (`/dashboard`)

Called the "Follow-up board". Same limestone, moss and brass, kept calm.

- One big number: quotes waiting on a follow-up (status Quote sent or Following up).
- Main list: "Quotes that still need a follow-up", sorted by days since the quote went out
  (oldest first). Then "New requests to price" (New request and Site visit booked).
- Each row shows a status chip with a small material swatch: New request is plaster,
  Site visit booked is oak, Quote sent is brass, Following up is clay tile, Won is moss,
  Lost is limestone. Change the pairing in `STATUS_SW` in `Dashboard.tsx`.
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
- The passcode screen has a show-passcode eye button.

Code: `src/dashboard/Dashboard.tsx`, `src/dashboard/dashboard.css`.

## Rebrand it

- `src/site/theme.css`: every color, font and swatch texture at the top. Shared by the
  site and the dashboard.
  - limestone `#ECE6DA` (page), deep moss `#2F3B2C` (text), brass `#A77B3B` (accent),
    a darker brass `#7A5624` for small text, clay `#C46A4A` (used sparingly, mostly in
    the tile swatch), paper `#F7F3EC` for the pinned cards.
  - Swatch textures: `.sw-tile`, `.sw-oak`, `.sw-brass`, `.sw-plaster`, `.sw-moss`, `.sw-stone`.
    Swap a swatch's colors to match the materials you actually use.
- `src/brand.ts`: business name, page title, description, theme color, phone, email,
  address and hours. Contact details are placeholders.
- Copy: look for `{/* EDIT: ... */}` and `// EDIT:` comments in `src/site/Site.tsx` and
  `src/site/EstimateForm.tsx` (services and their tags, estimate steps, finish list,
  project types, budget ranges).
- Placeholders to fill with real material only: the dashed "Add a real client quote here"
  block in the finishes section and the license and insurance line in the footer.
  Do not invent them.
- Photo slots (files in `public/images/`, sources in `src/lib/photo-sources.ts`):
  - `moss-kitchen.webp` hero, portrait, cropped to about 4:5
  - `sample-table.webp` how an estimate works, landscape 3:2
  - `clay-bath.webp` finishes, portrait 3:4

## Setup and secrets

- Run `node scripts/fetch-images.mjs` first. It downloads the three generated photos
  listed in `src/lib/photo-sources.ts` into `public/images/`. They were not saved into the
  repo during the build (the build machine could not reach the image host), so until you
  run it the site loads them from the generated links, which stop working after 30 days.
- Enable AI Studio Cloud and apply `supabase/migrations/*_leads.sql`. Until then the site
  and dashboard work in demo mode (requests are kept in the visitor's browser).
- `STAFF_PASSCODE` secret: gates `/dashboard` behind a passcode screen. Set it before going live.
- Optional `HIGHLEVEL_PIT` and `HIGHLEVEL_LOCATION_ID`: each request is also sent to
  HighLevel as a contact with a note.

Checks: `npx tsc --noEmit`, `npx vite build`, `npx eslint src`, and
`npx vite build --config preview/vite.config.ts` for a static preview in `preview-dist/`
(dashboard at `#/dashboard` there).

## Photo briefs

Generated with gpt-image at high quality, webp. Re-shoot with these prompts.

**moss-kitchen.webp** (1024x1536):
> Editorial interior photograph of a newly renovated Brooklyn brownstone kitchen, shot at eye
> level with a 35mm lens, vertical frame. Deep moss green painted shaker cabinetry, honed pale
> limestone countertop with a soft rounded edge, an unlacquered brass bridge faucet and brass
> cup pulls, a wall of warm off-white hand-troweled limewash plaster, a single open white oak
> shelf with a few handmade clay bowls, a tall original brownstone window with soft morning
> daylight raking across the plaster, wide plank white oak floor. A linen dish towel hung
> slightly crooked, a small terracotta jug with a sprig of olive branch on the counter. Calm,
> quiet, lived-in, real photographic grain and texture, natural light only. Palette:
> limestone, moss green, brass, warm oak, a touch of clay. No people, no text, no logos.

**sample-table.webp** (1536x1024):
> Editorial documentary photograph, overhead three-quarter view of a wooden worktable in a
> Brooklyn brownstone mid-renovation. A woman's hands (no face) arranging material samples
> for a homeowner: a square unglazed clay tile chip, a short white oak flooring plank offcut,
> a small unlacquered brass cabinet pull, a palm-sized plaster sample board in warm off-white
> limewash, a moss green paint card, a pencil and a folded tape measure. She wears a rolled
> natural linen sleeve and a thin gold ring. Soft window light from the left, shallow depth
> of field, subtle plaster dust. Generous empty table space in the upper right. No text,
> no labels, no logos.

**clay-bath.webp** (1024x1536):
> Editorial interior photograph of a finished small bathroom in a renovated Brooklyn
> brownstone, vertical frame, eye level, 35mm lens. Clay-colored handmade zellige-style wall
> tile to wainscot height, warm off-white limewash plaster above, a honed limestone floating
> vanity top on a white oak base, an unlacquered brass wall-mounted faucet, a plain arched
> mirror with a thin brass edge, a linen hand towel on a brass hook, a small stoneware vase
> with one green stem, soft daylight from a frosted window. Real photographic grain, natural
> light only. No people, no text, no logos.

These are example photos. Replace them with photos of your own finished work when you have them.

## Fonts (self-hosted in `public/fonts/`)

- Fraunces (display and the hand-lettered tags; variable weight, optical size, SOFT and
  WONK axes, roman and italic): SIL Open Font License 1.1, `public/fonts/fraunces-license.txt`
- Work Sans (text, variable weight): SIL Open Font License 1.1, `public/fonts/work-sans-license.txt`
