# Saffron & Silk Studio: salon booking template

A website and front-desk dashboard for a salon, barber, nail studio or other personal
care business in Brooklyn. "Saffron & Silk Studio" (hair and nails) is a placeholder name.

The core workflow:

1. A customer taps the link in your Instagram bio and books online.
2. They get a reminder the day before (by text or email, their choice).
3. After the visit, you send them a rebooking link that opens the site with their usual
   service already filled in.

Built on the same AI Studio scaffold as the other FunnelStreams apps
(TanStack Start, React 19, Vite).

## The design

An apothecary label system. DM Serif Display for display type, Karla for text.
Warm blush page, oxblood type and rules, cream labels, with saffron kept to small
highlights (the dot before each section label, the seal, the underline under the headline).

The signature detail is the label:

- **Services sit on shelves as printed labels.** Each one is a scalloped label or a tall
  oval jar label with a small botanical line drawing, the service name, a short note, and a
  ruled box with the time it takes and the starting price. On phones each shelf scrolls
  sideways; on wide screens the labels line up five to a shelf, and the nail photo leans on
  the nail shelf like a framed print.
- **Booking means filling in one appointment label.** The label has four ruled lines
  (Service, With, When, For). The open line expands with its choices; finished lines show
  the answer in italic with a "Change" button. When the booking is saved, the label turns into
  the confirmation with a saffron "Booked" seal and an "Add to calendar" button.
- A small "Directions" label beside it explains the booking, reminder and rebooking steps.
- The rebook section is an oxblood band with a cream refill tag.
- Visit details sit on a "For your visit" back label.

Botanical drawings live in `src/site/Botanical.tsx` (plain SVG strokes in the text color).

## The booking flow (`src/site/Site.tsx`)

1. **Service**: hair and nail services, each with its time and starting price. Any
   "Book this" button on a shelf jumps straight to step 2 with that service chosen.
2. **With**: "First available" plus three example first names (marked as examples).
3. **When**: the next 10 days (closed days are shown but disabled) and a set of start times.
4. **For**: name, mobile number, email, reminder preference (text or email) and
   "How did you find us?".
5. **Confirmation**: the label becomes the confirmation, with **Add to calendar**
   (an `.ics` file built in the browser, with a two-hour alert) and "Book another appointment".

Every booking is saved with `submitLead()`:

```ts
submitLead({
  kind: "booking",
  pipeline: "appointments",
  name, phone, email,
  status: "booked",
  source,
  details: { service, stylist, date, time, reminder, source },
});
```

`date` is `yyyy-mm-dd`, `time` is like `2:30 PM`, `reminder` is `text` or `email`.

### Links that preset the form

| Link | What it does |
| --- | --- |
| `/?src=instagram` or `/?utm_source=instagram` | "How did you find us?" starts on Instagram. Use this in your Instagram bio. |
| `/?rebook=wash-and-go&src=rebook` | The rebooking link. Fills in the service, opens the label at the "With" line, shows "Welcome back" in the Rebook section, and sets the source to "Rebooking link". |

Service ids for `?rebook=` are in `src/site/menu.ts` (for example `silk-press`,
`gel-manicure`). The "Rebook your usual" section also lets a returning customer pick
their usual by hand.

## The dashboard (`/dashboard`, `src/dashboard/Dashboard.tsx`)

Styled as a tidy label ledger: cream ledger sheets with a margin rule, ruled rows and small
notched status tags.

- **Today oval**: appointments today (no-shows not counted), with the next appointment
  beside it and two small tags counting reminders to send for tomorrow and customers due
  for a rebooking link.
- **Today's appointments**: a ledger of today's bookings by time, with one-tap actions:
  Mark reminder sent, Mark visited, No-show, Copy rebooking link.
- **Due for a rebooking link**: everyone marked Visited with no next booking.
  "Copy rebooking link" builds `origin + /?rebook=<service>&src=rebook` and copies it;
  then "Mark link sent".
- **Reminders for tomorrow**: tomorrow's bookings still waiting for their reminder.
- **All bookings**: index tabs by status over a ledger sheet.
- **Drawer**: click any name to change the status, set a follow-up date, write notes
  (formulas, preferences) and copy the rebooking link.

Statuses: Booked → Reminder sent → Visited → Rebook link sent → Rebooked, or No-show.

Without AI Studio Cloud the dashboard runs in demo mode with 12 sample bookings
(`src/dashboard/sample.ts`), a "Sample data" label and a "Reset samples" button.
The public site links to the dashboard only through a small "Staff" link in the footer.
In the static preview the dashboard is at `#/dashboard`.

## Rebranding

