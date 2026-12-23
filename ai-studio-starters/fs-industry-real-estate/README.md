# Linden & Vey Realty: open-house template for a Brooklyn brokerage

A working website and staff dashboard for a small real estate brokerage. Built on the
standard AI Studio scaffold (TanStack Start, React 19, Vite).

**Direction: gallery listing sheet.** Full-bleed photography with a listing spec sheet
beside it, a floor plan drawn as if by hand for every home, captions set like museum wall
labels, and brass hairline frames on the photos and paper panels.

## The request flow

1. **A buyer scans the card at the open house.** The QR code opens
   `/?openhouse=<listing-slug>` (for example `/?openhouse=parlor-duplex`). The site switches
   to a tablet-friendly guest book: the listing on the left page, the sign-in form on the
   right. The same mode opens from the "Open houses" section on the home page.
2. **They sign the guest book:** name, email, mobile (optional), working with an agent?,
   pre-approved?, and when they hope to move. This saves a request with
   `kind: "open-house"` and
   `details: { listing, listing_slug, agent, preapproved, timeline, host_agent }`.
3. **The thank-you page** shows the listing details and floor plan, plus a
   **"Book a private showing"** picker (the next 7 days, set times). Choosing a slot saves a
   second request with `kind: "showing"` and
   `details: { listing, listing_slug, slot, slot_label, host_agent, booked_from }`.
   A "Clear the page for the next guest" button resets the tablet.
4. Visitors who never came to an open house can book a showing from the "Book a showing"
   section on the home page (same picker, with name and email fields).

**Listing sheet email.** The guest book tells the buyer the hosting agent will email the
listing sheet that day. Either send it from the dashboard's drawer (the Email button opens
a pre-addressed message) or build a HighLevel workflow on the `request-open-house` tag
(see HighLevel below) that sends it automatically.

## For agents: the printable QR card

The "For agents" section on the home page renders a door card per listing with a Print
button (print CSS hides everything but the card). The QR image comes from
`https://api.qrserver.com/v1/create-qr-code/?size=480x480&data=<link>`. It can be swapped
for any QR generator in `src/site/QrCard.tsx`; it only has to encode the link printed
under the code (`<your-domain>/?openhouse=<slug>`).

## The dashboard (`/dashboard`)

- **Big number:** guests signed in at the latest open house (same listing, within six
  hours of the latest sign-in), with the listing and the date.
- **Quiet second row:** showings to confirm, sign-ins waiting for the listing sheet,
  buyers talking offers.
- **To do tab (default):** "Showings to confirm" (soonest slot first), then "Sign-ins to
  follow up" grouped by listing, overdue follow-ups first.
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
| Listings, agents, floor plans, showing times | `src/site/listings.ts` |
| Wordmark, headline, page copy | `src/site/Site.tsx` (look for `EDIT:` comments) |
| Photos | `public/images/` (see Photo slots) |

Floor plans are data, not images: each listing has `rooms` (x, y, w, h, label,
dimensions), `doors` and `windows` in plan units, and `FloorPlan.tsx` draws them with a
slightly uneven pencil line.

**What the owner fills in.** A blank value (`""`) in `src/brand.ts` keeps that line off the
page: phone, email, address, hours and the brokerage license line. New York requires the
license line in brokerage advertising, so add it before the site goes public. `LISTINGS`
starts empty. Until the first real listing is added, the home page shows a floor-plan guide to the ways Brooklyn homes are laid out, and the guest
book, door card and "For agents" section stay hidden. Add a listing and they come back.
Until AI Studio Cloud is on, a sent form is kept only in the visitor's own browser and does
not reach you.

### Photo slots

| File | Used for | Size |
| --- | --- | --- |
| `parlor-living-room.webp` | Hero, first listing, guest book for that listing | 1536×1024 |
| `buyer-listing-sheet.webp` | Open houses band | 1024×1536 |
| `kitchen-detail.webp` | Second listing, guest book for that listing | 1024×1024 |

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
  days). The three files are already committed in `public/images/`.

Preview build: `npx vite build --config preview/vite.config.ts` writes a static copy to
`preview-dist/`. There the dashboard is at `#/dashboard`; in the real app it is
`/dashboard`, linked only by the small "Staff" link in the footer.

## Photo briefs (exact prompts, to re-shoot)

All three were made with gpt-image (quality high, webp, one take each).

**parlor-living-room.webp (1536×1024)**
> Editorial interior photograph, architectural digest style, natural light. A sunlit Brooklyn brownstone parlor-floor living room: ivory plaster walls, tall original windows with deep wood casings and soft afternoon sun falling across wide-plank oak floors, a deep forest green velvet sofa with a slightly rumpled linen throw, a brass floor lamp with a fabric shade, a worn stone-colored wool rug, a marble fireplace mantel with a few unstyled books and a small brass dish, a fiddle-leaf plant slightly imperfect. Calm, lived-in, real photographic detail, subtle film grain, true-to-life colors in ivory, forest green, brass and warm stone. Shot at eye level with a 35mm lens, room composed toward the left two thirds with quieter wall and window space on the right. No people, no text, no signage, no logos, no artwork with writing.

**buyer-listing-sheet.webp (1024×1536)**
> Editorial documentary photograph, close crop, natural window light. A woman's hands (warm brown skin, short unpolished nails, a thin gold ring) holding a printed listing sheet on heavy ivory paper in a bright brownstone entry hall. The sheet shows only a soft blurred photo block and abstract grey lines, nothing readable, no letters or numbers. Background softly out of focus: ivory wall, dark forest green painted front door with a brass knob, a stone-colored runner on oak floor, a glimpse of a staircase banister. She wears a stone-colored wool coat sleeve. Real skin texture, natural anatomy with five fingers on each hand, slight motion, subtle film grain, quiet palette of ivory, forest green, brass and stone. Vertical composition. No face visible, no text, no logos, no signage.

**kitchen-detail.webp (1024×1024)**
> Editorial interior detail photograph, still and calm, soft morning side light. A brownstone kitchen corner: honed warm-grey stone countertop with natural veining, an unlacquered brass bridge faucet with a little patina, deep forest green painted cabinet doors with slim brass pulls, an ivory plaster backsplash, a linen towel folded loosely, a ceramic bowl of three pears, a wooden cutting board leaning against the wall. Shallow depth of field, real material texture, subtle film grain, palette of ivory, forest green, brass and stone. Square composition with quiet empty countertop space in the upper left. No people, no text, no logos, no labels on any objects.

## Fonts and licenses

Self-hosted from Fontsource, latin subset only, in `public/fonts/`:

- **Gloock** (display serif), SIL Open Font License 1.1, `public/fonts/gloock-license.txt`
- **Instrument Sans** (variable, text), SIL Open Font License 1.1,
  `public/fonts/instrument-sans-license.txt`
