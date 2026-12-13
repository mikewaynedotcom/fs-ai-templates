# Bramble & Co. Insurance Agency — website + callback desk template

A working AI Studio template (TanStack Start + React 19 + Vite) for an independent
insurance agency or brokerage in Brooklyn. "Bramble & Co. Insurance Agency" is a
placeholder name. Every phone number, email and address is a placeholder too.

The design direction is **policy document**: the site is set like a well-made policy.
Sections are numbered clauses (1, 2.1, 2.2…), there is a schedule-of-coverage table,
a document header band, generous margins and a page-style folio at the foot of every
section ("Page 3 of 5"). The signature detail is the coverage checklist: each coverage a
visitor ticks gets a rubber-stamp check mark and a small round seal-like mark, pressed in
at a slight angle with an ink texture. The seal is decorative only and claims nothing.

## The request flow (public site, `/`)

`src/site/Site.tsx` is one long page:

1. Declarations (hero, with a margin note written over the photo)
2. Terms of a review (four numbered clauses)
3. Schedule of coverage (table)
4. Request (the form)
5. About the agency (with dashed placeholders for a real client quote and carrier list)

The form (`src/site/ReviewForm.tsx`) is a coverage review request for business owners:

- **Page 1, your business:** business type, number of people, the coverage they have
  now (general liability, property, workers' comp, commercial auto, professional
  liability, cyber, or "Not sure", which clears the others), renewal month, biggest worry.
- **Page 2, how to reach you:** name, phone and/or email, best time to call.
- **Receipt:** a success screen with a large seal and a short schedule of what they sent.

It calls `submitLead()` with:

```ts
{
  kind: "coverage-review",
  pipeline: "sales",
  name, email, phone,
  message: worry,
  follow_up_at: /* same day if sent before 3pm on a weekday, else 10am next weekday */,
  details: { businessType, employees, currentCoverage, renewalMonth, worry, bestTime },
}
```

Validation runs on each page; errors are announced and focus moves to the first problem.

## The dashboard (`/dashboard`)

`src/dashboard/Dashboard.tsx` is the agency's callback desk.

- **One big number:** callbacks due today (anything with a follow-up date today or
  earlier, except bound policies), with how many are already past due.
- **Quiet row:** new requests this week, reviews booked.
- **Callbacks:** the main list, sorted by when the next call is due. Filter tabs: Open,
  New, Called, Review booked, Quoted, Bound, Not now, All.
- **Renewal reminders:** every request with a known renewal month, grouped by month for
  the next 12 months. "Schedule reminder" sets the next follow-up 60 days before the
  renewal month (10am) and writes a line in the notes. If that date has passed it offers
  "Remind tomorrow" instead.
- **Drawer:** click any row to see the full request, call or email in one tap, change the
  status (New → Called → Review booked → Quoted → Bound / Not now), set the next
  follow-up and keep notes.
- In demo mode it shows a "Sample data" label and a "Reset samples" button. The sample
  rows live in `src/dashboard/sample.ts`.
- When a staff passcode is set, a calm passcode screen appears first (with a show/hide
  eye on the field).

## Rebranding

- **Colors and fonts:** `src/site/theme.css`. Every color and font for the site and the
  dashboard is a CSS variable at the top of that one file.
  Palette: aubergine `#3B1F33`, buttercream `#F7EBC9`, paper `#FFFDF7`, moss `#5D6B3A`,
  ink `#1D1A1C`.
- **Name, contact details, SEO text:** `src/brand.ts`. The seal's ring text uses
  `BRAND.shortName`.
- **Coverage lines, staff sizes, call windows, statuses:** `src/site/coverage.ts`
  (shared by the form and the dashboard).
- **Copy:** search for `EDIT:` comments in `src/site/Site.tsx`. Replace the dashed
  placeholders (client quote, appointed carriers, agency license number) with real
  material only. Do not invent reviews, ratings or numbers.
- **Photos:** three slots, all rendered with `<Photo name="…" />`:
  `hero-bakery.webp` (portrait, 1024×1536), `agent-desk.webp` (landscape, 1536×1024),
  `coffee-review.webp` (square, 1024×1024). Drop a new file with the same name into
  `public/images/` to replace one. The margin note over the hero photo is in
  `Site.tsx` (`.bc-note`).

## Setup, environment and secrets

- **AI Studio Cloud** must be enabled and the migration in
  `supabase/migrations/*_leads.sql` applied. Until then the site runs in demo mode:
  requests are kept in the visitor's browser and the dashboard shows sample rows.
- **`STAFF_PASSCODE`** (secret) gates `/dashboard`. Set it before going live.
- **`HIGHLEVEL_PIT` + `HIGHLEVEL_LOCATION_ID`** (optional secrets) forward each request
  to HighLevel as a contact with a note.
- **Photos:** `node scripts/fetch-images.mjs` downloads every generated photo listed in
  `src/lib/photo-sources.ts` into `public/images/`. The three photos are already
  committed there; the script only fetches missing files. Generated links expire after
  30 days.
- Checks: `npx tsc --noEmit`, `npx vite build`, and
  `npx vite build --config preview/vite.config.ts` for a static preview in
  `preview-dist/` (dashboard at `#/dashboard` in the preview, `/dashboard` in the app).

## Photo briefs

Generated with gpt-image (quality high, webp). Re-shoot with the same prompts:

**hero-bakery.webp** (1024×1536)
> Editorial documentary photograph, natural light. A Black woman in her late 30s, owner of a small neighborhood bakery in Brooklyn, arranging round sourdough loaves and baguettes on wooden shelves in her shop at dawn. Soft early-morning window light, warm buttercream and cream tones, flour dust on a deep aubergine-plum linen apron, a small moss-green potted herb on the counter, worn wood, imperfect real styling. She is focused on the bread, candid, not smiling at camera. Shot on 50mm, shallow depth of field, fine film grain. Vertical composition with calm negative space at the top. No signage, no text, no logos, no brand names, no chalkboards with writing.

**agent-desk.webp** (1536×1024)
> Editorial still-life photograph, natural window light from the left. An insurance agent's wooden desk seen from a slight high angle: a thick deep aubergine-colored cloth ring binder lying open with blank cream pages (no readable text, pages softly out of focus), a black fountain pen resting across the pages, a small moss-green trailing plant in a terracotta pot, a ceramic cup of tea, a folded pair of reading glasses. Warm buttercream and paper-white tones, quiet and orderly but lived-in, imperfect real styling. Landscape composition with calm negative space on the right side. Shallow depth of field, fine grain. No readable text, no logos, no brand names, no screens.

**coffee-review.webp** (1024×1024)
> Editorial documentary photograph, soft natural daylight. Two women talking over coffee at a small round wooden table in a calm, small office with plaster walls painted warm cream: one a Latina woman in her 50s wearing a moss-green cardigan, listening and taking a note on a plain notepad; the other a South Asian woman in her 40s, a small business owner, speaking with her hands, mid-conversation. Ceramic mugs, a plant, a window with soft light. Candid, unposed, no stock smiles, relaxed shoulders. Palette of buttercream, paper white, moss green and a touch of deep plum. Square composition, shallow depth of field, fine film grain. No text, no logos, no signage, no screens.

## Fonts and licenses

Self-hosted from `public/fonts/` (from Fontsource):

- **Spectral** (display and long text), weights 300, 400, 400 italic, 500, 600.
  SIL Open Font License 1.1, see `public/fonts/spectral-license.txt`.
- **Albert Sans** (UI and labels), variable weight. SIL Open Font License 1.1, see
  `public/fonts/albert-sans-license.txt`.
