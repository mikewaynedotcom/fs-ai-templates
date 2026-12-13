# Ashby Reyes Law — law firm template (Brooklyn)

A working AI Studio project (TanStack Start + React 19 + Vite) for a small neighborhood law office.
The public site reads like fine engraved correspondence: a deep-pressed drawn monogram, letterpress type
that looks pushed into thick paper, hand-torn (deckled) paper edges between sections, practice areas as
correspondence cards in an asymmetric stack, and a wax seal when a request is received. A prospective
client picks a practice area and requests a consultation. Staff work the "Callback docket" at `/dashboard`,
which lists who is still waiting on a call back.

"Ashby Reyes Law" is a placeholder name. Every phone number, address, email, attorney name and
disclaimer on the site is a placeholder to replace.

## The request flow (public site)

The "Write to us" section (`src/site/ConsultForm.tsx`) is a correspondence card with three short pages:

1. **Practice area**: family law, wills and estates, real estate closings, landlord and tenant,
   immigration, small business. Every card in the practice-area stack has a "Write to us about …" button
   that preselects its area and scrolls to the form.
2. **Your matter**: a short description, any upcoming court or closing date (or "No date yet"),
   urgency (this week / within a month / planning ahead), best time to call.
3. **How to reach you**: name, phone and/or email, and a box confirming the visitor understands the
   form does not make them a client.

A notice at the top of the form tells visitors not to send confidential details. On submit it calls
`submitLead({ kind: "consultation", message, details: { practiceArea, deadline, urgency, bestTime } })`.
The confirmation presses a wax seal (drawn SVG, animation off when reduced motion is set) and explains
what happens next, step by step, with the office phone number for deadlines that are days away.

## The dashboard (`/dashboard`)

- **Big number**: callbacks owed (inquiries still in "New inquiry"), with today's date above it.
- One quiet line under it: how many have waited more than 24 hours and the longest wait.
- **The docket**: a numbered list, longest wait first. Columns: number, received, matter (name,
  practice area, message), timing (urgency, any court or closing date with days remaining, best time to
  call) and waiting time. Over 24 hours gets a small gold seal and the word "overdue".
- Status tabs: Callbacks owed, Called back, Consultation booked, Closed, All. A practice-area menu
  filters the list and shows counts.
- Click a row to open the drawer: tap-to-call, the message, details, status
  (New inquiry → Called back → Consultation booked → Retained / Referred out / Not a fit),
  a follow-up date and notes. Saved with `update(id, { status, follow_up_at, notes })`.
- Demo mode shows a "Sample data" label and a "Reset samples" button. The sample rows live in
  `src/dashboard/sample.ts` (invented names and situations).
- When a staff passcode is set, the dashboard shows a passcode screen first (with a show-passcode eye).

## Rebrand it

| What | Where |
| --- | --- |
| Colors and fonts | `src/site/theme.css` (CSS variables at the top) |
| Name, the two monogram initials, phone, email, address, hours, SEO title and description | `src/brand.ts` |
| Monogram, deckled edge, wax seal drawings | `src/site/Ornaments.tsx` |
| Practice areas, their notes, urgency and call-time options | `src/site/practice.ts` (shared by site and dashboard) |
| Headline, opening letter, captions, disclaimers | `src/site/Site.tsx`, search for `EDIT:` |
| Dashboard statuses | `STATUSES` at the top of `src/dashboard/Dashboard.tsx` |
| Photos | `public/images/` (see Photo briefs) |

Palette: ivory `#F6F1E7` page, cotton `#EDE4D3` alternate paper, aubergine `#3B1F35` text and accent,
muted gold `#B08D57` rules and ornaments (small gold text uses the darker `#7A5C2F` for contrast; on
aubergine it uses `#D8C19A`), dove grey `#8C8A86` for hairlines (small grey text uses `#66645F`).

Small caps: the EB Garamond files from Fontsource do not include true small caps, so `.ar-sc` sets
capitals at 74% size with open tracking. If you self-host a full EB Garamond build with the `smcp`
feature, swap that class for `font-variant-caps: all-small-caps`.

