# Carrow & Bell, Attorneys at Law — law firm template (Brooklyn)

A working AI Studio project (TanStack Start + React 19 + Vite) for a small neighborhood law office.
The public site is set like a broadsheet newspaper: masthead, numbered sections with §, newspaper
columns with column rules, a drop cap, footnotes, and a numbered legal index of practice areas with
plain-English marginal notes. A prospective client picks a practice area and requests a consultation.
Staff work the "Callback desk" at `/dashboard`, which shows who is still waiting on a call back.

"Carrow & Bell" is a placeholder name. Every phone number, address, email, attorney name and
disclaimer on the site is a placeholder to replace.

## The request flow (public site)

Section § 3 "Request a consultation" (`src/site/ConsultForm.tsx`), three steps:

1. **Practice area**: family law, wills and estates, real estate closings, landlord and tenant,
   immigration, small business. Every entry in the § 1 index has a "Start a request about …" button
   that preselects its area and scrolls to the form.
2. **Your matter**: a short description, any upcoming court or closing date (or "No date yet"),
   urgency (this week / within a month / planning ahead), best time to call.
3. **How to reach you**: name, phone and/or email, and a box confirming the visitor understands the
   form does not make them a client.

A notice at the top of the form tells visitors not to send confidential details. On submit it calls
`submitLead({ kind: "consultation", message, details: { practiceArea, deadline, urgency, bestTime } })`.
The success state explains what happens next, step by step, and gives the office phone number for
deadlines that are days away.

## The dashboard (`/dashboard`)

- **Big number**: callbacks owed (inquiries still in "New inquiry").
- One quiet line under it: how many have waited more than 24 hours and the longest wait.
- **Main list: "Inquiries waiting on a callback"**, longest wait first. Each row has a quiet aging
  marker (hours waiting, a thin bar); over 24 hours turns vermilion. Rows show the practice area,
  urgency, any court or closing date with days remaining, and the best time to call.
- Status tabs: Waiting on a callback, Called back, Consultation booked, Closed, All.
  Practice-area filter chips (§ 1 to § 6) with counts.
- Click a row to open the drawer: tap-to-call, the message, details, status
  (New inquiry → Called back → Consultation booked → Retained / Referred out / Not a fit),
  a follow-up date and notes. Saved with `update(id, { status, follow_up_at, notes })`.
- Demo mode shows a "Sample data" label and a "Reset samples" button. The sample rows live in
  `src/dashboard/sample.ts` (invented names and situations).
- When a staff passcode is set, the dashboard shows a passcode screen first.

## Rebrand it

| What | Where |
| --- | --- |
| Colors and fonts | `src/site/theme.css` (CSS variables at the top) |
| Name, phone, email, address, hours, SEO title and description | `src/brand.ts` |
| Practice areas, their notes, urgency and call-time options | `src/site/practice.ts` (shared by site and dashboard) |
| Headline, story text, captions, disclaimers | `src/site/Site.tsx`, search for `EDIT:` |
| Dashboard statuses | `STATUSES` at the top of `src/dashboard/Dashboard.tsx` |
| Photos | `public/images/` (see Photo briefs) |

Palette: ink navy `#14202E`, paper `#F7F5F0`, vermilion rule `#C2412D` (small text uses the darker
`#A8361F` for contrast), slate `#5B6573`, rule gray `#D6D2C8`.

Placeholders that a real firm must fill in before launch (all marked on the page):
the attorney advertising disclaimer (footer) and the "Attorney advertising" label (top strip),
the form's confidentiality notice, attorney names and bar admissions, languages spoken, the client
quote block ("Add a real client quote here"), and the fee note in the sidebar. Have the responsible
attorney review the disclaimer wording for your state's advertising rules. Do not add reviews,
results or awards that are not real and permitted.

## Setup, env and secrets

- **AI Studio Cloud** must be enabled, and `supabase/migrations/*_leads.sql` applied, for requests
  to be stored. Without Cloud the site runs in demo mode (requests stay in the visitor's browser).
- **`STAFF_PASSCODE`** (secret): gates `/dashboard`. Set it before going live.
- **`HIGHLEVEL_PIT`** + **`HIGHLEVEL_LOCATION_ID`** (optional secrets): each request is also sent to
  HighLevel as a contact with a note.
- **Photos**: `node scripts/fetch-images.mjs` pulls every generated photo listed in
  `src/lib/photo-sources.ts` into `public/images/` (the three photos are already included).
  `<Photo>` falls back to the generated URL if a file is missing; those links expire after 30 days.
- Static preview: `npx vite build --config preview/vite.config.ts`. The dashboard is at `#/dashboard`
  in the preview and `/dashboard` in the real app.

## Photo briefs

Three images, generated at quality "high", webp.

1. `reading-room.webp` (1536x1024), lead story:
   "Editorial interior photograph of a calm law office reading room in a Brooklyn brownstone, no people. Floor-to-ceiling wooden bookshelves with worn cloth-bound legal volumes in deep navy, oxblood and cream spines (no readable titles), a long scarred walnut reading table with a single brass desk lamp turned off, a stack of plain manila folders and an uncapped fountain pen, a ceramic mug. Soft morning window light falling from the left across the table, gentle dust in the air, paper-white plaster walls, muted ink-navy and warm paper tones, slight film grain, shot on a 35mm lens at eye level, natural imperfect styling. Generous quiet negative space on the right third of the frame (pale wall). No text, no logos, no signage, no readable book titles."
2. `attorney-hands.webp` (1024x1024), § 2 How it works:
   "Close editorial photograph of a Black woman attorney's hands reviewing a printed document at a wooden desk, holding a navy fountain pen poised above the page, a thin gold ring, cream knit sleeve cuff. The paper shows only soft blurred gray lines, absolutely no readable text or letters. A second sheet and a paper clip nearby, warm soft window light from the side, shallow depth of field, paper-white and ink-navy palette with one small vermilion accent (a red paper tab on a folder edge). Natural, unposed, slightly imperfect, film grain, 50mm lens, overhead three-quarter angle. No logos, no text."
3. `brownstone-window.webp` (1024x1536), § 4 The office:
   "Editorial photograph looking out through a tall old sash window with a painted wooden frame onto a quiet Brooklyn brownstone street in early morning. Rows of brownstone stoops with iron railings, bare plane trees, soft pale sun, a few parked cars blurred, a woman walking a small dog in the far distance, out of focus. The window frame and a sheer linen curtain edge visible in the foreground, slightly soft. Muted palette: brownstone, paper white sky, ink navy shadows. Natural light, quiet mood, film grain, 35mm lens, vertical composition. No signage, no readable text, no logos, no house numbers, no landmarks."

Replace these with photos of the real office when you have them; keep the same file names or update
the `name` props in `Site.tsx`.

## Fonts and licenses

Self-hosted from Fontsource, latin subsets, in `public/fonts/`:

- Libre Caslon Display (headlines, masthead), SIL Open Font License 1.1 — `libre-caslon-display-license.txt`
- Libre Caslon Text (body, italic notes), SIL Open Font License 1.1 — `libre-caslon-text-license.txt`
- IBM Plex Sans (small UI labels, form, dashboard), SIL Open Font License 1.1 — `ibm-plex-sans-license.txt`

## Files

- `src/site/Site.tsx`, `ConsultForm.tsx`, `practice.ts`, `site.css`, `theme.css`
- `src/dashboard/Dashboard.tsx`, `sample.ts`, `dashboard.css`
- `src/brand.ts`, `src/lib/photo-sources.ts`
