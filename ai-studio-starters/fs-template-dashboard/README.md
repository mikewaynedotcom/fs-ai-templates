# Calm dashboard template

A calm business dashboard: one solid headline card with a line or bar chart, three metric cards, a filterable list of people to check on with a detail window, revenue split by plan, and three short notes. Light and dark mode (dark is pure black).

Sample business: Bloom Collective, a membership (made up). Every number is sample data.

## Put in your numbers
Everything comes from the lists at the top of `src/template/init.ts`: `months` (chart), `metrics` (cards), `plans`, `members` (table), `notes` and `definitions` (the little info buttons). Change those and the page redraws itself.

## Change the look
Edit the lines under `:root` at the top of `src/template/template.css`. `--accent` is the headline card and active tab. Each other color has a light and a dark value.

## What the buttons do
- Line or bar chart, and 3, 6 or 7 months.
- Filter by status and plan. Click a row for details.
- Export copies the members list as CSV text.

## Where things are in this AI Studio project
- `src/template/body.html` the page markup
- `src/template/template.css` the look
- `src/template/init.ts` the interactions and data lists
- `src/template/site.ts` the page title and description
- `public/fonts/` the fonts and their licenses

## Rules for this template

- Never add made-up testimonials, reviews, client logos or results. Placeholders are marked as samples.
- Keep labels in plain English.
- Fonts are SIL Open Font License files. Keep the license files with them.
