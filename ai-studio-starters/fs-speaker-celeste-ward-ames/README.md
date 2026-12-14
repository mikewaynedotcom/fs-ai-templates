# Celeste Ward-Ames · speaker site template (01-leadership)

A five-page website for a leadership and resilience keynote speaker, plus a private booking dashboard.
Celeste Ward-Ames is a placeholder name. Every bio fact, quote slot and contact detail is a placeholder.

## Design
Editorial magazine system on an asymmetric 12-column grid with a generous left margin.
Type: Cormorant Garamond (display) and Manrope (text), self-hosted in public/fonts with their OFL licenses.
Palette: oxblood #5A1A1F, bone #F2ECE2, ink #1B1714, muted brass #A88A55.
Signature detail: a "stage cue" margin column. Each section carries a small numbered cue (Cue 01, Cue 02)
like a theatre prompt book.

## Pages
- `/` Home: hero, intro with drop cap, signature talks, proof placeholders, booking call to action
- `/about` About: her story in her voice, values, how she works with event planners
- `/talks` Talks: four talks with promise, audience and formats
- `/media` Media kit: short and long bio with Copy buttons, headshot and reel slots, topics, AV needs, one-sheet placeholder
- `/book` Booking inquiry form with validation and a success screen
- `/dashboard` Staff dashboard for booking inquiries (passcode, demo mode with sample data)

## Form
`src/site/pages/Book.tsx` calls `submitLead({ kind: "booking", pipeline: "sales", ... })` from `src/lib/leads.ts`.
Event details go in `details`. Without AI Studio Cloud configured it runs in demo mode.

## Dashboard
Statuses: New inquiry, Call booked, Proposal sent, Following up, Confirmed, Declined.
Sample rows in `src/dashboard/sample.ts` are fictional and marked as sample data.

## Rebrand
1. `src/brand.ts`: name, title, description, contact details.
2. `src/site/theme.css`: colors and fonts at the top.
3. `src/site/talks.ts`: talk titles and promises.
4. Replace dashed placeholder blocks with real quotes, past events, headshots and video.
5. `public/favicon.svg`.
