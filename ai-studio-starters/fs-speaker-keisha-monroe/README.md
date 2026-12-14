# Keisha Monroe · Speaker site template (10-performance)

Five-page speaker site for a (placeholder) speaker on performance and mindset under pressure. AI Studio project, TanStack Start + React 19 + Vite.

Design: swim-lane layout (full-width bands with lane numbers), lane-rope dividers, split-time lists for talk segments.
Type: Big Shoulders Display + Source Serif 4 (self-hosted OFL, public/fonts). Palette: pool blue #0E6BA8, white, lane red #D7263D, deep navy #0B1F33.

## Pages
- `/` Home · `/about` About · `/talks` Talks · `/media` Media kit (bios with Copy, headshot/video slots, AV needs) · `/book` Booking inquiry form
- `/dashboard` Booking inquiries dashboard (demo mode with sample data, passcode, drawer)

## Form
`/book` validates and calls `submitLead({ kind: "booking", pipeline: "sales", ... })` from src/lib/leads.ts. Inquiries show on `/dashboard`.

## Rebrand
Edit src/brand.ts (name, contact), src/site/theme.css (colors, fonts), src/site/talks.ts (talks and split times), page copy in src/site/pages. Replace every dashed placeholder block with real facts only.
