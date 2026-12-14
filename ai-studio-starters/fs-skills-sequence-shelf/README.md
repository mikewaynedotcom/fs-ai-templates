# The Sequence Shelf · skills bundle sales page template

A one-page sales site for a bundle of Claude skills, with a working checkout step, a
thank-you page, legal pages and a private buyers dashboard. It is a FunnelStreams AI Studio
project (TanStack Start) and runs as soon as it is pushed.

The Sequence Shelf, Fernhill Studio, "Your Name", every price and every contact detail are
placeholders. There are no testimonials, ratings or statistics: the buyer-message slots, the
founder numbers ("00") and the founder letter are marked as placeholders on the page.

## Design
Warm paper page, ink type, one highlighter accent, hard offset shadows and hand-lettered
line illustrations (all drawn in SVG in `src/site/Art.tsx`, no photos).
Type: Schibsted Grotesk (display), Hanken Grotesk (text), Caveat (hand notes), IBM Plex Mono
(file chips). All four are self-hosted in `public/fonts` with their OFL licenses.
Palette: paper #F4EFE6, ink #151412, highlighter #CDEB5A. Change them in `src/site/theme.css`.

Motion: highlighter sweep on the headline, skill cards that flip over as they scroll in,
count-up numbers, a sample Claude conversation that types itself out, and a sticky price bar
that appears after the hero and hides at the final offer. All of it turns off for visitors
who ask for reduced motion.

## Pages
- `/` Sales page: offer bar, hero, before and after, demo, offer card, numbers band,
  what's inside (8 skill cards), bonuses, the problem, the fix (sequence matcher),
  old way and new way, how it works, founder letter, who it's for, buyer messages,
  why now, questions, final offer and P.S.
- `/thanks` Thank-you page. Point your checkout's success URL here.
- `/terms`, `/privacy`, `/refund` Template legal text, marked as such on the page.
- `/dashboard` Buyers board (staff only).

## How the checkout step works
Every "Get instant access" button opens one dialog that asks for a first name and email.
1. It saves a lead with `kind: "checkout"`, status `started`, and which button and which
   matched sequence the buyer came from (`src/site/Checkout.tsx`).
2. It sends the buyer to `CHECKOUT.url` in `src/brand.ts`, adding their email under
   `CHECKOUT.emailParam` so checkouts that support it can prefill it.
   With no url set, the dialog shows a "your link is on its way" message instead.

## Data, dashboard and HighLevel
- AI Studio Cloud: apply `supabase/migrations/*_leads.sql`. Leads are written and read only by
  server functions with the service-role key.
- `/dashboard` lists buyers: Started checkout, Following up, Paid, Refunded, Didn't buy.
  Set the `STAFF_PASSCODE` secret before going live.
- Optional: set `HIGHLEVEL_PIT` and `HIGHLEVEL_LOCATION_ID` and each lead is also sent to
  HighLevel as a contact (tags `website`, `request-checkout`) with a note.
- Without Cloud the site runs in sample mode: leads are kept in the visitor's browser and
  the dashboard starts with fictional sample rows (`src/dashboard/sample.ts`).

## Rebrand
1. `src/brand.ts`: business and product name, prices, founding seats, refund days,
   checkout link, support email, founder name, optional demo video.
2. `src/site/content.ts`: the skills (name, when it fits, the emails it writes, icon),
   bonuses, matcher answers, steps, who it's for, FAQ.
3. `src/site/theme.css`: colors and fonts.
4. Replace every dashed placeholder: buyer quote, buyer messages, founder photo
   (`PortraitPlaceholder` in `src/site/SalesPage.tsx`), founder numbers and letter.
5. Have the legal pages reviewed. `public/favicon.svg`.

## Checks
`npx tsc --noEmit`, `npx eslint .` and `npx vite build` pass. Static preview:
`npx vite build --config preview/vite.config.ts` writes `preview-dist/` (hash routes:
`#/`, `#/thanks`, `#/terms`, `#/privacy`, `#/refund`, `#/dashboard`).
Checked in a browser at 1440 px and 390 px wide with no sideways scrolling.

## Where the idea came from
The page structure (a skills bundle sold with one card per skill, a matcher and a single
low price) was studied from a public skills sales page. No copy, code, images, names or
brand assets were taken from it. Everything here was written and drawn for this template.
