# Halsey Row Property Co. — property management template (Brooklyn)

A one-page website and a staff dashboard for a property management company that looks after
brownstones and small walk-ups. Built on the AI Studio scaffold (TanStack Start + React 19 + Vite).

- **Website** (`/`): `src/site/` — the page reads like a building. A cornice caps the page, each
  section is a "floor" marked with an oversized stoop number (01, 02 …), floors are divided by an
  iron-railing line, and the tenant section sits at the "garden level" at the bottom.
  The hero headline sits beside a hand-built SVG line drawing of a brownstone facade.
- **Dashboard** (`/dashboard`): `src/dashboard/` — two separate lists with a switch at the top:
  **Owner pipeline** and **Tenant requests**. The two are never mixed.

## The two request flows

1. **Owners: management proposal request** (`src/site/ProposalForm.tsx`, floor 03). Three steps:
   the building (type, number of units, neighborhood, self-managed or switching) → main headaches
   (checkboxes plus an optional note) → contact details → success screen explaining what happens next.
   Calls `submitLead({ kind: "proposal", pipeline: "owners", status: "new", details: { buildingType,
   units, neighborhood, management, headaches, reachBy } })`.
2. **Tenants: repair request** (`src/site/RepairForm.tsx`, garden level). Building address, apartment,
   issue type, urgency (Emergency / Soon / Routine), description, up to 3 photos (shrunk in the browser
   with `filesToDataUrls` from `@/lib/photos`), name and phone, entry permission.
   Calls `submitLead({ kind: "repair", pipeline: "tenants", status: "open", photos, details: { address,
   unit, issue, urgency, entryPermission } })`. Emergencies are told to also call the after-hours line.

Both forms validate inline (labels on every field, errors announced and focused) and show a success state.

## The dashboard

- **Owner pipeline.** Big number: proposals sent and waiting on an answer. Quiet row: new,
  walkthrough booked, signed, lost. "Needs action today" lists new requests and follow-ups due today
  or overdue. Board columns: New → Walkthrough booked → Proposal sent → Signed / Lost, with status tabs.
- **Tenant requests.** Big number: repair requests still open. Queue: Open → Scheduled → Done,
  emergencies always on top and flagged in red.
- Click any row for the drawer: contact links, every answer from the form, photos, status, follow-up
  date and notes (`update(id, { status, follow_up_at, notes })`).
- In demo mode a "Sample data" label and "Reset samples" link appear. Sample rows live in
  `src/dashboard/sample.ts` (invented names; replace or delete freely).
- When `STAFF_PASSCODE` is set, the dashboard opens on a passcode screen (with a show-passcode eye).

## Rebranding

- `src/site/theme.css`: every color and font as CSS variables (shared by site and dashboard).
  Palette: brownstone `#6B3A2A`, limestone `#E9E2D3`, iron black `#1C1B19`, ivy green `#4F6A3C`,
  warm white `#FAF7F1`.
- `src/brand.ts`: business name, SEO title/description, theme color, phone, after-hours phone, email,
  address, hours. All contact details are placeholders.
- Copy and lists: look for `{/* EDIT: ... */}` and `// EDIT:` comments in `src/site/Site.tsx`,
  `ProposalForm.tsx` (building types, neighborhoods, headaches) and `RepairForm.tsx` (issue types).
- The owner-quote block in floor 04 is a dashed placeholder. Only put a real quote there, with permission.
- Photo slots: `brownstone-row.webp` (wide band under the hero), `keys-at-door.webp` (floor 01),
  `empty-apartment.webp` (floor 03). Swap files in `public/images/` with the same names.

## Setup in AI Studio

- **AI Studio Cloud must be enabled** and the migration `supabase/migrations/*_leads.sql` applied.
  Without Cloud the site still works in demo mode (requests are kept in the visitor's browser).
- **`STAFF_PASSCODE`** secret: gates `/dashboard`. Set it before going live.
- Optional **`HIGHLEVEL_PIT`** + **`HIGHLEVEL_LOCATION_ID`**: each request is forwarded to HighLevel as a
  contact with a note.
- `node scripts/fetch-images.mjs` downloads the generated photos listed in `src/lib/photo-sources.ts`
  into `public/images/` (they are already included; the generated links expire after 30 days).
- Static preview: `npx vite build --config preview/vite.config.ts` → `preview-dist/`
  (dashboard at `#/dashboard` there; at `/dashboard` in the real app).

## Photo briefs (exact prompts, gpt-image, quality high, webp)

**brownstone-row.webp** (1536×1024)
> Editorial documentary photograph: a row of classic Brooklyn brownstone townhouses with high stone stoops and black wrought-iron railings on a quiet tree-lined residential street in soft early morning light. Warm brownstone facades in deep reddish-brown, limestone-colored window trim, ivy climbing one facade, young street trees with fresh green leaves casting dappled shadows, a few potted plants on the stoops, slightly uneven sidewalk slabs. Shot at eye level from across the street with a 35mm lens, natural color, gentle haze, realistic photographic detail and imperfections. Calm open sky in the upper third for negative space. No people, no cars in focus. No signage, no text, no readable house numbers, no logos, no recognizable landmarks.

**keys-at-door.webp** (1024×1536)
> Close-up editorial photograph of a woman property manager's hands holding a small ring of brass and steel keys in front of a heavy dark-stained wooden brownstone front door with an old brass doorknob and a weathered iron gate partially visible. She wears a warm rust-brown wool coat sleeve and a simple thin gold ring; natural, unmanicured hands mid-motion, about to unlock the door. Soft morning daylight from the side, shallow depth of field, real texture in the wood grain and worn brass, muted palette of brownstone brown, limestone cream, iron black and a hint of ivy green leaves at the edge of frame. Vertical composition with calm space above. Photographic realism, slight film grain. No text, no house numbers, no logos, no face visible.

**empty-apartment.webp** (1536×1024)
> Editorial interior photograph of a freshly painted, empty Brooklyn brownstone apartment: warm limestone-white walls, tall original sash windows with deep wooden sills, sunlight falling across worn honey-colored oak floorboards in long window-shaped patches, a decorative marble fireplace mantel painted white, original crown molding. Completely empty except for a folded drop cloth and a small paint tray in one corner and a potted green plant on the windowsill. Quiet, airy, natural daylight, realistic photographic detail and small imperfections, 28mm lens at chest height, horizontal composition with open wall space on the left. No people, no text, no logos, no artwork on walls.

## Fonts (self-hosted, SIL Open Font License 1.1)

- **Young Serif** (display) — `public/fonts/young-serif-license.txt`
- **Hanken Grotesk** variable (text) — `public/fonts/hanken-grotesk-license.txt`
- **Caveat** (handwritten annotations only) — `public/fonts/caveat-license.txt`

All three come from Fontsource (latin subset only) and are free for commercial use.
