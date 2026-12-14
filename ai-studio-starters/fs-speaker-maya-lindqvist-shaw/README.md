# Maya Lindqvist-Shaw · Speaker site template (07-communication)

A five-page website for a speaker on communication and hard conversations at work, built as an AI Studio project
(TanStack Start, React 19, Vite). Maya is a placeholder speaker; every bio fact, contact detail and quote slot is marked.

## Design
- Type: Bricolage Grotesque (display) + Literata (text), self-hosted in `public/fonts/` with OFL license files.
- Palette: cobalt #1D3FBF, butter #F6E7A1, off-white #FBFAF6, ink #111.
- Layout system: interview transcript. Speaker labels sit in a left column, the words in a right column.
- Signature detail: Maya's own lines set as a transcript with timestamps in the margin (`<Line>` in `src/site/Layout.tsx`).
  Only her words are used. No invented quotes from anyone else.

## Pages
- `/` Home: hero, transcript excerpt, three signature talks, "Bring her to your event" path to /book.
- `/about` About: her story in her voice, values, how she works with event planners. Placeholder bio facts marked.
- `/talks` Talks: four talks with promise, who it's for and formats (`src/site/talks.ts`).
- `/media` Media kit: short and long bio with Copy buttons, headshot and reel slots, topics, AV needs, one-sheet placeholder.
- `/book` Book: inquiry form with validation. Sends `submitLead({ kind: "booking", pipeline: "sales", ... })`, then shows a thank-you screen.
- `/dashboard` Staff dashboard for booking inquiries (passcode, demo mode, drawer). Statuses: New inquiry, Call booked,
  Proposal sent, Following up, Confirmed, Declined. Sample rows in `src/dashboard/sample.ts` are clearly marked sample data.

## Form and data
With AI Studio Cloud enabled, inquiries go to the Supabase `leads` table. Without it (demo mode) they stay in the browser's
localStorage and the dashboard starts with the sample rows.

## Rebrand
1. `src/brand.ts`: name, title, description, phone, email, city.
2. `src/site/theme.css`: colors and fonts (dashboard colors are mapped from the same variables).
3. `src/site/talks.ts`: talk titles, promises, formats.
4. Replace every dashed placeholder block (client quote, bio facts, headshots, reel, one-sheet).
5. Photo: `src/lib/photo-sources.ts` lists one generated portrait (fictional person). Run `scripts/fetch-images.mjs`
   to save it into `public/images/` before the generated link expires (30 days).
6. `public/favicon.svg` and font preloads in `src/routes/__root.tsx`.
