# Penrose & Hart Accounting · accounting, tax, bookkeeping and payroll template

A working AI Studio project (TanStack Start + React 19 + Vite) for an accounting, tax, bookkeeping
and payroll firm in Brooklyn. "Penrose & Hart Accounting" is a placeholder name.

Design direction: **year at a glance**. The site is organized around a printed wall calendar:
mint paper, charcoal hairline rules, a 12-column grid whose columns read as months, and coral
pen rings around the filing dates that matter. The consultation summary prints on a strip of
receipt tape with torn ends.

## What's in it

### The public site (`/`)
1. **Hero** with a live "Next date on our calendar" line (the next circled date from today).
2. **The year at a glance** (signature): twelve month sheets with real day grids for the coming
   tax year. Key dates are circled in coral with plain labels ("Quarterly estimate due",
   "Sales tax return due"). Dates that land on a weekend are shown on the Monday. Each month
   carries a one-line note on what the office is doing then.
3. **Services, month by month**: a year planner. Each service is a row, the twelve months are
   columns, and a teal bar shows when the work happens.
4. **How a consultation goes**, set as a day planner (Today, Next business day, That week, Within a week).
5. Dashed placeholder blocks for a real client quote and real credentials.
6. **Consultation request** with a live receipt tape beside the form that fills in as the visitor answers.
7. A teal band inviting past clients to book next season.

**Flow 1: bookkeeping consultation** (in-page, `src/site/Forms.tsx`)
1. Your books today: business type, rough monthly transactions, current tool
   (spreadsheet, QuickBooks, Xero, shoebox, other), months behind, payroll needed.
2. How to reach you: name, business name, email or phone, best time to call, a note.
3. Success, with the receipt tape summary of their answers.

Saved with `submitLead({ kind: "consultation", pipeline: "new-clients", status: "new", details })`.

**Flow 2: book your next tax season** (`/?season=book`)
The link the firm sends to past tax clients. It opens a focused booking view: name, email, phone,
return type (personal, business, both), and the appointment month picked from small calendar-page
tiles (January to April, or after an extension). The year calendar sits underneath.
Saved with `submitLead({ kind: "season-booking", pipeline: "returning", status: "booked" })`.
"Past clients" in the menu and the teal band on the home page open the same view.

### The staff dashboard (`/dashboard`)
- **Big number:** past clients booked for next season (Booked + Documents in + Filed), out of
  everyone on the Next season list. Quiet row: consultations to call, follow-ups due, invited but not booked.
- **The year by month:** twelve month cells. Each shows consultation requests received that month
  this year and past clients who picked that month for next season. Months with filing dates are
  ringed in coral. Pick a month to filter both lists; "After an extension" and "No month chosen yet"
  sit underneath.
- **Consultations to call** (pipeline `new-clients`): defaults to "To call" (everything New, plus
  anything with a follow-up date due today or overdue). Statuses: New, Called, Consultation booked,
  Engaged, Not a fit.
- **Next season** (pipeline `returning`). Statuses: Invited, Booked, Documents in, Filed.
- **Invite past clients:** the copyable season link, a copyable invite message, and a small form that
  adds a past client as Invited (`submitLead` with pipeline `returning`, status `invited`, source `staff invite`).
- Click any row for the drawer: contact links, their answers, status, follow-up date, notes.
- In demo mode a "Sample data" label and "Reset samples" button show. Sample rows live in
  `src/dashboard/sample.ts` and are invented requests, never reviews.

The public site links to the dashboard only through the small "Staff" link in the footer.

## Rebrand it
- `src/site/theme.css`: every color and font for the site and dashboard, in CSS variables
  (`--ph-mint`, `--ph-ink`, `--ph-teal`, `--ph-coral`, `--ph-tape`, fonts).
- `src/brand.ts`: business name, short name, SEO title and description, theme color, phone, email,
  address, hours. All contact details are placeholders.
- `src/site/calendar.ts`: the circled dates (`KEY_DATES`) and the one-line month notes (`MONTH_NOTES`).
  These are typical federal and New York quarterly sales tax dates. Holidays can move them, so check
  them every year.
