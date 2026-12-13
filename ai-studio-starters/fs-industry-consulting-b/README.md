# Meridian Field Studio · management consultant template

A one-page website and a staff dashboard for a small management consultancy (placeholder name: Meridian Field Studio, Brooklyn). Built on the AI Studio scaffold: TanStack Start, React 19, Vite.

The site reads like a field notebook. Each section is a "sheet" with a coordinates-style marker, faint topographic contour lines drawn in SVG, and handwritten-style margin notes in rust. The assessment is a stack of index cards that flip forward one at a time, and the result is a marked position on a contour field map.

## The request flow

1. **Six index cards**, one question each, four answers. Growth, demand and focus set how far east the visitor sits (Direction). Operations, team and cash set how far north (Footing).
2. **Result card**: their marked position on the field map (E and N readings out of 100), a plain-English read of the region, the shakiest answer, and the recommended service:
   - Steady, but drifting → Growth planning
   - Outrunning the base → Operations reset
   - Stretched thin → Leadership and team
   - Ready to compound → Pricing and offers
3. **Book a discovery call**: pick one of the next ten weekdays and a time window, then name and email (phone, business name and a note are optional). Visitors who aren't ready can ask for the read by email instead.
4. Saved with `submitLead({ kind: "assessment", ... })`. `details` holds `answers` (topic, question, answer, value 0 to 3), `scores` ({ direction, footing } out of 100), `quadrant`, `quadrantLabel`, `recommendedService`, `callDay` (YYYY-MM-DD), `callWindow` and `business`. Status starts as `booked`, or `assessment` for email-only requests.

Questions, answers, region reads and service copy all live in `src/site/assessment.ts`. The card stack and booking form are in `src/site/AssessmentFlow.tsx`; the map is `src/site/FieldMap.tsx`; contour lines come from `src/site/contours.tsx` (seeded, so server and browser draw the same lines).

## The dashboard (`/dashboard`)

- **Big number**: discovery calls booked for this week (Monday to Sunday, excluding "Not now"), with three readings beside it: new assessments in the last 7 days, follow-ups due today or overdue, proposals waiting on a reply.
- **Board**: discovery calls and follow-ups grouped into one column per service the prospect asked about (plus "Not yet scored"), each prospect on an index card sorted by follow-up date. Tabs filter by status: To follow up, Assessment done, Call booked, Call held, Proposal sent, Client, Not now, All.
- **Drawer** per prospect: a small field map with their position, their six answers, status, follow-up date, notes, and a follow-up email draft for their service with a Copy button. Drafts live in `src/dashboard/drafts.ts`.
- In demo mode (no Cloud yet, or the static preview) it shows clearly labelled sample rows from `src/dashboard/sample.ts`, with "Reset samples".

## Rebrand

- `src/site/theme.css`: every color and font as CSS variables at the top (paper #F3EFE3, ink #1C1C1A, olive #4B5320, rust #A4512B).
- `src/brand.ts`: business name, page title, description, theme color, phone, email, address, hours. Contact details are placeholders.
- The wordmark is written in `src/site/Site.tsx` and the dashboard header. Search for `EDIT:` comments to find every content slot.
- Section coordinates in `Site.tsx` are decorative Brooklyn-area readings. Change them to your own neighborhood if you like.
- Photos: three slots in `public/images/` (`field-notebook.webp`, `studio-cards.webp`, `card-stack.webp`). Replace the files and keep the names, or change the `name` props in `Site.tsx`.
- Placeholders that need real content: the fee note (Sheet 03) and the client quote block (Sheet 05). Do not fill them with invented quotes.

## Setup and secrets

- **AI Studio Cloud** must be enabled and `supabase/migrations/*_leads.sql` applied. Without Cloud the site still works in demo mode and keeps requests in the visitor's browser.
- **STAFF_PASSCODE** secret gates `/dashboard`.
- Optional **HIGHLEVEL_PIT** and **HIGHLEVEL_LOCATION_ID** forward each request to HighLevel as a contact with a note.
- `node scripts/fetch-images.mjs` downloads the generated photos listed in `src/lib/photo-sources.ts` into `public/images/`. Run it once on a machine with normal internet access and commit the files: the generated links expire after 30 days. Until then, `<Photo>` falls back to those links.

Checks: `npx tsc --noEmit`, `npx vite build`, and `npx vite build --config preview/vite.config.ts` for a static preview in `preview-dist/` (dashboard at `#/dashboard`).

## Photo briefs

All three were generated at quality "high", webp.

**field-notebook.webp** (1536x1024)
> Overhead three-quarter view of an open olive waxed-canvas field notebook on a pale oak worktable, cream pages with a hand-drawn graphite contour map and one pencil dot, no text. A woman's hand (deep brown skin, thin silver ring, oatmeal linen sleeve) holds a graphite pencil; a rust pencil, a small brass compass and a cup of tea nearby. Soft window light from the left, empty tabletop on the right third.

**studio-cards.webp** (1024x1536)
> A woman consultant in her forties (olive cardigan over a cream shirt) at a tall worktable in a converted Brooklyn studio, pinning an index card to a cork board of blank and lightly pencilled cards, no readable text. Tall steel-framed window, cream-painted brick, an olive tree in terracotta, a rust wool throw.

**card-stack.webp** (1536x1024)
> Low-angle still life of cream index cards tied with rust string, a few fanned out, one with faint pencil contour lines, an olive cloth notebook, a folded topographic map and a stoneware cup. Late-afternoon raking light; a brownstone window with olive trim out of focus behind.

## Fonts

Self-hosted from `public/fonts/`, all under the SIL Open Font License 1.1 (license files alongside):

- **Young Serif** (Bastien Sozeau): display and headings, margin notes.
- **IBM Plex Sans** (IBM), variable, roman and italic: body text and interface.
- **IBM Plex Mono** (IBM), 400 and 500: small labels, coordinates, readings.
