# FS AI Templates

The source of truth for the FunnelStreams AI template library. The template
directory (the theme-filter portal) reads `templates.json` from this repo.

## What is here

| Path | What it holds |
| --- | --- |
| `templates.json` | One record per template: name, niche, category, palette, colors, fonts and file paths |
| `thumbnails/<id>.jpg` | 800 x 500 screenshot of the top of each template, rendered at 1440 px wide |
| `photos/<name>/` | Full size originals of the photos built into the redesigned Braid Theory, Crowned by Kenya and The Loc Lounge pages, made with OpenAI on December 28, 2026. Fictional people |
| `templates/<id>.html` | Standalone original template or an accurately labeled capture of a published multi-page demo |

Files are named by template name. `Crowned by Kenya` is `crowned-by-kenya`.
A redesigned version of a template keeps the name and adds `-redesign`.

## A record in templates.json

```json
{
  "id": "renee-calloway",
  "name": "Renee Calloway",
  "niche": "Career Coaches & Consultants",
  "category": "coaching",
  "categoryName": "Coaching & Experts",
  "palette": "Ink & Apricot",
  "colors": { "background": "#FAF7F4", "primary": "#1F2F46", "accent": "#F6CDA8" },
  "style": "Light",
  "headlineType": "Serif",
  "headlineFont": "Fraunces",
  "colorFamily": "Blue",
  "hue": 215,
  "edition": "library",
  "thumbnail": "thumbnails/renee-calloway.jpg",
  "html": "templates/renee-calloway.html",
  "canvasUrl": "https://claude.ai/artifact/..."
}
```

`edition` is `original` (the first eleven coaching designs), `library` (the
generated set), `redesign` (hand-built replacements) or `unslop` (templates
modeled on the winning "un-slop" builds, see below).

`thumbnail` and `html` are paths inside this repo. `canvasUrl` opens the design
on its private canvas and only works for the canvas owner.

## Adding a template

1. Put the page in `templates/<id>.html`.
2. Put its screenshot in `thumbnails/<id>.jpg` (800 x 500).
3. Add a record to `templates.json` and raise `count`.

## Placeholders

Brand names are fictional stand-ins. Every page has real photos and finished copy: no bracketed blanks and no empty photo boxes (the last 16 were finished December 28, 2026, see below). Sample prices, credentials, statistics and testimonials are placeholders for the business owner to verify or replace. The public preview captures do not expose private project source code, live customer data or connected forms.

## November 29, 2026 Slate additions

Eighteen published model, creator, fitness coach, podcast, author and speaker sites were added. Each catalog thumbnail is an actual homepage capture resized to 800 × 500. Their standalone HTML files are explicitly labeled snapshots and link to the verified public multi-page examples. They are not a source-code export. The existing 188 entries remain unchanged, for 206 unique catalog records.

## December 13, 2026 un-slop additions

Three original templates modeled on the techniques of the winning "un-slop" builds in the public Astra vs Fable vs Neon test repo: a warm editorial website (Wildflower Planner Co.), a calm editorial pitch deck (Tendwell) and a calm dashboard with light and pure-black dark mode (Bloom Collective). No code, copy, images or brand names were copied from that repo; only the general recipe was studied. Brands, prices and figures are samples, and the deck's proof numbers are 00 placeholders.

These records add two optional fields: `format` (Website, Pitch deck or Dashboard) and `aiStudioStarter`, a folder in `ai-studio-starters/` holding a ready-to-push FunnelStreams AI Studio project (TanStack Start, same setup as AI Cleaner). In each starter the page lives in `src/template/`, and its README explains how to rebrand it. Each starter passed typecheck, lint and a production build. The standalone `templates/<id>.html` files load their fonts from Google Fonts; the starters ship the font files themselves.

## December 13, 2026 local business industry set

Twenty `unslop` records for ten Brooklyn local service business types: a customer website (`format: Website`) and a staff dashboard (`format: Dashboard`) for each. Both records of a business share one starter in `ai-studio-starters/fs-industry-<type>/`. That starter is a working AI Studio project: the site's request form saves to AI Studio Cloud (apply `supabase/migrations/*_leads.sql`), `/dashboard` reads those requests behind the `STAFF_PASSCODE` secret, and `HIGHLEVEL_PIT` plus `HIGHLEVEL_LOCATION_ID` optionally send each request to HighLevel as a contact with a note. Without Cloud it runs in sample mode in the browser.

Their `html` path is a folder, `templates/<id>/index.html`, holding a static preview build (not one standalone file); the dashboard record adds `#dashboard`. Their thumbnails are real captures of the top of each homepage at 1440 px wide, resized to 800 x 500. Business names, contact details and sample requests are placeholders, photos were generated for these templates, and there are no testimonials, ratings or statistics.