| What | Where |
| --- | --- |
| Colors and fonts | `src/site/theme.css` (every color and font is a variable at the top; the site and dashboard both read it) |
| Name, title, description, phone, email, address, hours, Instagram | `src/brand.ts` |
| Services, prices, durations, stylists, closed days, time slots, "How did you find us?" options | `src/site/menu.ts` |
| Botanical drawings on the labels | `src/site/Botanical.tsx` |
| Page copy | `src/site/Site.tsx` (look for `EDIT:` comments) |
| Wordmark | "Saffron & Silk" in `Site.tsx` and `Dashboard.tsx` |
| Photos | `public/images/` (see Photo slots below) |
| Favicon | `public/favicon.svg` |

Prices are written as `from $__` on purpose. Put in your real starting prices.
The visit section has a dashed box that reads "Add a real client quote here". Replace it
with a real quote (with the client's permission) or delete it. Do not invent reviews.

### Photo slots

| File | Size | Where |
| --- | --- | --- |
| `apothecary-shelf.webp` | 1536×1024 landscape | Opening section, right, under the oval house label |
| `manicure-table.webp` | 1024×1024 square | Leaning on the nail shelf |
| `twists-portrait.webp` | 1024×1536 portrait | Rebook band, left |

To use your own photos, drop files with the same names into `public/images/`, or change
the `name` on each `<Photo>` in `Site.tsx`. Write new alt text for each.

## Setup and secrets

1. **AI Studio Cloud** must be enabled, and the migration
   `supabase/migrations/20261213220000_leads.sql` applied. Until then the site works in
   demo mode and saves bookings in the visitor's browser only.
2. **`STAFF_PASSCODE`** secret: gates `/dashboard`. Staff see a passcode screen first.
3. **Optional HighLevel**: set `HIGHLEVEL_PIT` (private integration token) and
   `HIGHLEVEL_LOCATION_ID` to forward each booking to HighLevel as a contact with a note.
   Use your HighLevel workflows to send the reminder text and the rebooking link.
4. **Photos**: run `node scripts/fetch-images.mjs` to pull the generated photos listed in
   `src/lib/photo-sources.ts` into `public/images/` (it skips any file already there).
   **Do this once before you publish.** The photo files are not committed yet, because the
   build machine could not reach the image host. Until they are saved, `<Photo>` falls back
   to the generated links, which stop working 30 days after Dec 13 2026.

Checks:

```
npx tsc --noEmit
npx vite build
npx vite build --config preview/vite.config.ts   # static preview in preview-dist/
```

## Photo briefs

Each photo was generated once (gpt-image, quality high, webp). To re-shoot, use the same
prompt and size.

**apothecary-shelf.webp** (1536×1024)

> Editorial still-life photograph, landscape. A shallow wooden apothecary shelf in a small Brooklyn hair salon, morning window light from the right. On it: unlabeled amber and clear glass bottles with cork and dropper tops, a small stoneware jar of hair butter with no label, a wide-tooth wooden comb, a bundle of dried strawflowers and saffron-colored marigold heads, a folded blush linen towel, a small brass dish holding hair pins. Wall behind is warm blush plaster with soft shadows. A woman's hand (deep brown skin, natural short nails painted deep oxblood) reaches in from the left to pick up one dropper bottle. Palette: warm blush, oxblood, saffron gold, cream. Real materials, slight dust, imperfect styling, shallow depth of field, film grain, Kodak Portra tones, quiet magazine feel. Calm negative space on the upper left. No text, no labels, no logos, no brand names.

**twists-portrait.webp** (1024×1536)

> Editorial portrait photograph, vertical. Inside a small warm Brooklyn salon, a stylist (a woman in her thirties, medium brown skin, hair tied back, cream linen apron) carefully finishes neat two-strand twists on a seated client, a Black woman in her twenties with a calm expression, seen in three-quarter view. Soft daylight from a tall window on the left, blush plaster wall, a hint of an oxblood velvet chair and a wooden shelf with unlabeled amber glass bottles out of focus behind. Real hair texture, real skin texture, gentle shadows, shallow depth of field, film grain, muted warm palette of blush, oxblood, saffron and cream, candid and unposed, magazine documentary feel. No text, no logos, no signage, no brand names.

**manicure-table.webp** (1024×1024)

> Editorial overhead close-up photograph, square. A manicure table in a small salon: a client's two hands (light brown skin) resting on a folded cream linen cloth, nails freshly finished in a glossy saffron-mustard color on one hand and deep oxblood on the other hand's ring finger accent. Around them: a small unlabeled glass polish bottle, an orange-wood cuticle stick, a ceramic dish of warm water with a few dried rose petals, a sprig of dried lavender. Soft natural window light, gentle shadow, real skin texture with tiny imperfections, blush and cream surfaces, film grain, quiet still-life feel. Leave negative space at the top of the frame. No text, no labels, no logos, no brand names.

## Font licenses

Both fonts are self-hosted from `public/fonts/` under the SIL Open Font License 1.1,
free for commercial use. License texts: `public/fonts/dm-serif-display-license.txt` and
`public/fonts/karla-license.txt`. Files came from the Fontsource npm packages
(`@fontsource/dm-serif-display`, `@fontsource-variable/karla`).