Placeholders that a real firm must fill in before launch (all marked on the page with dashed boxes or
`EDIT:` comments): the attorney advertising disclaimer (footer) and the "Attorney advertising" label
(top bar), the form's confidentiality notice, attorney names and bar admissions, languages spoken, the
client quote block ("Add a real client quote here"), and the fee note. Have the responsible attorney
review the disclaimer wording for your state's advertising rules. Do not add reviews, results or awards
that are not real and permitted.

## Setup, env and secrets

- **AI Studio Cloud** must be enabled, and `supabase/migrations/*_leads.sql` applied, for requests
  to be stored. Without Cloud the site runs in demo mode (requests stay in the visitor's browser).
- **`STAFF_PASSCODE`** (secret): gates `/dashboard`. Set it before going live.
- **`HIGHLEVEL_PIT`** + **`HIGHLEVEL_LOCATION_ID`** (optional secrets): each request is also sent to
  HighLevel as a contact with a note.
- **Photos**: run `node scripts/fetch-images.mjs` once to pull every generated photo listed in
  `src/lib/photo-sources.ts` into `public/images/`. Until then `<Photo>` loads the generated original;
  those links expire after 30 days, so run the script soon.
- Static preview: `npx vite build --config preview/vite.config.ts`. The dashboard is at `#/dashboard`
  in the preview and `/dashboard` in the real app.

## Photo briefs

Three images, generated at quality "high", webp.

1. `stationery.webp` (1536x1024), opening letter:
   "Editorial still life photograph of fine letterpress stationery on a pale ivory linen desk surface, seen from above at a slight angle. Thick cotton cards and envelopes with soft deckled torn edges, deeply debossed with a blank embossed border and a small blind-pressed circular emblem, no letters, no text anywhere. One envelope sealed with a deep aubergine wax seal with an abstract pressed pattern (no letters). A muted antique gold fountain pen, a short length of dove grey silk ribbon, a small brass letter opener. Soft raking morning window light from the left that reveals the depth of the impressions in the paper, gentle shadows, quiet and refined. Palette: ivory, warm cream, deep aubergine, muted gold, dove grey. Shot on a medium format camera, shallow depth of field, fine film grain, generous empty ivory space on the right side of the frame. No text, no logos, no letters, no monograms with letters."
2. `writing-hands.webp` (1024x1024), What happens:
   "Close editorial photograph of a woman attorney's hands writing a note with a fountain pen on a heavy ivory correspondence card at a dark walnut desk in a Brooklyn brownstone office. She wears a soft dove grey wool sleeve and a thin gold ring. The card shows only faint illegible ink strokes, absolutely no readable text or letters. Beside it, a small stack of deckle-edged cotton envelopes and a deep aubergine wax seal stick. Soft natural window light from the side, warm and calm, shallow depth of field, slight film grain, 50mm lens, three-quarter overhead angle. Palette: ivory, walnut, aubergine, muted gold, dove grey. Natural, unposed. No logos, no text."
3. `parlor-office.webp` (1024x1536), The office:
   "Editorial interior photograph of the parlor floor of a Brooklyn brownstone used as a quiet law office, no people. Tall arched window with original wooden shutters half open, plaster ceiling medallion, an antique writing desk in dark walnut with a green-shaded brass lamp turned off, two upholstered chairs in deep aubergine velvet facing the desk, a low bookshelf with plain cloth-bound volumes in ivory and plum spines with no readable titles, a vase of dried pale branches. Soft late-morning light, ivory painted walls, warm wood floor with a faded rug. Calm, refined, welcoming. Vertical composition, 35mm lens, fine film grain. No text, no signage, no logos, no readable titles."

Replace these with photos of the real office when you have them; keep the same file names or update
the `name` props in `Site.tsx`.

## Fonts and licenses

Self-hosted from Fontsource, latin subsets, in `public/fonts/`:

- EB Garamond (headlines, body, numerals, small-cap labels), SIL Open Font License 1.1 — `eb-garamond-license.txt`
- Public Sans (form labels, small UI text, dashboard), SIL Open Font License 1.1 — `public-sans-license.txt`

## Files

- `src/site/Site.tsx`, `ConsultForm.tsx`, `Ornaments.tsx`, `practice.ts`, `site.css`, `theme.css`
- `src/dashboard/Dashboard.tsx`, `sample.ts`, `dashboard.css`
- `src/brand.ts`, `src/lib/photo-sources.ts`
