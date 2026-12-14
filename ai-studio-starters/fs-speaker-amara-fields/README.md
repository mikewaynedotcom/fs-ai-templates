# Amara Fields · Speaker site template (women's health at work)

A five-page speaker website plus a private booking-inquiry dashboard, built as an AI Studio project (TanStack Start, React 19, Vite).
Amara Fields is a placeholder speaker. Every bio fact, credential and quote slot is marked as a placeholder.

## Pages
- `/` Home: hero, introduction, signature talks list, path to booking
- `/about` About: story in her voice, values, how she works with event planners
- `/talks` Talks: four keynotes and workshops with promise, audience and formats
- `/media` Media kit: short and long bio with Copy buttons, headshot and video slots, topics, AV needs, one-sheet slot
- `/book` Booking inquiry form with validation and a success screen
- `/dashboard` Staff dashboard for booking inquiries (demo mode with sample data, passcode, drawer)

## Design
Research-paper layout: a narrow section gutter, a wide body column and a sidenote column.
Signature detail: numbered footnote markers in the body text that open their note on hover or tap, with matching numbered sidenotes in the margin.
Type: Newsreader (display) and Public Sans (text), self-hosted in `public/fonts/` with OFL licenses.

## Form
`src/site/pages/Book.tsx` calls `submitLead({ kind: "booking", pipeline: "sales", ... })` from `src/lib/leads.ts`.
Event fields go into `details` (event, organization, date, city, audience, format, budget).

## Dashboard
Statuses: New inquiry, Call booked, Proposal sent, Following up, Confirmed, Declined.
Sample rows in `src/dashboard/sample.ts` are fictional and labeled as sample data.

## Rebrand
1. `src/brand.ts`: name, title, description, contact details
2. `src/site/theme.css`: colors and fonts
3. `src/site/Layout.tsx`: talk list (`TALKS`) and nav
4. Page copy in `src/site/pages/`
5. `public/favicon.svg`
