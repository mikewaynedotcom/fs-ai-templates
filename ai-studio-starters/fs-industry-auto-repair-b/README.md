# Ridge Street Garage · auto repair template

A website and staff dashboard for a neighborhood auto repair and maintenance shop in Brooklyn.
"Ridge Street Garage" is a placeholder name. Every phone number, address and email on the site is a
placeholder too, and the service board deliberately shows no prices.

It is a working AI Studio project (TanStack Start + React 19 + Vite).

- `/` is the public site: one long page with anchor sections.
- `/dashboard` is the staff dashboard, "the service desk" (gated by a passcode once Cloud is on).

## The look: vintage enamel garage signage

- **Type:** Big Shoulders Display (variable, set heavy and uppercase) for headings, plates, the board
  and the gauge numerals. Barlow for running text, labels and the form.
- **Palette:** oil blue `#1F3A5F`, cream `#F5EEDC` page, signal orange `#E2602A` (the needle, board
  leaders, button lips, small accents), graphite `#2A2A2A` text. Orange is never used for small text
  on its own; a darker `--signal-text` (`#A8431A`) covers that.
- **Layout:** asymmetric two-column sections that change sides as you scroll, a painted hours strip
  under the hero, a cream-2 band for the service board, an oil-blue band for drop-off, a graphite footer.
- **Signature detail:**
  - Every section header is a porcelain-enamel sign plate (`src/site/Plate.tsx`): rounded corners, an
    inset border line, two screw heads and one quiet highlight across the top. Three tones: oil, cream, signal.
  - The hero has a drawn SVG gauge dial (`src/site/GaugeDial.tsx`). Its face is the 24-hour day: the
    oil-blue band is today's open hours (from `SCHEDULE` in `src/brand.ts`), the thin orange band is after
    hours, and the needle points at the visitor's local time. Under it a plain line says "Open now, until
    6 pm" or "Closed now. We open tomorrow at 8 am".
  - The services sit on a painted price board with dotted orange leaders. Each line says "Ask for a quote".

## The request flow (after hours)

A driver sends a service request at night:

1. The car: year, make, model, mileage
2. What it needs (tags): oil change, brakes, check engine light, tires, AC / heat, inspection,
   strange noise, other (asks for a few words)
3. What you're noticing, in their own words
4. Getting it here: leave car and key overnight, wait at the shop, or pick a drop-off time
5. Best day (the next open days, Sunday skipped)
6. How to reach you: name, plus phone or email

The form validates in place (with an error summary that jumps to each answer), then calls
`submitLead({ kind: "service-request", pipeline: "service", ... })` with
`details: { year, make, model, mileage, services, symptoms, dropOff, preferredDay }`.
The success state is an enamel "Request received" plate with a request number and a summary.

## The dashboard

- **One big number** on a round enamel badge: requests that came in after hours (since `closingHour`
  in `src/brand.ts`, default 6 pm). Beside it, quiet counts for Called, Appointment set, Estimate sent,
  In the shop.
- **Call back this morning** (left column): every New request plus anyone with a follow-up due today,
  oldest first. New ones carry an orange edge.
- **Appointments set** and **Estimates out** (right column): who is booked and whose estimate is waiting
  on an answer, with their follow-up date.
- **All requests:** tabs for Open, each status, and All.
- **Drawer:** the car on an enamel plate, what it needs, the driver's own words, drop-off and best day,
  tap-to-call phone and email, status steps (New → Called → Appointment set → Estimate sent →
  In the shop → Done), a follow-up date, and an estimate note (saved to `notes`).
- In demo mode it shows 10 invented sample requests with a "Sample data" label and "Reset samples".
- When Cloud is on and `STAFF_PASSCODE` is set, it opens on a split passcode screen (brand panel and
  form, with a show-passcode eye).

## Rebrand

