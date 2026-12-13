# Northarc Advisory · management consultant template

A one-page website and a staff dashboard for a small management consultancy (placeholder name: Northarc Advisory, Brooklyn). Built on the AI Studio scaffold: TanStack Start, React 19, Vite.

The site reads like a short essay: one reading column, notes in the right-hand margin on desktop (inline on phone), small numbered section heads and very few photos. The signature detail is a 2x2 matrix, Direction against Footing, that plots each visitor's answers.

## The request flow

1. **Six questions**, one per screen, four answers each. Growth, demand and focus place the visitor left to right (Direction). Operations, team and cash place them bottom to top (Footing).
2. **Result screen**: their point on the matrix, a plain-English read of the quadrant, the answer that scored lowest, and the recommended service:
   - Steady, but drifting → Growth planning
   - Outrunning the base → Operations reset
   - Stretched thin → Leadership and team
   - Ready to compound → Pricing and offers
3. **Book a discovery call**: pick one of the next ten weekdays and a time window, then name and email (phone, business name and a note are optional). Visitors who aren't ready can ask for the read by email instead.
4. Saved with `submitLead({ kind: "assessment", ... })`. `details` holds `answers` (topic, question, answer, value 0 to 3), `scores` ({ direction, footing } out of 100), `quadrant`, `quadrantLabel`, `recommendedService`, `callDay` (YYYY-MM-DD), `callWindow` and `business`. Status starts as `booked`, or `assessment` for email-only requests.

Questions, answers, quadrant reads and service copy all live in `src/site/assessment.ts`.

## The dashboard (`/dashboard`)

- **Big number**: discovery calls booked for this week (Monday to Sunday, excluding "Not now").
- A quiet line under it: new assessments in the last 7 days, follow-ups due today or overdue, proposals waiting on a reply.
- **Follow-ups to send**: the main list, grouped by recommended service and sorted by follow-up date. Tabs filter by status: To follow up, Assessment done, Call booked, Call held, Proposal sent, Client, Not now, All.
- **Drawer** per prospect: a small matrix with their point, their six answers, status, follow-up date, notes, and a follow-up email draft for their service with a Copy button. Drafts live in `src/dashboard/drafts.ts`.
- In demo mode (no Cloud yet, or the static preview) it shows clearly labelled sample rows from `src/dashboard/sample.ts`, with "Reset samples".

## Rebrand

- `src/site/theme.css`: every color and font as CSS variables at the top (stone, charcoal, ochre, sage, white).
- `src/brand.ts`: business name, page title, description, theme color, phone, email, address, hours. Contact details are placeholders.
- The wordmark is written in `src/site/Site.tsx` and the dashboard header. Search for `EDIT:` comments to find every content slot.
- Photos: three slots in `public/images/` (`hero-notebook.webp`, `meeting-room.webp`, `rooftops-dusk.webp`). Replace the files and keep the names, or change the `name` props in `Site.tsx`. The hand-drawn ring and "you, roughly." note over the hero photo are an SVG in `Site.tsx` positioned for the current photo; move or delete it if you change that image.
- Placeholders that need real content: the client quote block (section 05) and the fee note (section 03). Do not fill them with invented quotes.

## Setup and secrets

- **AI Studio Cloud** must be enabled and `supabase/migrations/*_leads.sql` applied. Without Cloud the site still works in demo mode and keeps requests in the visitor's browser.
- **STAFF_PASSCODE** secret gates `/dashboard`.
- Optional **HIGHLEVEL_PIT** and **HIGHLEVEL_LOCATION_ID** forward each request to HighLevel as a contact with a note.
- `node scripts/fetch-images.mjs` downloads the generated photos listed in `src/lib/photo-sources.ts` into `public/images/` (they are already committed here).

Checks: `npx tsc --noEmit`, `npx vite build`, and `npx vite build --config preview/vite.config.ts` for a static preview in `preview-dist/` (dashboard at `#/dashboard`).

## Photo briefs

All three were generated at quality "high", webp.

**hero-notebook.webp** (1536x1024)
> Editorial documentary photograph, quiet and architectural. Overhead three-quarter view of a woman consultant's hands (warm brown skin, a thin gold ring, rolled linen sleeve in sage gray) sketching a simple 2x2 grid diagram with a graphite pencil in an open unlined notebook resting on a pale honed limestone table. Soft low morning light raking in from a window at the left, long soft shadows, a ceramic cup of black coffee in an off-white mug at the edge, a small ochre-colored pencil lying beside the notebook. Diagram is only lines, arrows and a single dot, absolutely no letters, numbers or readable text anywhere. Palette: warm stone, off-white, charcoal graphite, one ochre accent, muted sage. Generous empty stone tabletop on the right third for negative space. Natural film grain, shallow depth of field, real imperfect styling, no logos.

**meeting-room.webp** (1536x1024)
> Editorial architectural interior photograph of a calm, small meeting room in a converted Brooklyn loft. A long solid oak table with a matte oiled finish, six simple wooden chairs and one single ochre upholstered chair at the far end. Lime-washed warm stone-colored walls, a tall steel-framed window on the left letting in soft overcast daylight, a single paper pendant lamp, a stoneware jug with a few dried grasses, a closed notebook and pencil on the table. No people. Lots of quiet empty wall space above the table. Palette: warm stone, off-white, charcoal steel, muted sage, one ochre accent. Real photographic detail, slight film grain, natural imperfect styling, no art with text, no signage, no logos, no screens.

**rooftops-dusk.webp** (1024x1536)
> Editorial photograph looking out through a tall old steel-framed window at Brooklyn brownstone rooftops at dusk: low water towers, chimneys, flat tar roofs and cornices in silhouette, a soft fading sky going from pale ochre near the horizon to dusty blue-gray above, a few warm lit windows in the distance. The inside window frame and a stone sill are visible at the bottom and edges, with a small stoneware cup on the sill. Quiet, contemplative, architectural. No recognizable landmarks, no skyline towers, no signage, no text, no logos. Palette: charcoal, stone, muted sage, ochre glow. Real photographic detail, natural light, gentle film grain, vertical composition with open sky in the upper third.

## Fonts

Self-hosted from `public/fonts/`, both under the SIL Open Font License 1.1 (license files alongside):

- **Newsreader** (Production Type), variable, roman and italic: display and headings.
- **Geist** (Vercel), variable: body text and interface.
