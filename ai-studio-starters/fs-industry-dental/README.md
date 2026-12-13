# Ondine Dental Studio: dental practice template

A one-page website and a front-desk dashboard for a small dental practice (written for
Brooklyn, works anywhere). Built on the FunnelStreams AI Studio scaffold: TanStack Start,
React 19, Vite. "Ondine Dental Studio" and every contact detail are placeholders.

Direction: calm Scandinavian clinic. Epilogue (heavy display) with Karla (text), soft sage,
milk, deep spruce, sand and a little coral. The signature detail is a thin "smile arc" line
that underlines key headings, draws the first-visit timeline and sits under the dashboard's
big number, plus handwritten comfort notes in Reenie Beanie.

## The request flow (public site, `/`)

1. A visitor opens **Services** and picks one in the service switcher (tabs, one service at
   a time): Cleanings and checkups, Whitening, Clear aligners, Implants, Emergency visits.
   Link straight to one with `#service-whitening`, `#service-aligners` and so on.
2. Each service has its own **Request a callback** form: new or existing patient, name,
   phone, best time to call, insurance (free text, optional), email (optional) and a short
   note. The emergency service shows a "call us now" line with the phone number first.
3. The form validates (name, a 10-digit phone, patient type, best time), then calls
   `submitLead()` with:
   - `kind: "callback"`
   - `pipeline: "emergency"` for emergency visits, otherwise `"callbacks"`
   - `details: { service, patientType, insurance, bestTime }`
   - `message`: the patient's note
4. The visitor sees a thank-you state that repeats the service and their call window.

## The dashboard (`/dashboard`)

Made for the front desk.

- **Big number:** new-patient callbacks waiting (new patients whose request is New or Left
  voicemail).
- **Quiet row:** open emergency requests, how many are on today's list, follow-ups set for
  later.
- **Main list: Call back today.** Every open request that is New, or whose follow-up date is
  today or past. Emergencies sit on top, then the longest wait first.
- **Filter tabs:** Call back today, New, Called, Left voicemail, Booked in our scheduler,
  Not booked, All.
- **Drawer per request:** contact, service, patient type, insurance, best time, their note,
  a call script hint for that service, status buttons, follow-up date and notes. The
  **Booked in our scheduler** button takes the appointment date and time staff made in
  their existing scheduler, writes it into the notes and marks the request booked.
- Demo mode (no Cloud yet, or the static preview) shows 10 sample requests with a "Sample
  data" label and a "Reset samples" button.
- When `STAFF_PASSCODE` is set, a calm passcode screen guards the dashboard.

Statuses saved in the database: `new`, `called`, `voicemail`, `booked`, `not_booked`.
Rename the labels in `STATUSES` at the top of `src/dashboard/Dashboard.tsx`.

## Rebrand it

| What | Where |
| --- | --- |
| Colors and fonts (site and dashboard) | `src/site/theme.css`, the variables at the top |
| Business name, phone, email, address, hours, SEO title | `src/brand.ts` |
| Services, their copy, comfort notes and call script hints | `src/site/services.ts` |
| Comfort list, first-visit steps, team copy, FAQ | `src/site/Site.tsx` (search for `EDIT:`) |
| Call windows offered on the form | `TIMES` in `src/site/CallbackForm.tsx` |
| Sample dashboard rows | `src/dashboard/sample.ts` |
| Photos | `public/images/` (same file names), sources in `src/lib/photo-sources.ts` |

Placeholders that need real content before launch are shown on the page as dashed boxes:
a real patient quote (with permission) and the list of insurance plans you accept. Do not
add reviews, ratings or claims you can't back up.

## Setup and secrets

- **AI Studio Cloud** must be enabled, and `supabase/migrations/*_leads.sql` applied, so
  requests are stored in the `leads` table. Without it the site still works in demo mode
  (requests stay in that browser only).
- **`STAFF_PASSCODE`** secret gates `/dashboard`. Set it before going live.
- **Optional HighLevel:** set `HIGHLEVEL_PIT` and `HIGHLEVEL_LOCATION_ID` and each request is
  also sent to HighLevel as a contact with a note.
- **Photos:** `node scripts/fetch-images.mjs` downloads every generated photo listed in
  `src/lib/photo-sources.ts` into `public/images/`. The three photos are already in
  `public/images/`; the generated links expire after 30 days.
- Static preview: `npx vite build --config preview/vite.config.ts` writes `preview-dist/`.
  The dashboard is at `#/dashboard` there; in the real app it is `/dashboard` (linked only
  from the small "Staff" link in the footer).

## Photo briefs

All three were generated at quality "high", webp. Re-shoot with these prompts.

**studio-room.webp** (1536x1024, hero)
> Art-directed editorial interior photograph of a bright, calm dental treatment room in a small Brooklyn studio practice. Soft sage green painted walls, pale oak wood cabinetry and a wood-slat detail, a modern cream dental chair, a tall leafy potted plant in a sand-colored ceramic pot, a deep spruce-green linen cushion on a bench, milky white surfaces. Soft natural window light from the left, gentle shadows, real photographic detail, slight imperfect real styling (a folded towel, a glass of water). No people. Calm Scandinavian clinic mood. Wide composition with quiet negative space on the left third of the frame for text. No text, no logos, no signage, no brand names. Shot on a 35mm lens, muted natural color grade.

**patient-hygienist.webp** (1024x1536, The studio)
> Candid editorial photograph inside a calm, bright dental studio: a woman patient in her late thirties with natural curly hair, seated upright in a cream dental chair, smiling naturally mid-conversation with a female dental hygienist who sits beside her on a stool wearing soft sage-green scrubs, holding a small paper cup of water, both relaxed, not looking at the camera. Sage green wall behind, pale oak wood details, a plant softly out of focus. Natural window light, real skin texture, unposed, genuine warmth, imperfect real moment. Portrait orientation with some quiet headroom at the top. No text, no logos, no signage, no brand names. 50mm lens, shallow depth of field, muted natural color grade.

**reception-desk.webp** (1024x1024, Insurance and practical bits)
> Close editorial detail photograph of a warm reception desk in a small calm dental studio. A curved desk front in pale sand-colored plaster with a pale oak top, a deep spruce-green ceramic cup holding a few pens, a small stack of blank cream appointment cards with nothing printed on them, a sprig of eucalyptus in a small glass vase, a soft linen texture, a wall in sand and muted sage tones behind. Low warm afternoon window light raking across the surfaces, real photographic texture and dust-free but imperfect styling. Square composition with calm negative space in the upper area. No people. No text, no writing, no logos, no signage, no screens, no brand names. 50mm lens, shallow depth of field, muted natural color grade.

## Font licenses

Self-hosted from Fontsource, latin subsets only, in `public/fonts/`:

- Epilogue (variable), SIL Open Font License 1.1, `public/fonts/epilogue-license.txt`
- Karla (variable, roman and italic), SIL Open Font License 1.1, `public/fonts/karla-license.txt`
- Reenie Beanie, SIL Open Font License 1.1, `public/fonts/reenie-beanie-license.txt`