- `src/site/Site.tsx`: copy, the services planner (`SERVICES`, with the months each one runs) and
  consultation steps. Look for `{/* EDIT: */}`.
- `src/site/options.ts`: form choices and status names.
- Photo slots in `public/images/`: `hero-two-women-table.webp` (2:3), `receipt-tape.webp` (3:2),
  `morning-desk.webp` (1:1). Swap a file with the same name and ratio, or change the `name` prop on `<Photo>`.
- Replace the dashed placeholder blocks with a real client quote and the credentials you actually
  hold. Do not invent reviews, ratings or badges.

## Setup, environment and secrets
1. Enable **AI Studio Cloud** for the project and apply `supabase/migrations/*_leads.sql`
   (creates the `leads` table). Without Cloud the site runs in demo mode and keeps requests in
   the visitor's browser only.
2. Set the **`STAFF_PASSCODE`** secret. It gates `/dashboard` with a calm passcode screen.
3. Optional: set **`HIGHLEVEL_PIT`** and **`HIGHLEVEL_LOCATION_ID`** to forward each request to
   HighLevel as a contact with a note.
4. Run `node scripts/fetch-images.mjs` to download the generated photos listed in
   `src/lib/photo-sources.ts` into `public/images/`. Until then `<Photo>` falls back to those
   links, which expire 30 days after Dec 13 2026, so run the script before then.

Checks: `npx tsc --noEmit`, `npx vite build`, and `npx vite build --config preview/vite.config.ts`
for a static preview in `preview-dist/` (dashboard at `#/dashboard` there).

## Photo briefs
Generated with gpt-image (quality high, webp). Re-shoot with these prompts.

**hero-two-women-table.webp** (1024x1536)
> Editorial documentary photograph, soft natural window light in a small Brooklyn storefront office in winter. Two women sit side by side at a pale wooden table, wall behind them painted soft mint green: one, a woman in her forties with natural curly hair wearing a deep teal sweater, is a bookkeeper calmly pointing at a paper folder; the other, a younger South Asian woman who owns a small flower shop, wears a cream apron and listens, relaxed, slight smile, neither looks at the camera. On the table: a few loose paper receipts, a closed deep teal file folder, a coral-colored pencil, a ceramic mug. Honest color in mint, teal, cream and warm wood with a small touch of coral. Shot on 50mm, shallow depth of field, gentle film grain. Vertical composition with calm negative space at the top. No readable text anywhere, no numbers, no logos, no screens, no brand names.

**receipt-tape.webp** (1536x1024)
> Editorial still-life photograph, top-down, soft diffuse daylight. On a pale mint green paper surface: a long curling strip of white adding-machine receipt tape unrolling diagonally across the frame, a small paper roll at one end, a coral-red wax pencil, a deep teal cloth-bound notebook closed, two brass paper clips, a folded cream envelope. The receipt tape is blank or shows only faint illegible dots, no readable numbers, letters or text. Palette: mint paper, charcoal, deep teal, coral accent, warm white. Wide landscape composition with open space on the right. Gentle film grain. No logos, no brand names.

**morning-desk.webp** (1024x1024)
> Editorial interior photograph, early morning winter light through a tall window in an older Brooklyn brownstone office. A plain light-oak desk against a pale mint green wall, a neat stack of deep teal and cream paper file folders, a coral ceramic mug with steam, reading glasses resting on a folder, a trailing pothos in a clay pot on the sill, a wool scarf over the chair back. No people. No readable text, no numbers, no calendars, no logos. Shot on 35mm, gentle film grain, muted mint, teal, cream, warm wood with one coral accent. Square composition.

## Fonts and licenses
Self-hosted from `public/fonts/` (latin subsets from Fontsource), under the SIL Open Font
License 1.1. License texts sit next to the files:
- Spectral (display and headings; 300, 400, 400 italic, 500): `spectral-license.txt`
- Libre Franklin (text, variable weight, tabular figures): `libre-franklin-license.txt`