| What | Where |
| --- | --- |
| Colors and fonts | `src/site/theme.css` (every color and font is a CSS variable at the top) |
| Name, phone, email, address, hours text, call-back time, closing hour | `src/brand.ts` |
| Opening hours for the gauge and the hours strip | `SCHEDULE` in `src/brand.ts` |
| Copy, board lines, how-we-work list, drop-off steps | `src/site/Site.tsx` (look for `EDIT:` comments) |
| Service list, drop-off options, drop-off times | `src/site/order.ts` (site and dashboard both read it) |
| Dashboard statuses | `STATUSES` in `src/dashboard/Dashboard.tsx` |
| Sample rows | `src/dashboard/sample.ts` |
| Photos | `public/images/` (slots: `door-dusk.webp` 2:3, `under-hood.webp` 3:2, `dipstick.webp` square) |

The price note under the board and the customer quote are dashed placeholder blocks on purpose. Fill
them with your real fees and a real customer's words (with permission). Do not invent reviews or numbers.

## Environment and secrets

- **AI Studio Cloud** must be enabled, and `supabase/migrations/*_leads.sql` applied, so requests are
  saved to the `leads` table. Without Cloud the site still works in demo mode (requests stay in that
  browser's local storage).
- **`STAFF_PASSCODE`** (secret): gates `/dashboard`.
- **`HIGHLEVEL_PIT`** + **`HIGHLEVEL_LOCATION_ID`** (optional secrets): each request is also sent to
  HighLevel as a contact, with the car, services, symptoms and drop-off plan in a note.
- **Photos:** run `node scripts/fetch-images.mjs` once to download every photo listed in
  `src/lib/photo-sources.ts` into `public/images/`. Until then the site loads each photo from its
  generated link (`src/lib/Photo.tsx` falls back automatically). Those links expire after 30 days,
  so run the script soon.

## Checks

```
npx tsc --noEmit
npx vite build
npx vite build --config preview/vite.config.ts   # static preview in preview-dist/, dashboard at #/dashboard
```

## Photo briefs

Generated with gpt-image (quality high, webp). Re-shoot with the same prompts.

**door-dusk.webp (1024x1536)**
> Editorial documentary photograph of a small independent auto repair garage in Brooklyn at dusk, seen from the sidewalk. A painted brick facade in deep oil blue, a half-raised roll-up steel door with warm light glowing inside, a clean compact hatchback parked inside on a lift. Cream-painted interior walls, a tidy rolling tool cart, a small signal-orange detail (a safety cone by the door). Blue-hour sky, wet pavement with soft reflections, quiet and welcoming, no people. Vertical composition with calm negative space at top. 35mm lens, natural color, real materials, slight film grain. No text, no letters, no signage, no logos, no brand names, no license plates.

**under-hood.webp (1536x1024)**
> Editorial documentary photograph inside a bright, clean neighborhood auto repair shop. A woman technician in her 40s, South Asian, hair in a low bun, wearing a deep navy-blue work jacket, stands beside an open car hood explaining something to a woman customer in her 30s wearing a camel coat and holding her car keys. Both relaxed, mid-conversation, natural expressions, not looking at camera. Cream-painted walls, oil-blue tool cabinets, warm daylight from a big open bay door on the left, real grease marks on a sealed concrete floor, one small signal-orange shop rag. Respectful, welcoming, professional. 35mm lens, shallow depth, true colors. No text, no logos, no signage, no brand names, no readable labels.

**dipstick.webp (1024x1024)**
> Close-up editorial still life photograph of a woman's hand pulling an engine oil dipstick from a clean engine bay, a drop of amber oil at the tip, a folded cream cotton rag in her other hand. Cuff of a deep navy-blue work jacket visible, short unpainted nails. Shallow depth of field, metal and rubber engine parts softly blurred behind, warm natural side light, real tactile detail. Muted palette of oil blue, cream and graphite with one small signal-orange cap in the background. No text, no logos, no brand names, no readable markings.

## Font licenses

Both fonts are self-hosted from `public/fonts/` under the SIL Open Font License 1.1
(free for commercial use, including on client sites):

- Big Shoulders Display (variable weight): `public/fonts/big-shoulders-display-license.txt`
- Barlow (400, 400 italic, 500, 600): `public/fonts/barlow-license.txt`
