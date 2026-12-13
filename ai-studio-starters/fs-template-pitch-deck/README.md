# Calm editorial pitch deck template

A six-slide pitch deck: cover, the problem, how it works (with an app card), proof numbers, how the business earns (with a receipt) and the raise.

Sample company: Tendwell (made up). The proof numbers are 00 placeholders on purpose.

## Present it
Arrow keys, Page Up and Down, space, swipe on a phone, the dots along the bottom, and F for full screen. Print saves one slide per page.

## Change the look
Edit the lines under `:root` at the top of `src/template/template.css`: `--ink` (deep green), `--paper`, `--accent` (underlines and numbers), `--wash` (sage panel), `--peach` (receipt panel), and the four fonts.

## Change the slides
Each slide is one `<section class="slide">` in `src/template/body.html`. Copy one to add a slide, delete one to remove it. The counter and dots update by themselves. `dark` makes a slide green, `split` puts a photo on the right half.

## Swap in photos
Replace each `<figure class="slot ...">` with an `<img>` that keeps the same class, for example `<img class="portrait arch" src="photo.webp" alt="...">` on the cover or `<img class="scene" src="photo.webp" alt="...">` on a split slide.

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
