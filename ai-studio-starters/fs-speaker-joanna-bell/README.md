# Joanna Bell · Faith and purpose speaker site (template 05)

A 5-page speaker website plus a private booking dashboard, built as an AI Studio project (TanStack Start, React 19, Vite).

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page: phone, email, city, one-sheet
and reel. Bio facts, client names, quotes and past events are left out until there are real ones to add in
`src/site/pages/*.tsx`. Until AI Studio Cloud is on, a sent inquiry is kept only in the visitor's own browser and does
not reach you. Turn Cloud on before you share the site.

## Design
- Type: EB Garamond (display and text) and Jost (labels and nav), self-hosted in `public/fonts/` with OFL license files.
- Palette: midnight navy #1A2238, linen #F3EEE4, candle gold #C9A24B.
- Layout: centered-axis "book pages" broken by off-axis numbered margin notes (like verse markers), with one illuminated initial per page.
- No stock or generated photos.

## Pages
- `/` Home: hero, intro, signature talks, path to booking.
- `/about` About: story in her voice, values, how she works with event planners.
- `/talks` Talks: four talks with promise, who it is for and formats (edit `src/site/talks-data.ts`).
- `/media` Media kit: short and long bio with Copy buttons, stage introduction, topics, AV needs, reel and one-sheet once added.
- `/book` Book: inquiry form with validation. Sends `submitLead({ kind: "booking", pipeline: "sales", ... })`, then shows a thank-you screen.
- `/dashboard` Booking inquiries dashboard (passcode, demo mode, drawer). Statuses: New inquiry, Call booked, Proposal sent, Following up, Confirmed, Declined. Sample rows in `src/dashboard/sample.ts` are invented.

## Rebrand
1. `src/brand.ts`: name, title, description, contact details.
2. `src/site/theme.css`: colors and fonts (top of file). Dashboard colors map from the same variables.
3. Copy lives in `src/site/pages/*.tsx` and `src/site/talks-data.ts`.
4. `public/favicon.svg` and font preloads in `src/routes/__root.tsx`.

Form data goes to AI Studio Cloud (Supabase `leads` table) when Cloud is on, otherwise to this browser's storage (demo mode).