### Round B: a second design per business type (Dec 13 2026)

Ten more starters in `ai-studio-starters/fs-industry-<type>-b/`, same plumbing as round A (Cloud leads, `STAFF_PASSCODE` dashboard, optional HighLevel), each with its own name and look: Marlowe Field Builders (remodeler, materials sample board), Saffron & Silk Studio (salon, apothecary labels), Stoop & Key Realty (real estate, neighborhood route lines), Ashby Reyes Law (letterpress stationery), Penrose & Hart Accounting (year-at-a-glance calendar), Keystone Lane Management (property management, key tags and floor plan), Meridian Field Studio (consulting, field notebook), Hollis Dental Studio (perforated appointment card), Harbor & Pine Insurance (weather report), Ridge Street Garage (auto repair, enamel signs and hours dial). Photos currently load from their generated links (listed in each `src/lib/photo-sources.ts`); run `node scripts/fetch-images.mjs` from a machine that can reach the image host to save them into `public/images/` before the links expire. Each has two `templates.json` records (`format: Website` and `format: Dashboard`, edition `unslop`) with a `liveUrl`, a static preview build in `templates/<id>/index.html` (`#/dashboard` shows the dashboard), and a thumbnail that is a real capture of the top of the live homepage at 1200 px wide, resized to 800 x 500. All ten are published from their AI Studio (b) projects: marlowe-field-builders on blank-slate-f85855e4, saffron-and-silk-studio on slate-sixtyseven, stoop-and-key-realty on slate-sixtyfour, ashby-reyes-law on slate-sixtythree, penrose-and-hart-accounting on slate-sixtyone, keystone-lane-management on slate-fiftynine, meridian-field-studio on slate-fifty-seven, hollis-dental-studio on slate-fiftyfive, harbor-and-pine-insurance on slate-fifty-three and ridge-street-garage on slate-fifty-one (each `.vibepreview.app`, same name as its GitHub repo). Every site and dashboard was checked live at 1200 px and 390 px wide with no sideways scrolling.

## December 13, 2026 speaker set

Ten five-page websites for professional speakers, each a ready-to-push AI Studio project in `ai-studio-starters/fs-speaker-<name>/` with the same plumbing as the local business starters: the Book page's inquiry form saves to AI Studio Cloud (apply `supabase/migrations/*_leads.sql`), `/dashboard` lists booking inquiries (New inquiry, Call booked, Proposal sent, Following up, Confirmed, Declined) behind the `STAFF_PASSCODE` secret, and `HIGHLEVEL_PIT` plus `HIGHLEVEL_LOCATION_ID` optionally send each inquiry to HighLevel. Without Cloud it runs in sample mode in the browser.

Pages: `/` Home, `/about` About, `/talks` Talks, `/media` Media kit (short and long bio with Copy buttons, headshot, video and one-sheet slots, AV needs) and `/book` Book. Each starter has its own placeholder speaker, type pairing, palette and signature detail:

| Starter | Speaker topic | Signature detail |
| --- | --- | --- |
| fs-speaker-celeste-ward-ames | Leadership and resilience | Stage cues in the margin, like a prompt book |
| fs-speaker-noor-halvorsen | Wellbeing and burnout | A slow wave line across each section break |
| fs-speaker-danielle-okafor | Financial confidence | Ledger pages with numbered entries |
| fs-speaker-priya-raman-cole | AI and the future of work | Time-coded run sheets for each talk |
| fs-speaker-joanna-bell | Faith and purpose | Numbered margin notes and a gold first letter |
| fs-speaker-tasha-greene | Sales and entrepreneurship | Talk-title ticker and a ticket-stub booking card |
| fs-speaker-maya-lindqvist-shaw | Communication at work | Her own lines set as a transcript |
| fs-speaker-amara-fields | Women's health at work | Research-paper layout with tap-open footnotes |
| fs-speaker-lena-marchetti | Storytelling | Book chapters with running heads and page numbers |
| fs-speaker-keisha-monroe | Performance and mindset | Pool lanes with lane-rope dividers |

Speaker names, contact details, bios and sample inquiries are placeholders. Client quotes, past events, headshots, reels and one-sheets are dashed placeholder blocks: nothing was invented. Eight starters use one generated photo each (Joanna Bell and Lena Marchetti are type only); the photos load from the links in `src/lib/photo-sources.ts`, so run `node scripts/fetch-images.mjs` from a machine that can reach the image host to save them into `public/images/` before the links expire. Each has a `templates.json` record (niche Public Speakers, `format: Website`) whose `html` is a static preview build in `templates/<id>/index.html` (hash routes `#/about`, `#/talks`, `#/media`, `#/book`, `#/dashboard`), and a thumbnail that is a real capture of the top of the homepage at 1200 px wide, resized to 800 x 500. Every page of all ten was checked at 390 px and 1200 px wide with no sideways scrolling. Each starter passed typecheck, lint (0 errors) and a production build.

