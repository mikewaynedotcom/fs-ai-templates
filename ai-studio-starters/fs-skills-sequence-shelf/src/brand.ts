// EDIT: everything a seller changes to rebrand lives here, in src/site/content.ts
// (the skills, FAQ and page copy) and in src/site/theme.css (colors and fonts).
// Anything left as "", 0 or [] stays off the page until you fill it in.

export const BRAND = {
  name: "Fernhill Studio",
  product: "The Sequence Shelf",
  title: "The Sequence Shelf · 8 Claude skills, one for each email sequence",
  description:
    "Eight Claude skills. Each one writes a different email sequence for your offer, in one sitting. Pick the sequence that fits and the skill writes it with you.",
  themeColor: "#F4EFE6",
  supportEmail: "", // shown in the footer, legal pages and thank-you page once filled in
  legalName: "", // registered business name; the business name above shows until you add it
  year: 2026,
  founder: {
    name: "", // signs the letter; the business name signs it until you add yours
    role: "", // e.g. "Founder"
    photo: "", // a photo in public/, e.g. "/founder.webp"
    stats: [] as { value: string; label: string }[], // real numbers you can back up
  },
};

// EDIT: price and offer terms. The page reads every price from here.
export const OFFER = {
  price: 12, // founding price, in dollars
  laterPrice: 0, // price after the founding seats are gone; 0 keeps it off the page
  foundingSeats: 0, // how many buyers get the founding price; 0 keeps it off the page
  refundDays: 30,
  skillCount: 8, // keep in step with SKILLS in src/site/content.ts
  bonusCount: 2,
  currency: "$",
};

/** True once both the later price and the number of founding seats are set. */
export const HAS_LATER_PRICE = OFFER.laterPrice > 0 && OFFER.foundingSeats > 0;

// EDIT: real words from real buyers. Each section shows up when you add the first one.
export const BUYER_QUOTE = ""; // one short line under the main button
export const BUYER_MESSAGES: { src: string; alt: string }[] = []; // screenshots in public/

// EDIT: where "Continue to checkout" sends the buyer after they leave a name and email.
// Paste your checkout link (FunnelStreams order form, Stripe payment link, etc.).
// Leave url empty while you build: the form still saves the lead and shows a
// "your link is on its way" message instead of leaving the page.
export const CHECKOUT = {
  url: "", // e.g. "https://your-checkout-page.example"
  // Many checkouts can prefill the email from the link. Set the name of that
  // parameter (Stripe payment links use "prefilled_email"), or leave it empty.
  emailParam: "prefilled_email",
};

// EDIT: optional demo video (an .mp4 in public/ or a full link). Leave empty to show
// the drawn conversation instead.
export const DEMO_VIDEO_URL = "";

export const money = (n: number) => `${OFFER.currency}${Number.isInteger(n) ? n : n.toFixed(2)}`;
