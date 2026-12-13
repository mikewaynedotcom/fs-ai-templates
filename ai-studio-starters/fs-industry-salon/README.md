# Studio Oriel: salon booking template

A website and front-desk dashboard for a salon, barber, nail studio or other personal
care business in Brooklyn. "Studio Oriel" (hair and nails) is a placeholder name.

The core workflow:

1. A customer taps the link in your Instagram bio and books online.
2. They get a reminder the day before (by text or email, their choice).
3. After the visit, you send them a rebooking link that opens the site with their usual
   service already picked.

Built on the same AI Studio scaffold as the other FunnelStreams apps
(TanStack Start, React 19, Vite).

## The design

A fashion magazine spread. Cormorant for display (big italics for service names),
Jost for text. Oxblood, champagne, blush and near-black, with antique gold hairlines.
Oversized italic headlines overlap the photo edges, a running line of text sits up the
left edge of the page like a magazine folio, and the service menu reads like a printed
price list with dotted leaders.

The signature detail is the appointment card: a cream card with a gold double hairline
and small caps that fills in live as the visitor chooses, then becomes the confirmation
(with a "Booked" stamp and an "Add to calendar" button).

## The booking flow (`src/site/Site.tsx`)

1. **Service**: hair and nail services from the price list. Any "Book" link on the price
   list jumps straight to step 2 with that service chosen.
2. **Stylist**: "First available" plus three example first names (marked as examples).
3. **Day and time**: the next 10 days (closed days are shown but disabled) and a set of
   start times.
4. **Details**: name, mobile number, email, reminder preference (text or email) and
   "How did you find us?".
5. **Confirmation**: the card turns into the confirmation, with **Add to calendar**
   (an `.ics` file built in the browser, with a two-hour alert) and "Book another".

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
| `/?rebook=wash-and-go&src=rebook` | The rebooking link. Picks the service, opens the form at the stylist step, shows "Welcome back" in the Rebook section, and sets the source to "Rebooking link". |

Service ids for `?rebook=` are in `src/site/menu.ts` (for example `silk-press`,
`gel-manicure`). The "Rebook your usual" section also lets a returning customer pick
their usual by hand.

## The dashboard (`/dashboard`, `src/dashboard/Dashboard.tsx`)

- **Big number**: appointments today (no-shows not counted), with the next appointment
  under it. A quiet second row counts reminders to send for tomorrow and customers due
  for a rebooking link.
- **Today**: a calm timeline of today's appointments by time, with one-tap actions:
  Mark reminder sent, Mark visited, No-show, Copy rebooking link.
- **Due for a rebooking link**: everyone marked Visited with no next booking.
  "Copy rebooking link" builds `origin + /?rebook=<service>&src=rebook` and copies it;
  then "Mark link sent".
- **Reminders for tomorrow**: tomorrow's bookings still waiting for their reminder.
- **All bookings**: filter tabs by status.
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
| Page copy | `src/site/Site.tsx` (look for `EDIT:` comments) |
| Wordmark | "Studio <em>Oriel</em>" in `Site.tsx` and `Dashboard.tsx` |
| Photos | `public/images/` (see Photo slots below) |
| Favicon | `public/favicon.svg` |

Prices are written as `from $__` on purpose. Put in your real starting prices.
The visit section has a dashed box that reads "Add a real client quote here". Replace it
with a real quote (with the client's permission) or delete it. Do not invent reviews.

### Photo slots

| File | Size | Where |
| --- | --- | --- |
| `hero-curls.webp` | 1024×1536 portrait | Cover, left, with the handwritten note "curls defined by hand" |
| `manicure-detail.webp` | 1024×1024 square | Price list, above the nails column |
| `salon-corner.webp` | 1536×1024 landscape | Visit section |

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
4. **Photos**: `node scripts/fetch-images.mjs` pulls the generated photos listed in
   `src/lib/photo-sources.ts` into `public/images/` (skips any file already there). The
   three photos are already committed; the generated links expire after 30 days.

Checks:

```
npx tsc --noEmit
npx vite build
npx vite build --config preview/vite.config.ts   # static preview in preview-dist/
```

## Photo briefs

Each photo was generated once (gpt-image, quality high, webp). To re-shoot, use the same
prompt and size.

**hero-curls.webp** (1024×1536)

> Editorial fashion-magazine photograph, portrait orientation. Close, intimate view of a stylist's hands shaping and defining a Black woman's natural curly hair (defined coils, 3C/4A texture) in a warm Brooklyn salon. The client is seen from behind and slightly to the side, shoulders draped in an oxblood cape; we see the back of her head, her curls, and the stylist's hands with a wide-tooth comb and fingers separating curls. Set dressing in blush pink and deep oxblood: a blush plaster wall behind, a hint of an antique gold mirror edge out of focus. Soft natural window light from the left, gentle shadows, shallow depth of field, real hair texture with flyaways, imperfect real styling, film grain, muted warm tones, Kodak Portra feel. Leave calm negative space in the upper third of the frame. No text, no logos, no signage, no brand names.

**manicure-detail.webp** (1024×1024)

> Editorial close-up photograph of a manicure in progress at a small salon table. A client's hand (medium-deep skin tone) rests on a folded champagne linen towel; a nail technician's hand holds a fine brush, painting a glossy deep oxblood polish on one nail, while the other nails are already finished in a soft sheer nude. A small open bottle of oxblood polish without any label, a glass dish, a cuticle pusher. Blush and champagne tones, soft natural daylight from a window, shallow depth of field, real skin texture and tiny imperfections, film grain, magazine still-life feel. Generous negative space on the right side of the frame. No text, no logos, no labels, no brand names.

**salon-corner.webp** (1536×1024)

> Quiet editorial interior photograph of a corner of a small Brooklyn salon in the morning, no people. A tall arched mirror with a thin antique brass frame leaning against a champagne plaster wall, one oxblood velvet salon chair angled toward it, a trailing pothos and a tall olive tree in terracotta pots, a small marble side table with folded blush towels and a glass of water. Original wide-plank wood floor, a sliver of tall window with soft daylight falling across the wall. Champagne, blush and oxblood palette, calm, lived-in, imperfect real styling, film grain, architectural magazine feel. Leave open wall space on the left half of the frame. No text, no logos, no signage, no artwork with words, no brand names.

## Font licenses

Both fonts are self-hosted from `public/fonts/` under the SIL Open Font License 1.1,
free for commercial use. License texts: `public/fonts/cormorant-license.txt` and
`public/fonts/jost-license.txt`. Files came from the Fontsource npm packages
(`@fontsource/cormorant`, `@fontsource-variable/jost`).