## December 13, 2026 podcaster sites

Ten `unslop` records with `format: Website` and `pages: 5`, one per podcast show: Late Bloomers Radio, Soft Money Sessions, The Front Stoop, The Second Act Circle, Still Water, Night Shift Notes, Mixtape Mothers, The Founders' Desk, Bookish Hours and Wildly Curious. Each is a full site with five separate pages (Home, About, Episodes, Contact, and Sponsors, Work With Me, Members or Community depending on the show) plus a `/dashboard` show inbox.

- `ai-studio-starters/fs-podcast-<id>/` is the ready-to-push AI Studio project (TanStack Start, same plumbing as the industry starters). Contact, sponsor, member and subscribe forms call `submitLead`, which saves to AI Studio Cloud once `supabase/migrations/*_leads.sql` is applied, and to the browser in sample mode before that. `/dashboard` reads them behind the `STAFF_PASSCODE` secret. `HIGHLEVEL_PIT` and `HIGHLEVEL_LOCATION_ID` optionally send each one to HighLevel.
- `templates/<id>/index.html` is a static build of the same site with hash routes (`#/about`, `#/episodes`, `#/contact`, `#/dashboard`), served with its own fonts and photos.
- Photos ship in each starter's `public/images/`. The generated originals are listed in `src/lib/photo-sources.ts` as a fallback.
- Every listener note, sponsor logo, audience number and price is a marked placeholder. Episodes are labelled as samples.

## December 14, 2026 skills bundle sales page

One `unslop` record, The Sequence Shelf (`format: Website`): a long-form sales page for a bundle of Claude skills, in a warm paper, ink and highlighter look with hand-lettered SVG illustrations, flip-in skill cards, a "which one fits" matcher, a sticky price bar and a sample Claude conversation that types itself out. Its starter, `ai-studio-starters/fs-skills-sequence-shelf`, is a working AI Studio project with the same plumbing as the local business starters: every buy button opens one name-and-email step that saves a checkout lead to AI Studio Cloud (apply `supabase/migrations/*_leads.sql`) and then sends the buyer to the checkout link set in `src/brand.ts`; `/dashboard` is a buyers board (Started checkout, Following up, Paid, Refunded, Didn't buy) behind `STAFF_PASSCODE`; `HIGHLEVEL_PIT` plus `HIGHLEVEL_LOCATION_ID` optionally send each lead to HighLevel. It also has `/thanks`, `/terms`, `/privacy` and `/refund` pages (the legal text is marked as template text). Without Cloud it runs in sample mode in the browser.

The page structure was studied from a public skills sales page; no copy, code, images, names or brand assets were taken from it. The product, business, founder, prices and contact details are placeholders, there are no testimonials, ratings or statistics (buyer messages, founder numbers and the founder letter are marked placeholders), and there are no photos. `templates/the-sequence-shelf/index.html` is a static preview build (hash routes, `#/dashboard` shows the dashboard) and the thumbnail is a real capture of the top of the page at 1440 px wide, resized to 800 x 500. Checked in a browser at 1440 px and 390 px wide with no sideways scrolling; typecheck, lint and build pass.

## December 28, 2026 unfinished pages finished

Sixteen older records still had bracketed blanks or empty photo boxes. All sixteen are finished, with the same ids and file paths as before.

- Ten `original` coaching pages now match their finished AI Studio sites, photos and copy included, and carry the site's brand name: Safiya Aden Consulting (`priya-anand-consulting`), Lucía Vega (`camila-reyes`), Daphne Mercer (`vivienne-hart`), Sofia Bennett (`elise-whitfield`), Maya Reyes (`margaux-lane`), Anika Rao (`delphine-moreau`), Leila Haddad (`hannah-brooks`), Mariana Costa (`soraya-bell`), Joana Baptiste (`lena-okafor`) and Emi Tanaka Wellness (`amara-cole-wellness`).
- Six `redesign` pages have photos and finished copy: Braid Theory, Crowned by Kenya, The Loc Lounge, Second Cup, Signal & Story and The Maya Chen Show. Photos are reused from the matching finished sites. Where a fact belongs to the business owner (prices, dates, address, phone, client reviews, episode lists, audience numbers) the page says something true instead, such as "Your quote comes before you book", and nothing was invented.

Each page is one file with its photos inside it. Checked at 360, 390, 768, 1200 and 1440 px wide with no sideways scrolling.
