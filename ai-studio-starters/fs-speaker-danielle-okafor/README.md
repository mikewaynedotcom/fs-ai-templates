# Danielle Okafor · Speaker site template (03-money)

A five-page speaker website for an AI Studio project (TanStack Start, React 19, Vite). The speaker is a placeholder:
Danielle Okafor, speaker on financial confidence for women. Every bio fact, quote and past event is a marked placeholder.

Design: "fine ledger". Libre Caslon Display + IBM Plex Sans with tabular figures, forest #1F3A2E, cream #F5F0E3,
gold leaf #B8913A, ink #141A16. Each section reads like a page of a well-kept ledger: entry numbers, hairline rules,
two-column entries with right-aligned figures, double-ruled masthead and footer.

## Pages
- `/` Home: hero with photo and mini ledger, signature talks, placeholder proof, path to booking
- `/about` About: story in her voice, values, how she works with event planners
- `/talks` Talks: four keynotes and workshops with promise, audience and formats
- `/media` Media kit: short and long bio with Copy buttons, headshot and video slots, topics, AV needs, one-sheet placeholder
- `/book` Booking inquiry form with validation, sends `submitLead({ kind: "booking", pipeline: "sales", ... })`
- `/dashboard` Staff dashboard for booking inquiries (New inquiry, Call booked, Proposal sent, Following up, Confirmed, Declined), demo mode with sample data, passcode

## Rebrand
- `src/brand.ts`: name, title, description, contact (placeholders)
- `src/site/theme.css`: colors and fonts; `src/site/site.css`: layout
- `src/site/talks.ts`: talk titles and promises
- `src/lib/photo-sources.ts`: photo URLs (run `scripts/fetch-images.mjs` to save them locally; links expire after 30 days)
- `src/dashboard/sample.ts`: sample inquiries (invented)
- Fonts are self-hosted in `public/fonts/` with their OFL licenses.
