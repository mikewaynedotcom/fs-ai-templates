# Harbor & Pine Insurance — website + callback forecast template

A working AI Studio template (TanStack Start + React 19 + Vite) for an independent
insurance agency or brokerage in Brooklyn. "Harbor & Pine Insurance" is a placeholder
name. Every phone number, email and address is a placeholder too.

The design direction is **weather report**. The site reads like a calm forecast: a
"today's report" date line in the top bar, a barometer-style dial in the hero whose coral
needle eases from "Unsure" to "Settled", a coverage board laid out like a forecast strip
with drawn weather glyphs (umbrella, sun, rain, wind, partly cloudy, lightning), a short
four-step outlook, and a renewal almanac. All glyphs and the dial are drawn SVG
(`src/site/Glyphs.tsx`) and are decorative. No figures, ratings or stats are invented.

## The request flow (public site, `/`)

`src/site/Site.tsx` is one long page:

1. Hero: headline, one button, a phone link, and the barometer dial
2. Local conditions: photo, a short story and a small "readings" list
3. The coverage board (signature): six coverage lines as a forecast strip. Choosing one
   shows who usually needs it in the detail line below.
4. How a review works: a four-step outlook
5. Renewal almanac (signature): pick a renewal month and the almanac shows when the
   agency sends a reminder (about 60 days ahead), when you review together and when it renews
6. Request (the form, on a sea-glass panel)
7. About the agency, with dashed placeholders for a real client quote and carriers

The form (`src/site/ReviewForm.tsx`) is a coverage review request for business owners:

- **Step 1, your business:** business type, number of people, the coverage they have
  now (each line shown with its weather glyph; "Not sure" clears the others), renewal
  month, biggest worry.
- **Step 2, how to reach you:** name, phone and/or email, best time to call.
- **Received:** a success screen with the dial reading settled and a list of what they sent.

It calls `submitLead()` with:

```ts
{
  kind: "coverage-review",
  pipeline: "sales",
  name, email, phone,
  message: worry,
  follow_up_at: /* same day if sent before 3pm on a weekday, else 10am next weekday */,
  details: { businessType, employees, currentCoverage, renewalMonth, worry, bestTime },
}
```

Validation runs on each step; errors are announced and focus moves to the first problem.

## The dashboard (`/dashboard`)

`src/dashboard/Dashboard.tsx` is the agency's callback forecast.

- **Today readout:** a small dial and one big number, callbacks due today (anything with a
  follow-up date today or earlier, except bound policies), with how many are past due.
  The dial reads settled when nothing is due and unsure when something is past due.
- **Quiet numbers:** new requests this week, reviews booked.
- **Callback forecast:** the main list, sorted by when the next call is due and grouped
  under day headings (Past due, Today, Tomorrow, then dates). Each row carries a glyph:
  rain for past due, sun for today, partly cloudy for later, fog for no date. Filter tabs:
  Open, New, Called, Review booked, Quoted, Bound, Not now, All.
- **Renewal almanac:** every request with a known renewal month, by month for the next 12
  months. "Schedule reminder" sets the next follow-up 60 days before the renewal month
  (10am) and writes a line in the notes. If that date has passed it offers "Remind
  tomorrow" instead.
- **Drawer:** click any row to see the full request, call or email in one tap, change the
  status (New → Called → Review booked → Quoted → Bound / Not now), set the next follow-up,
  schedule a renewal reminder and keep notes.
- In demo mode it shows a "Sample data" label and a "Reset samples" button. The sample
  rows live in `src/dashboard/sample.ts`.
- When a staff passcode is set, a passcode screen appears first (with a show/hide eye on
  the field).

## Rebranding

- **Colors and fonts:** `src/site/theme.css`. Every color and font for the site and the
  dashboard is a CSS variable at the top of that one file.
  Palette: slate blue `#2E4057` (text and accent), sea glass `#CFE3DD` (panels),
  coral `#E8735C` (highlights: needle, ticks, markers), fog `#F4F6F5` (page).
  Coral is not used for small text; `--hp-coral-ink` is the text-safe version.
- **Name, contact details, SEO text:** `src/brand.ts`.
- **Coverage lines, which glyph each one uses, staff sizes, call windows, statuses:**
  `src/site/coverage.ts` (shared by the form, the board and the dashboard).
