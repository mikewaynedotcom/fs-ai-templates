# Priya Raman-Cole · Speaker site template (04-ai-future)

A five-page website for a professional speaker on AI and the future of work, plus a private booking dashboard.
Priya Raman-Cole is a placeholder name. All bio facts, contact details and sample inquiries are placeholders.

Built on AI Studio (TanStack Start, React 19, Vite).

## Pages
- `/` Home: hero, short intro, signature talks, a sample run sheet, past-events placeholders, booking path
- `/about` About: her story in first person, values, how she works with event planners
- `/talks` Talks: four sessions, each with a one-line promise, who it is for, formats and a timed run sheet
- `/media` Media kit: short and long bio with Copy buttons, headshot and reel slots, topics, AV needs, one-sheet slot
- `/book` Book: booking inquiry form with validation and a thank-you screen
- `/dashboard` Staff dashboard for booking inquiries (passcode protected, demo mode with sample data)

## Design
Strict 12-column Swiss grid, hairline rules, numbered sections, everything flush left.
Type: Instrument Serif (display) and Instrument Sans (text), self-hosted in `public/fonts/` (SIL OFL, see LICENSE-OFL.txt).
Palette: black #000, paper #F4F2EE, one signal vermilion #E2401C.
Signature detail: every talk has a time-coded run sheet (00:00, 12:30, 31:00) with a slim progress rule
showing each segment's share of the running time (`src/site/RunSheet.tsx`).

## The form
`src/site/pages/Book.tsx` calls `submitLead({ kind: "booking", pipeline: "sales", ... })` from `src/lib/leads.ts`.
With AI Studio Cloud connected it saves to the leads table; without it, it runs in demo mode.
Detail keys are shared with the dashboard: project = event name, organization, start = event date,
address = city or virtual, quote_amount = audience size, contact_by = format, budget.

## Dashboard
Statuses: New inquiry, Call booked, Proposal sent, Following up, Confirmed, Declined.
"Waiting" = Proposal sent + Following up. "To answer" = New inquiry + Call booked.
Sample rows live in `src/dashboard/sample.ts` and are fictional.

## How to rebrand
1. `src/brand.ts`: name, title, description, phone, email, city.
2. `src/site/theme.css`: the three colors and two fonts (also maps the dashboard tokens).
3. `src/site/talks.ts`: talk titles, promises, formats and run-sheet segments.
4. Replace every dashed placeholder block (headshots, reel, past events, client quote, one-sheet, bio facts) with real material.
5. Photos: add files to `public/images/` or URLs to `src/lib/photo-sources.ts` and use `<Photo name alt />`.
6. `public/favicon.svg`.
