# Hollis Dental Studio: dental practice template

A website and a front-desk dashboard for a small dental practice (written for Brooklyn,
works anywhere). Built on the FunnelStreams AI Studio scaffold: TanStack Start, React 19,
Vite. "Hollis Dental Studio" and every contact detail are placeholders.

Direction: Scandinavian calm. Gloock (display) with Nunito Sans (text), big quiet type,
generous whitespace, soft sage panels on a porcelain page, deep spruce text, warm sand.
The signature detail is the **appointment card**: every service page ends with a perforated
card (rounded corners, a dashed tear line with two round notches). The sand stub on the
left fills in as the patient types (service, name, new or existing, call window) and the
right side holds the callback form. The dashboard rows and the passcode screen reuse the
same stub and tear line.

## The request flow (public site, `/`)

1. The home page lists the five services. Each one opens its own **service page**:
   `#service-cleanings`, `#service-whitening`, `#service-aligners`, `#service-implants`,
   `#service-emergency` (link straight to these from ads and emails).
2. A service page has the plain-English description, "What to expect", a note from the
   front desk, and ends with the **appointment card** callback form: new or existing
   patient, name, phone, best time to call, insurance (optional), email (optional), note.
   The emergency page shows "call us first" with the phone number at the top.
3. The form validates (name, a 10-digit phone, patient type, best time), then calls
   `submitLead()` with:
   - `kind: "callback"`
   - `pipeline: "emergency"` for emergency visits, otherwise `"callbacks"`
   - `details: { service, patientType, insurance, bestTime }`
   - `message`: the patient's note
4. The card's stub switches to "Callback requested" and the right side thanks them and
   repeats the service and call window.

## The dashboard (`/dashboard`)

Made for the front desk, with big numbers and roomy rows.

- **Big number:** new-patient callbacks waiting (new patients whose request is New or Left
  voicemail), with a quiet row: open emergency requests, today's list, follow-ups set later.
- **Callback requests by status:** a board of tiles that doubles as the filter. Call back
  today, New, Called, Left voicemail, Booked in our scheduler, Not booked, All, each with
  its count.
- **List:** each request is a small appointment card: wait time on the sand stub, name,
  service and patient type, best time, status. "Call back today" puts emergencies on top,
  then the longest wait first.
- **Drawer per request:** contact, service, patient type, insurance, best time, their note,
  a call script hint for that service, status buttons, follow-up date and notes. The
  **Booked in our scheduler** form takes the date and time staff made in their existing
  scheduler, writes it into the notes and marks the request booked.
- Demo mode (no Cloud yet, or the static preview) shows sample requests with a "Sample
  data" label and a "Reset samples" button.
- When `STAFF_PASSCODE` is set, a passcode screen (with a show-passcode eye) guards it.

Statuses saved in the database: `new`, `called`, `voicemail`, `booked`, `not_booked`.
Rename the labels in `STATUSES` at the top of `src/dashboard/Dashboard.tsx`.

## Rebrand it

| What | Where |
| --- | --- |
| Colors, fonts, corner radius (site and dashboard) | `src/site/theme.css`, the variables at the top |
| Business name, phone, email, address, hours, SEO title | `src/brand.ts` |
| Services, their pages, front-desk notes and call script hints | `src/site/services.ts` |
| First-visit steps, studio copy, FAQ | `src/site/Site.tsx` (search for `EDIT:`) |
| Call windows offered on the card | `TIMES` in `src/site/AppointmentCard.tsx` |
| Sample dashboard rows | `src/dashboard/sample.ts` |
| Photos | `public/images/` (same file names), sources in `src/lib/photo-sources.ts` |

Placeholders that need real content before launch are shown as dashed boxes: a real patient
quote (with permission) and the list of insurance plans you accept. Do not add reviews,
ratings or claims you can't back up. A service's `label` is saved on every request, so keep
it stable once requests are coming in.

## Setup and secrets

- **AI Studio Cloud** must be enabled, and `supabase/migrations/*_leads.sql` applied, so
  requests are stored in the `leads` table. Without it the site still works in demo mode
  (requests stay in that browser only).
- **`STAFF_PASSCODE`** secret gates `/dashboard`. Set it before going live.
- **Optional HighLevel:** set `HIGHLEVEL_PIT` and `HIGHLEVEL_LOCATION_ID` and each request is
  also sent to HighLevel as a contact with a note.
- **Photos:** run `node scripts/fetch-images.mjs` once to download the three generated photos
  listed in `src/lib/photo-sources.ts` into `public/images/`. Until then the site loads them
  from the generated links, which expire after 30 days, so do this before launch.
- Static preview: `npx vite build --config preview/vite.config.ts` writes `preview-dist/`.
  The dashboard is at `#/dashboard` there; in the real app it is `/dashboard` (linked only
  from the small "Staff" link in the footer).

## Photo briefs

All three were generated at quality "high", webp. Re-shoot with these prompts.

**waiting-nook.webp** (1536x1024, home hero)
> Editorial photograph of a quiet waiting nook in a small Scandinavian-style dental studio in Brooklyn. A woman in her forties with short natural gray hair, wearing an oatmeal knit sweater, sits on a low pale oak bench with a sage green linen cushion, holding a ceramic cup of tea, looking calmly out a tall window. Warm porcelain-white plaster walls, a warm sand-colored wool rug, a single dried branch in a stoneware vase. Soft diffuse northern window light, very generous empty wall space on the right half of the frame, calm and minimal. Real skin texture, unposed. No dental equipment visible, no text, no logos, no signage. 35mm lens, muted natural color grade with soft greens and warm sand tones.

**consult-table.webp** (1024x1536, The studio)
> Candid editorial photograph of a consultation in a calm, minimal dental studio: a female dentist in her thirties with braids pulled back, wearing a warm sand-colored work jacket, sits across a small round pale oak table from a woman patient in her late twenties in a soft cream blouse; they are talking and the patient is laughing softly. A sage green wall behind them, a linen curtain, a small ceramic water carafe and two glasses on the table. Soft side window light, real skin texture, shallow depth of field, unposed, warm and reassuring. No dental chair in frame, no text, no logos, no screens, no signage. Portrait orientation with quiet space at the top. 50mm lens, muted natural color grade.

**linen-still.webp** (1024x1024, Insurance and practical questions)
> Minimal still-life photograph on a warm sand-colored linen surface: a folded sage green cotton towel, a small matte porcelain-white ceramic cup, a sprig of fresh olive leaves, and a soft shadow from a window falling diagonally across. Scandinavian calm, lots of empty negative space, warm afternoon light, real textile texture. No people, no dental tools, no teeth, no text, no writing, no logos, no paper cards. Square composition, top-down three-quarter angle, 50mm lens, muted natural color grade in sage, porcelain and sand.

## Font licenses

Self-hosted from Fontsource, latin subsets only, in `public/fonts/`:

- Gloock 400, SIL Open Font License 1.1, `public/fonts/gloock-license.txt`
- Nunito Sans (variable, roman and italic), SIL Open Font License 1.1, `public/fonts/nunito-sans-license.txt`
