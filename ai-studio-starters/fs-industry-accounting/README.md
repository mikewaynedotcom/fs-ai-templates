# Fairweather Books & Tax · bookkeeping and tax firm template

A working AI Studio project (TanStack Start + React 19 + Vite) for an accounting, tax, bookkeeping
and payroll practice in Brooklyn. "Fairweather Books & Tax" is a placeholder name.

Design direction: **ledger book**. Ruled paper with a red margin rule, sections set as ledger
"accounts" with column headers and right-aligned figures, a tax-season date strip, and red-pencil
check marks and circles drawn by hand in SVG.

## What's in it

### The public site (`/`)
One long page: hero, tax-season date strip ("Check this year's dates"), services ledger,
how a consultation goes, placeholder blocks for a real client quote and real credentials,
the consultation form, and a band inviting past clients to book next season.

**Flow 1: bookkeeping consultation** (in-page, `src/site/Forms.tsx`)
1. Your books today: business type, rough monthly transactions, current tool
   (spreadsheet, QuickBooks, Xero, shoebox, other), months behind, payroll needed.
2. How to reach you: name, business name, email or phone, best time to call, a note.
3. Success, with a short ledger summary of their answers.

Saved with `submitLead({ kind: "consultation", pipeline: "new-clients", status: "new", details })`.

**Flow 2: book your next tax season** (`/?season=book`)
This is the link the firm sends to past tax clients. It opens a focused booking view: name,
email, phone, return type (personal, business, both), preferred month, anything new this year.
Saved with `submitLead({ kind: "season-booking", pipeline: "returning", status: "booked" })`.
The "Past clients" link in the menu and the teal band on the home page open the same view.

### The staff dashboard (`/dashboard`)
- **Big number:** past clients booked for next season (Booked + Documents in + Filed), out of
  everyone on the Next season list.
- Quiet secondary row: consultations to call, follow-ups due, invited but not booked yet.
- **Consultations to call** (pipeline `new-clients`): defaults to "To call" (everything New, plus
  anything with a follow-up date due today or overdue). Statuses: New → Called →
  Consultation booked → Engaged / Not a fit.
- **Next season** (pipeline `returning`). Statuses: Invited → Booked → Documents in → Filed.
- **Invite past clients** helper: shows the copyable season link, a copyable invite message,
  and a small form that adds a past client as "Invited" (`submitLead` with pipeline `returning`,
  status `invited`, source `staff invite`).
- Click any row to open the drawer: contact links, their answers, status, follow-up date, notes.
- In demo mode a "Sample data" label and "Reset samples" button show. Sample rows live in
  `src/dashboard/sample.ts` and are invented requests, never reviews.

The public site only links to the dashboard through the small "Staff" link in the footer.

## Rebrand it
- `src/site/theme.css`: every color and font for the site and dashboard, in CSS variables
  at the top (`--fw-paper`, `--fw-ledger`, `--fw-teal`, `--fw-pencil`, `--fw-red`, fonts, rule height).
- `src/brand.ts`: business name, SEO title and description, theme color, phone, email, address,
  hours. All contact details are placeholders.
- `src/site/Site.tsx`: copy, services, consultation steps and tax dates. Look for `{/* EDIT: */}`.
- `src/site/options.ts`: form choices and status names.
- Photo slots: `hero-kitchen-table.webp`, `ledger-closeup.webp`, `office-corner.webp` in
  `public/images/`. Swap a file with the same name and size ratio, or change the `name` prop on `<Photo>`.
- Replace the dashed placeholder blocks with a real client quote and the credentials you actually
  hold. Do not invent reviews, ratings or badges.
- Tax dates are typical federal dates. They move when they fall on a weekend or holiday; check them
  every year.

## Setup, environment and secrets
1. Enable **AI Studio Cloud** for the project and apply `supabase/migrations/*_leads.sql`
   (creates the `leads` table). Without Cloud the site runs in demo mode and keeps requests in
   the visitor's browser only.
2. Set the **`STAFF_PASSCODE`** secret. It gates `/dashboard` with a calm passcode screen.
3. Optional: set **`HIGHLEVEL_PIT`** and **`HIGHLEVEL_LOCATION_ID`** to forward each request to
   HighLevel as a contact with a note.
4. Run `node scripts/fetch-images.mjs` to pull any generated photos listed in
   `src/lib/photo-sources.ts` into `public/images/` (the three photos are already in the repo;
   the script skips files that exist).

Checks: `npx tsc --noEmit`, `npx vite build`, and `npx vite build --config preview/vite.config.ts`
for a static preview in `preview-dist/` (dashboard at `#/dashboard` there).

## Photo briefs
Generated with gpt-image (quality high, webp). Re-shoot with these prompts.

**hero-kitchen-table.webp** (1024x1536)
> Editorial documentary photograph, natural window light. A Black woman in her late thirties, owner of a small bakery business, sits at a worn wooden kitchen table in a sunlit Brooklyn apartment, sorting a loose stack of paper receipts beside an open laptop and a ceramic mug of tea. She is focused, relaxed, mid-task, looking down at the receipts, not at the camera, no posed smile. Set dressing in muted teal and soft sage green: a deep teal cardigan, a pale green linen tablecloth corner, a small potted herb on the sill, warm cream walls. Real imperfect details: creased receipts, a pencil, a paper clip, a rubber band, crumbs of light dust in the sunbeam. Shot on 50mm, shallow depth of field, gentle film grain, honest color. Vertical composition with calm negative space in the upper third. No readable text anywhere, no logos, no screens showing content (laptop screen angled away), no brand names.

**ledger-closeup.webp** (1536x1024)
> Editorial still-life photograph, top-down at a slight angle, soft natural daylight from a window. An open bound ledger notebook with faint pale green ruled pages and a thin red margin line, a sharpened yellow-free graphite pencil (natural wood, unpainted) resting across the pages, a small vintage desktop calculator in off-white beside it, a paper clip, a folded receipt. Pencil marks on the page are soft, illegible smudges and faint strokes only, absolutely no readable numbers, letters or text. Calculator display is blank. Palette: paper cream, pale ledger green, deep teal fabric under the notebook, pencil gray. Real texture: paper grain, slight page curl, eraser crumbs. Shallow depth of field, calm, quiet, film grain. Wide landscape composition with empty space on the left side. No logos, no brand names.

**office-corner.webp** (1024x1024)
> Editorial interior photograph, natural afternoon light. A calm corner of a small modern bookkeeping office in an older Brooklyn building: a plain light-oak desk against a wall painted soft sage green, a deep teal upholstered chair, a trailing pothos and a tall snake plant in clay pots, open shelving with neat stacks of paper file folders in cream and muted green, a desk lamp, a mug, a closed laptop. Tall window with sheer curtain casting soft light. Lived-in, tidy but real: a sweater on the chair back, a few loose papers. No people. No readable text on folders or anywhere, no logos, no brand names, no artwork with text. Shot on 35mm, gentle film grain, honest muted color in teal, green, cream and warm wood.

## Fonts and licenses
Self-hosted from `public/fonts/` (latin subsets from Fontsource), all under the SIL Open Font
License 1.1. License texts are next to the files:
- Instrument Serif (display): `instrument-serif-license.txt`
- Public Sans (text): `public-sans-license.txt`
- JetBrains Mono (figures and dates, tabular numbers): `jetbrains-mono-license.txt`
