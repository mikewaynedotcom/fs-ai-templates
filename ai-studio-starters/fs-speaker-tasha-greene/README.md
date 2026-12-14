# Tasha Greene · Speaker site template (06 sales energy)

A five-page speaker website for an AI Studio project (TanStack Start, React 19, Vite). "Tasha Greene" is a placeholder speaker:
a high-energy speaker on sales and entrepreneurship for women founders.

Design: poster style. Archivo (condensed and expanded widths, very heavy display) with Newsreader for text.
Tomato #E5432D, black #111, warm white #FAF6EF. Stacked full-width bands with hard 3px rules.
Signature details: a slow marquee ticker of talk titles (stops under prefers-reduced-motion) and a booking card styled as a ticket stub with a perforated edge.

## Pages
- `/` Home: poster hero, intro, signature talks, ticket-stub booking card
- `/about` About: story in her voice, values, how she works with event planners (placeholder bio facts are marked)
- `/talks` Talks: four talks with promise, who it's for, formats
- `/media` Media kit: short and long bio with Copy buttons, headshot and reel slots, topics, AV needs, one-sheet placeholder
- `/book` Booking inquiry form with validation and a success screen
- `/dashboard` Staff dashboard for booking inquiries (passcode, demo mode with sample data)

## Form
`src/site/pages/Book.tsx` calls `submitLead({ kind: "booking", pipeline: "sales", ... })` from `src/lib/leads.ts`.
Event name, organization, date, city, audience size, format, budget and message go in `details`.

## Dashboard
Statuses: New inquiry, Call booked, Proposal sent, Following up, Confirmed, Declined. Sample rows in `src/dashboard/sample.ts` are fictional.

## Rebrand
1. `src/brand.ts`: name, title, description, contact details.
2. `src/site/theme.css`: colors and fonts (fonts are self-hosted in `public/fonts/`, OFL licenses included).
3. `src/site/talks-data.ts`: talks (titles also feed the ticker).
4. `src/lib/photo-sources.ts`: the About portrait is a generated image of a fictional person. Replace with a real headshot in `public/images/about.webp`.
5. Replace every dashed placeholder block (client quote, past events, bio facts, headshots, reel, one-sheet) with real material. Do not invent testimonials, fees or credentials.