- **Copy:** search for `EDIT:` comments in `src/site/Site.tsx` (hero, the "who usually needs
  it" lines, the outlook steps, the readings list, the about story). Replace the dashed
  placeholders (client quote, appointed insurance companies, agency license number) with
  real material only. Do not invent reviews, ratings or numbers.
- **Photos:** three slots, all rendered with `<Photo name="…" />`:
  `hero-doorway.webp` (portrait, 1024×1536), `agent-window.webp` (landscape, 1536×1024),
  `coral-umbrella.webp` (square, 1024×1024, shown as a circle in the almanac). Drop a new
  file with the same name into `public/images/` to replace one.

## Setup, environment and secrets

- **AI Studio Cloud** must be enabled and the migration in
  `supabase/migrations/*_leads.sql` applied. Until then the site runs in demo mode:
  requests are kept in the visitor's browser and the dashboard shows sample rows.
- **`STAFF_PASSCODE`** (secret) gates `/dashboard`. Set it before going live.
- **`HIGHLEVEL_PIT` + `HIGHLEVEL_LOCATION_ID`** (optional secrets) forward each request
  to HighLevel as a contact with a note.
- **Photos:** run `node scripts/fetch-images.mjs` to download every generated photo listed
  in `src/lib/photo-sources.ts` into `public/images/`. The script only fetches missing files.
  Until the files are saved, `<Photo>` falls back to the generated link, which expires
  after 30 days, so run the script before then.
- Checks: `npx tsc --noEmit`, `npx vite build`, and
  `npx vite build --config preview/vite.config.ts` for a static preview in
  `preview-dist/` (dashboard at `#/dashboard` in the preview, `/dashboard` in the app).

## Photo briefs

Generated with gpt-image (quality high, webp). Re-shoot with the same prompts:

**hero-doorway.webp** (1024×1536)
> Editorial documentary photograph, soft natural light on an overcast morning just after rain. A woman in her early 50s with silver-streaked dark curly hair, owner of a small ceramics studio and shop in Brooklyn, standing in the open doorway of her shop, holding a folded slate-blue umbrella, looking out at the street with a calm, thoughtful expression, not smiling at camera. Door frame painted pale sea-glass green, wet sidewalk with soft reflections, a few handmade glazed bowls visible on a shelf inside, a small touch of coral in her scarf. Muted palette of slate blue, sea-glass green, fog gray and a little coral. Shot on 50mm, shallow depth of field, fine film grain, real and unposed. Vertical composition with calm negative space at the top. No text, no signage, no logos, no brand names, no lettering anywhere.

**agent-window.webp** (1536×1024)
> Editorial documentary photograph, soft daylight through a large rain-streaked window. A Black woman in her late 30s, an independent insurance agent, sitting at a plain wooden table beside the window, on a phone call, writing a short note in a plain open notebook with a pencil, calm and attentive. A ceramic mug, a small potted fern, a slate-blue wool cardigan, pale sea-glass green painted wall behind her. Quiet, orderly, lived-in small office in a Brooklyn brownstone. Muted palette of slate blue, sea-glass green, fog gray with one small coral accent (a coral notebook cover). Landscape composition with calm negative space on the left. Shallow depth of field, fine film grain, candid and unposed. No readable text, no screens showing content, no logos, no brand names, no signage.

**coral-umbrella.webp** (1024×1024)
> Editorial still-life photograph, soft overcast natural light. A coral-colored folded umbrella with water droplets leaning against a pale sea-glass green painted wooden wall beside a brownstone doorway, a worn stone step, a small terracotta pot with rosemary, rain droplets catching the light. Calm, quiet, minimal, real materials, imperfect styling. Muted palette of sea-glass green, fog gray, slate blue shadows and the single coral umbrella. Square composition, shallow depth of field, fine film grain. No text, no numbers, no logos, no signage, no brand names.

## Fonts and licenses

Self-hosted from `public/fonts/` (from Fontsource), preloaded in `src/routes/__root.tsx`:

- **Bitter** (display, headings and almanac), weights 400, 400 italic, 500, 600, 700.
  SIL Open Font License 1.1, see `public/fonts/bitter-license.txt`.
- **Rubik** (UI, labels and body), variable weight. SIL Open Font License 1.1, see
  `public/fonts/rubik-license.txt`.
