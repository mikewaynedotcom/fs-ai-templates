# Larkspur Auto Care · auto repair template

A website and staff dashboard for a neighborhood auto repair and maintenance shop in Brooklyn.
"Larkspur Auto Care" is a placeholder name. Every phone number, address, email and price on the
site is a placeholder too.

It is a working AI Studio project (TanStack Start + React 19 + Vite).

- `/` is the public site: one long page with anchor sections.
- `/dashboard` is the staff dashboard (gated by a passcode once Cloud is on).

## The look: a repair-order ticket

- **Type:** Archivo, set expanded (125% width) and heavy for headings, normal width for running text.
  Courier Prime for the repair-order form, ticket numbers and notes.
- **Palette:** cobalt `#2547A8`, warm white `#F5F3EE`, tire black `#151515`, oil gray `#8A8C8E`,
  signal orange `#E8622C` (tiny accents only: the stamp, the dot, the circle on the tire photo).
- **Layout:** printed-form rules in cobalt, numbered form boxes, perforated ticket edges, and a
  carbon-copy offset behind the big headings (the same words printed again in faint cobalt).
- **Signature detail:** the request form is a carbon-copy repair order sitting on a second sheet.
  After it is sent, it turns into the customer copy: the answers print in cobalt "carbon" type and
  a RECEIVED stamp lands on it with the date, time and a ticket number derived from the saved id.

## The request flow (after hours)

A driver fills in the repair order at night:

1. Vehicle: year, make, model, mileage
2. Services needed (tick boxes): oil change, brakes, check engine light, tires, AC / heat,
   inspection, strange noise, other (asks for a few words)
3. Symptoms, in their own words
4. Drop-off plan: leave car and key overnight, wait at the shop, or pick a time
5. Preferred day (the next open days, Sunday skipped)
6. Contact: name, plus phone or email

The form validates in place (with an error summary that jumps to each box), then calls
`submitLead({ kind: "service-request", pipeline: "service", ... })` with
`details: { year, make, model, mileage, services, symptoms, dropOff, preferredDay }`.
The success state is the stamped customer copy with the ticket number.

## The dashboard

- **One big number:** requests that came in since the shop closed (closing hour is
  `closingHour` in `src/brand.ts`, default 6 pm).
- **Quiet row:** how many are Called, Appointment set, Estimate sent, In the shop.
- **Call back this morning** (front and center): every New request plus anyone with a follow-up
  due today, oldest first, printed like ticket stubs.
- **All requests:** tabs for Open, each status, and All.
- **Drawer:** the vehicle line ruled like the top of a repair order, the services ticked, the
  symptoms on lined paper, drop-off and preferred day, tap-to-call phone and email, status steps
  (New → Called → Appointment set → Estimate sent → In the shop → Done), a follow-up date, and an
  estimate note (saved to `notes`).
- In demo mode it shows 10 invented sample requests with a "Sample data" label and "Reset samples".
- When Cloud is on and `STAFF_PASSCODE` is set, it opens on a passcode screen (with a show-passcode eye).

## Rebrand

| What | Where |
| --- | --- |
| Colors and fonts | `src/site/theme.css` (every color and font is a CSS variable at the top) |
| Name, phone, email, address, hours, call-back time, closing hour | `src/brand.ts` |
| Copy, checklist, drop-off steps, pricing placeholder | `src/site/Site.tsx` (look for `EDIT:` comments) |
| Service list, drop-off options, drop-off times | `src/site/order.ts` (site and dashboard both read it) |
| Dashboard statuses | `STATUSES` in `src/dashboard/Dashboard.tsx` |
| Sample rows | `src/dashboard/sample.ts` |
| Photos | `public/images/` (slots: `bay-hero.webp` 3:2, `tread-check.webp` square, `key-drop.webp` portrait) |

The pricing section and the customer quote are dashed placeholder blocks on purpose. Fill them with
your real fees and a real customer's words (with permission). Do not invent reviews or numbers.

## Environment and secrets

- **AI Studio Cloud** must be enabled, and `supabase/migrations/*_leads.sql` applied, so requests are
  saved to the `leads` table. Without Cloud the site still works in demo mode (requests stay in that
  browser's local storage).
- **`STAFF_PASSCODE`** (secret): gates `/dashboard`.
- **`HIGHLEVEL_PIT`** + **`HIGHLEVEL_LOCATION_ID`** (optional secrets): each request is also sent to
  HighLevel as a contact, with the vehicle, services, symptoms and drop-off plan in a note.
- **Photos:** `node scripts/fetch-images.mjs` downloads every photo listed in
  `src/lib/photo-sources.ts` into `public/images/` (files already there are skipped). The three
  photos are already in `public/images/`; the generated links expire after 30 days.

## Checks

```
npx tsc --noEmit
npx vite build
npx vite build --config preview/vite.config.ts   # static preview in preview-dist/, dashboard at #/dashboard
```

## Photo briefs

Generated with gpt-image (quality high, webp). Re-shoot with the same prompts.

**bay-hero.webp (1536x1024)**
> Editorial documentary photograph inside a clean, bright independent auto repair bay in Brooklyn. A silver mid-size sedan raised on a two-post lift on the right two-thirds of the frame. In the lower left foreground, a woman technician in her late 30s, Black, hair tied back, wearing a cobalt blue work shirt with rolled sleeves and dark work pants, looking down at a tablet in her hands, calm and focused, not posing, not smiling at camera. Walls painted warm off-white, cobalt blue tool cabinets, a coiled black air hose, a few small signal-orange details (a safety tag, a rag). Natural daylight from an open roll-up door on the left, soft shadows, real grease marks on the concrete floor, imperfect real styling. Leave calm negative space in the upper left. 35mm lens, shallow depth, true colors, no text, no logos, no signage, no brand names, no readable screen content.

**tread-check.webp (1024x1024)**
> Close-up editorial photograph of a pair of hands checking tire tread depth with a small metal tread depth gauge pressed into the groove of a black car tire. The hands belong to a woman technician, short unpainted nails, a little grime on the fingertips, cuff of a cobalt blue work shirt visible. Shallow depth of field, tread texture sharp, background softly blurred warm off-white garage wall. Natural side light, real tactile detail, slight dust on the rubber. No text, no logos, no brand names, no readable markings on the tire sidewall.

**key-drop.webp (1024x1536)**
> Editorial photograph of a tidy front counter at a small neighborhood auto repair shop, early morning before opening. A warm off-white painted wall with a simple steel key drop box mounted on it (a slot, no writing), beside it a small pegboard with a few car keys hanging on hooks, each with a plain paper tag (blank, no writing). A worn butcher-block counter in front with a cobalt blue clipboard holding blank carbon-copy forms, a pen, a coffee mug. Soft daylight from a window on the right, quiet and orderly, a hint of a signal-orange detail. Vertical composition with negative space at top. No text, no readable writing, no logos, no signage, no brand names.

## Font licenses

Both fonts are self-hosted from `public/fonts/` under the SIL Open Font License 1.1
(free for commercial use, including on client sites):

- Archivo (variable, weight and width axes): `public/fonts/archivo-license.txt`
- Courier Prime: `public/fonts/courier-prime-license.txt`
