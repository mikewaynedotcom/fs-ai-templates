# Warm editorial website template

A one-page landing page in a warm editorial style: a big soft serif headline, a flat colored hero with a drawn picture, a sideways product row, three hand-drawn steps, pricing rows and questions.

Sample brand: Wildflower Planner Co. (made up).

## Change the look
Open `src/template/template.css` and edit the lines at the top under `:root`:
- `--paper` page background, `--ink` text, `--accent` buttons, `--hero` hero background, `--highlight` offer seal and sticky note, `--band` the how-it-works band.
- `--display` headline font (Fraunces), `--body` text font (DM Sans), `--hand` handwritten notes (Caveat).

## Change the words
- Headline, intro, steps and questions are in `src/template/body.html`. Look for the EDIT notes.
- Products and pricing rows are the two lists at the top of `src/template/init.ts`.

## Swap in photos
- Hero: replace the `<svg class="art">` block with `<img class="art" src="your-photo.webp" alt="Describe it">`.
- Products: give a product `image: "file.webp"` in the list and it shows the photo instead of the drawing.
- Offer seal: delete the `<a class="seal">` block if you have no offer.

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
