# Stoop & Key Realty: open-house template for a Brooklyn brokerage

A working website and staff dashboard for a small real estate brokerage. Built on the
standard AI Studio scaffold (TanStack Start, React 19, Vite).

**Direction: neighborhood route lines.** Homes for sale are organized along three colored
route lines (navy, brick, mustard) with a station dot for each neighborhood. The hero holds
a drawn map of those lines, each listing is a stop on a vertical line with its own strip
map, the open-house flow is a strip map, and section headers are enamel station signs with
rounded corners and an inset rule. The map is an original diagram drawn in SVG; it is not
the MTA map and uses no real line names or route symbols.

## The request flow

1. **A buyer scans the card at the open house.** The QR code opens
   `/?openhouse=<listing-slug>` (for example `/?openhouse=bedstuy-floor-through`). The site
   switches to a phone and tablet friendly sign-in page: a three-stop strip map shows where
   the guest is (Sign in, Listing emailed, Book a showing), the listing sits beside the form.
   The same page opens from the "Open houses" band and from each listing on the home page.
2. **They sign in:** name, email, mobile (optional), working with an agent?, pre-approved?,
   and when they hope to move. This saves a request with `kind: "open-house"` and
   `details: { listing, listing_slug, agent, preapproved, timeline, host_agent }`.
3. **The thank-you view** shows the listing's short facts and its route line, plus a
   **"Book a private showing"** picker (the next 7 days, set times). Choosing a slot saves a
   second request with `kind: "showing"` and
   `details: { listing, listing_slug, slot, slot_label, host_agent, booked_from }`.
   A "Clear the page for the next guest" button resets the tablet.
4. Visitors who never came to an open house can book a showing from the "Private showings"
   section on the home page (same picker, with name and email fields).

**Listing email.** The sign-in tells the buyer the hosting agent will email the listing that
day. Either send it from the dashboard's drawer (the Email button opens a pre-addressed
message) or build a HighLevel workflow on the `request-open-house` tag (see HighLevel below)
that sends it automatically.

## For agents: the printable QR card

The "The card for the door" section renders a card per listing, set like an enamel station
sign, with a Print button (print CSS hides everything but the card). The QR image comes from
`https://api.qrserver.com/v1/create-qr-code/?size=480x480&data=<link>` (navy on off-white).
It can be swapped for any QR generator in `src/site/QrCard.tsx`; it only has to encode the
link printed beside the code (`<your-domain>/?openhouse=<slug>`).

## The dashboard (`/dashboard`): the route board

- **Big number**, set like an arrivals board: guests signed in at the latest open house
  (same listing, within six hours of the latest sign-in), with the listing and the date.
- **Quiet second row**, each with its line color: showings to confirm, sign-ins waiting for
  the listing, buyers talking offers.
- **To do tab (default):** two route lines side by side. The brick line is "Showings to
  confirm" (soonest slot first); the navy line is "Sign-ins to follow up", with a small
  enamel sign for each listing and overdue follow-ups first. Every request is a stop.
- **Status tabs:** Signed in → Listing sent → Showing booked → Talking offers → Closed /
  Not now, plus All. Stored keys: `new`, `listing_sent`, `showing_booked`,
  `talking_offers`, `closed`, `not_now` (edit labels at the top of
  `src/dashboard/Dashboard.tsx`).
- **Drawer per request:** contact buttons, the guest's answers, stage, follow-up date and
  notes (saved with `update(id, { status, follow_up_at, notes })`).
- In demo mode it shows sample rows with a "Sample data" label and a "Reset samples"
  button. The samples are invented sign-ins and showing requests in `src/dashboard/sample.ts`.

## Rebrand

| What | Where |
| --- | --- |
| Colors and fonts | `src/site/theme.css` (CSS variables at the top; site and dashboard share it) |
| Name, SEO title, description, theme color, phone, email, address, hours | `src/brand.ts` |
| Listings, agents, showing times | `src/site/listings.ts` |
| The neighborhood map (routes, stations, label placement) | `MAP` in `src/site/listings.ts` |
| Wordmark, headline, page copy | `src/site/Site.tsx` (look for `EDIT:` comments) |
| Photos | `public/images/` (see Photo slots) |

**The map is data.** Each route in `MAP` has a color, a name, a `points` path on a
1000 × 560 grid (keep turns at 45 degrees so it reads as a line diagram) and `stations` that
sit on that path, each with a label side (`n`, `s`, `e`, `w`). A listing appears on the map
as a ringed stop when its `line` and `neighborhood` match a station; the same route feeds the
strip map under each listing and on the QR card. `src/site/TransitMap.tsx` draws it all and
also holds the `Sign` (enamel header) component.

