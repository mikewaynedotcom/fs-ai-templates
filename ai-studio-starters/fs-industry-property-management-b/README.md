# Keystone Lane Management — property management template (Brooklyn)

A one-page website and a staff dashboard for a Brooklyn property management company that looks after
rental buildings for owners. Built on the AI Studio scaffold (TanStack Start + React 19 + Vite).

- **Website** (`/`): `src/site/`. The design is drawn from an office key cabinet and an architect's sheet.
  A quiet blueprint-style floor plan of a Brooklyn floor-through anchors the hero, finished with a
  drawing title block (office phone and hours). Owner services hang on **brass-rimmed key tags** with
  string holes, pegged to a brass rail at different drops (`src/site/Site.tsx`, `SERVICES`). The last tag
  is left blank and links to the proposal form. The four onboarding steps sit along a dimension line.
  The tenant repair desk is a separate bottle-green section at the end of the page.
  All drawings are SVG/CSS in `src/site/Drawings.tsx` and `src/site/site.css`.
- **Dashboard** (`/dashboard`): `src/dashboard/`. Two columns side by side: **Owner proposals**
  (the sales pipeline) on the left and **Tenant and repair requests** (the maintenance desk) on the right.
  The two lists are never mixed. On a phone the columns stack, owners first, with jump links at the top.

## The two request flows

1. **Owners: management proposal request** (`src/site/ProposalForm.tsx`). Three steps:
   the building (type, number of units, neighborhood, self-managed or switching) → main headaches
   (checkboxes plus an optional note) → contact details → success screen explaining what happens next.
   Calls `submitLead({ kind: "proposal", pipeline: "owners", status: "new", details: { buildingType,
   units, neighborhood, management, headaches, reachBy } })`.
2. **Tenants: repair request** (`src/site/RepairForm.tsx`, the tenant repair desk). Building address,
   apartment, issue type, urgency (Emergency / Soon / Routine), description, up to 3 photos (shrunk in
   the browser with `filesToDataUrls` from `@/lib/photos`), name and phone, entry permission.
   Calls `submitLead({ kind: "repair", pipeline: "tenants", status: "open", photos, details: { address,
   unit, issue, urgency, entryPermission } })`. Emergencies are told to also call the after-hours line.

Both forms validate inline (labels on every field, errors announced and focused) and show a success state.

## The dashboard

- **Owner proposals column.** Big number: proposals sent and waiting on an answer. Quiet row: new,
  walkthrough booked, signed, lost. "Needs action today" lists new requests and follow-ups due today
  or overdue. The pipeline is grouped New → Walkthrough booked → Proposal sent → Signed / Lost, with
  status filters.
- **Tenant and repair requests column.** Big number: repair requests still open. Queue: Open →
  Scheduled → Done, emergencies always on top and flagged in red. Its own status filters.
- Click any row for the drawer: contact links, every answer from the form, photos, status, follow-up
  date and notes (`update(id, { status, follow_up_at, notes })`).
- In demo mode a "Sample data" label and "Reset samples" link appear. Sample rows live in
  `src/dashboard/sample.ts` (invented names; replace or delete freely).
- When `STAFF_PASSCODE` is set, the dashboard opens on a passcode screen (with a show-passcode eye).

## Rebranding

- `src/site/theme.css`: every color and font as CSS variables (shared by site and dashboard).
  Palette: pale stone `#EEF0EC` (page), bottle green `#1E3B33` (text and accent), brass `#B98E4E`
  (tag rims, rails, rules; a darker `#7A5726` is used for small brass text), soft white `#FFFFFF` (panels).
- `src/brand.ts`: business name, SEO title/description, theme color, phone, after-hours phone, email,
  address, hours. All contact details are placeholders.
- Copy and lists: look for `{/* EDIT: ... */}` and `// EDIT:` comments in `src/site/Site.tsx`
  (services on the key tags, steps, questions), `ProposalForm.tsx` (building types, neighborhoods,
  headaches) and `RepairForm.tsx` (issue types). Each key tag has a `drop` and `tilt` you can adjust.
- The owner-quote block in the questions section is a dashed placeholder. Only put a real quote there,
  with permission.
- Photo slots: `owner-meeting.webp` (how it starts), `green-stairwell.webp` (beside the proposal form,
  arched crop), `super-at-work.webp` (tenant desk, desktop only). Swap files in `public/images/` with the
  same names.

## Setup in AI Studio

- **AI Studio Cloud must be enabled** and the migration `supabase/migrations/*_leads.sql` applied.
  Without Cloud the site still works in demo mode (requests are kept in the visitor's browser).
- **`STAFF_PASSCODE`** secret: gates `/dashboard`. Set it before going live.
- Optional **`HIGHLEVEL_PIT`** + **`HIGHLEVEL_LOCATION_ID`**: each request is forwarded to HighLevel as a
  contact with a note.
- **Photos:** run `node scripts/fetch-images.mjs` once to download the generated photos listed in
  `src/lib/photo-sources.ts` into `public/images/`. They were not downloaded when this template was built
  (the build machine could not reach the image host), so until you run it the site loads them from the
  generated links, which expire 30 days after Dec 13 2026.
- Static preview: `npx vite build --config preview/vite.config.ts` → `preview-dist/`
  (dashboard at `#/dashboard` there; at `/dashboard` in the real app).

## Photo briefs (exact prompts, gpt-image, quality high, webp)

**owner-meeting.webp** (1536×1024)
> Editorial documentary photograph: two women at a pale oak kitchen table in a sunlit Brooklyn apartment reviewing a printed architectural floor plan together. One, a property manager in a bottle-green knit sweater, points at the plan with a pencil; the other, a building owner in her fifties with natural gray-streaked hair and a cream cardigan, listens with a cup of tea. A small ring of brass keys and a closed notebook rest on the table. Soft north window light, muted palette of pale stone, bottle green, warm brass and white. 35mm lens, shallow depth of field, real skin texture and small imperfections, calm and unposed. Horizontal composition. No text legible on the plan, no logos, no signage.

**green-stairwell.webp** (1024×1536)
> Editorial interior photograph of a clean, well-kept stairwell in a Brooklyn walk-up apartment building: worn wooden banister with a turned newel post, walls painted a deep bottle green below a pale stone-white upper half, a brass light fixture glowing softly, black-and-white hexagon tile on the landing floor, a potted fern by a tall window with morning light falling down the steps. Quiet, orderly, cared for. Vertical composition, 28mm lens, natural color, realistic photographic detail and slight film grain. No people, no text, no signage, no apartment numbers, no logos.

**super-at-work.webp** (1536×1024)
> Editorial photograph of a woman building superintendent in her thirties, seen from the side and slightly behind, checking a radiator valve in a bright empty Brooklyn apartment with tall windows, white walls and wide oak floorboards. She wears a bottle-green work jacket and holds a small flashlight; a canvas tool bag sits on the floor. Soft daylight, calm and competent mood, muted palette of stone white, bottle green and brass. 35mm lens, realistic photographic detail, natural imperfections, horizontal composition with open wall space on the right. Face not the focus. No text, no logos, no brand marks.

## Fonts (self-hosted, SIL Open Font License 1.1)

- **Literata** variable, roman and italic (display) — `public/fonts/literata-license.txt`
- **Familjen Grotesk** variable (text) — `public/fonts/familjen-grotesk-license.txt`

Both come from Fontsource (latin subset only) and are free for commercial use.
