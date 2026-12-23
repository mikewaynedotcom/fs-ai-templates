# Celeste Ward-Ames · speaker site template (01-leadership)

A five-page website for a leadership and resilience keynote speaker, plus a private booking dashboard.

## What the owner fills in
A blank value (`""`) in `src/brand.ts` keeps that line, link or section off the page: phone, email, city, one-sheet
and reel. Bio facts, client names, quotes and past events are left out until there are real ones to add in
`src/site/pages/*.tsx`. Until AI Studio Cloud is on, a sent inquiry is kept only in the visitor's own browser and does
not reach you. Turn Cloud on before you share the site.

## Design
Editorial magazine system on an asymmetric 12-column grid with a generous left margin.
Type: Cormorant Garamond (display) and Manrope (text), self-hosted in public/fonts with their OFL licenses.
Palette: oxblood #5A1A1F, bone #F2ECE2, ink #1B1714, muted brass #A88A55.
Signature detail: a "stage cue" margin column. Each section carries a small numbered cue (Cue 01, Cue 02)
like a theatre prompt book.

## Pages
- `/` Home: hero, intro with drop cap, signature talks, booking call to action
- `/about` About: her story in her voice, values, how she works with event planners
- `/talks` Talks: four talks with promise, audience and formats
- `/media` Media kit: short and long bio with Copy buttons, stage introduction, topics, AV needs, reel and one-sheet once added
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
4. `public/favicon.svg`.
