# Lena Marchetti, storyteller (speaker site template 09)

A 5-page speaker website built as a printed book: every page is a chapter with a chapter number, a running head at the top and a folio page number at the foot. Placeholder speaker: Lena Marchetti.

Pages: Home (`/`), About (`/about`), Talks (`/talks`), Media kit (`/media`), Book (`/book`). Staff board: `/dashboard`.

- Booking form (`src/site/pages/Book.tsx`) validates and calls `submitLead({ kind: "booking", pipeline: "sales", ... })`, then shows a thank-you screen. Without AI Studio Cloud it runs in demo mode.
- Dashboard lists booking inquiries with statuses New inquiry, Call booked, Proposal sent, Following up, Confirmed, Declined. Sample rows in `src/dashboard/sample.ts` are invented.
- Fonts: Bodoni Moda + Hanken Grotesk, self-hosted in `public/fonts` (OFL).

## Rebrand
1. `src/brand.ts`: name, contact, SEO text.
2. `src/site/theme.css`: colors and fonts.
3. `src/site/talks-data.ts`: talks.
4. Replace every dashed placeholder block (quotes, past events, bio facts, headshots, video, one-sheet) with real material. Never publish invented quotes or clients.
