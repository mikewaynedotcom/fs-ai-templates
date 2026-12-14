# Noor Halvorsen · Speaker site template (02-wellbeing)

A five-page speaker website plus a private booking-inquiry dashboard, built as an AI Studio project
(TanStack Start, React 19, Vite). Noor Halvorsen is a placeholder speaker on women's wellbeing and
burnout recovery at work.

## Pages
- `/` Home: hero with arched portrait, intro, signature talks list, booking path.
- `/about` About: story in her voice, values, how she works with event planners. Bio facts are dashed PLACEHOLDER blocks.
- `/talks` Talks: four sessions with promise, who it's for, formats and takeaways (edit `src/site/talks-data.ts`).
- `/media` Media kit: short and long bio with Copy buttons, headshot and reel slots, topics, AV needs, one-sheet placeholder.
- `/book` Booking inquiry form with validation. Sends `submitLead({ kind: "booking", pipeline: "sales", ... })`, then a success screen.
- `/dashboard` Staff board for booking inquiries (passcode, demo mode with sample data, drawer).
  Statuses: New inquiry, Call booked, Proposal sent, Following up, Confirmed, Declined.

## Design
Gloock (display) and Figtree (text), self-hosted in `public/fonts/` with OFL licenses.
Palette: sage #8A9A7B, oat #EFE8DA, terracotta #B5603F, deep olive #2E3326.
Signature detail: the "breath line", a slow sine-wave rule that draws across section breaks
(`BreathLine` in `src/site/Layout.tsx`; static when the visitor prefers reduced motion).

## Rebrand
1. `src/brand.ts`: name, title, description, contact details.
2. `src/site/theme.css`: palette and fonts (the dashboard reads the same variables).
3. `src/site/talks-data.ts` and the page files in `src/site/pages/`.
4. Replace every dashed placeholder block with real quotes, past events and bio facts. Never invent them.
5. Photo: `src/lib/photo-sources.ts`. Run `scripts/fetch-images.mjs` to save it into `public/images/` (generated links expire after 30 days).