**What the owner fills in.** A blank value (`""`) in `src/brand.ts` keeps that line off the
page: phone, email, address, hours and the brokerage license line. New York requires the
license line in brokerage advertising, so add it before the site goes public. `LISTINGS`
starts empty. Until the first real listing is added, the home page shows a guide to the neighborhoods on the map, and the guest
book, door card and "For agents" section stay hidden. Add a listing and they come back.
Until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does
not reach you.

### Photo slots

| File | Used for | Size |
| --- | --- | --- |
| `stoop-navy-door.webp` | Hero, first listing, sign-in page for that listing | 1536×1024 |
| `walkup-living-room.webp` | Second listing, sign-in page for that listing | 1536×1024 |
| `open-house-window.webp` | Open houses band | 1024×1536 |

A listing without a photo shows its details on their own.

## Environment and secrets

- **AI Studio Cloud** must be enabled, and `supabase/migrations/*_leads.sql` applied, for
  requests to be stored. Without Cloud the site runs in demo mode (requests stay in the
  visitor's browser storage) so you can try every screen.
- **`STAFF_PASSCODE`** (secret): gates `/dashboard` with a passcode screen.
- **`HIGHLEVEL_PIT` + `HIGHLEVEL_LOCATION_ID`** (optional secrets): every request is also
  sent to HighLevel as a contact (tags `website` and `request-<kind>`, so
  `request-open-house` and `request-showing`) with a note listing the answers.
- **Photos:** `node scripts/fetch-images.mjs` downloads every image listed in
  `src/lib/photo-sources.ts` into `public/images/` (the generated links expire after 30
  days). **Run it once before launch.** The build machine could not reach the image host,
  so `public/images/` is empty for now; until the script runs, `<Photo>` falls back to the
  generated originals.

Preview build: `npx vite build --config preview/vite.config.ts` writes a static copy to
`preview-dist/`. There the dashboard is at `#/dashboard`; in the real app it is
`/dashboard`, linked only by the small "Staff" link in the footer.

## Photo briefs (exact prompts, to re-shoot)

All three were made with gpt-image (quality high, webp, one take each).

**stoop-navy-door.webp (1536×1024)**
> Editorial street photograph, natural late-afternoon light, documentary realism. A classic Brooklyn brick rowhouse with a brownstone stoop and black iron railings, a deep navy blue painted front door with a brass knocker, warm sun raking across worn red-brown brick, a mustard yellow ginkgo tree turning in autumn beside the stoop, a few fallen yellow leaves on the steps, a woman in a camel wool coat seen from behind and slightly to the side walking up the stoop with a tote bag. Quiet residential block, real material texture, subtle film grain, true-to-life color in brick red, navy, mustard yellow and warm off-white. Shot with a 35mm lens at eye level, stoop composed in the right two thirds with open sky and sidewalk on the left. No readable text, no house numbers, no signs, no logos, no cars in focus.

**walkup-living-room.webp (1536×1024)**
> Editorial interior photograph, soft morning window light, calm and lived-in. A Brooklyn apartment living room on an upper floor of a walk-up: off-white plaster walls, two tall windows looking out to brick rowhouse rooftops and a water tower in the soft distance, honey oak floors, a deep navy blue linen sofa, a mustard yellow wool throw folded over its arm, a rust red ceramic lamp on a small walnut side table, a woven jute rug, a stack of unlabeled books, a trailing pothos plant on the sill. Real material texture, subtle film grain, true-to-life color in navy, mustard, brick red and off-white. Shot at eye level with a 35mm lens, sofa composed lower left with quiet wall space upper right. No people, no readable text, no artwork with writing, no logos.

**open-house-window.webp (1024×1536)**
> Editorial documentary photograph, natural window light, vertical composition. An open house in an empty Brooklyn apartment: a woman with natural curly dark hair and warm brown skin, in a mustard yellow knit sweater, stands near a tall window with her back three-quarters to the camera, looking out at brick rowhouses across the street, holding a smartphone loosely at her side. Bare honey oak floors with soft light patches, off-white plaster walls, a deep navy painted window frame, a single rust red tulip in a small glass on the windowsill. Real skin texture, natural anatomy, five fingers on each hand, subtle film grain, quiet palette of off-white, navy, mustard and brick red. Her face mostly turned away. No readable text, no screen content visible, no logos, no signage.

## Fonts and licenses

Self-hosted from Fontsource, latin subset only, in `public/fonts/`:

- **Archivo** (variable, weight 100 to 900 and width 62% to 125%; the condensed widths set
  the enamel signs, map labels and numbers), SIL Open Font License 1.1,
  `public/fonts/archivo-license.txt`
- **Libre Caslon Text** (400, 400 italic, 700; headlines and reading text), SIL Open Font
  License 1.1, `public/fonts/libre-caslon-text-license.txt`
