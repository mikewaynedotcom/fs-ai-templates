// EDIT: everything a seller changes to rebrand lives here, in src/site/content.ts
// (the skills, FAQ and page copy) and in src/site/theme.css (colors and fonts).
// Every name, price and contact detail below is a PLACEHOLDER.

export const BRAND = {
  name: "Fernhill Studio", // PLACEHOLDER business name
  product: "The Sequence Shelf", // PLACEHOLDER product name
  title: "The Sequence Shelf · 8 Claude skills, one for each email sequence",
  description:
    "Eight Claude skills. Each one writes a different email sequence for your offer, in one sitting. Pick the sequence that fits and the skill writes it with you.",
  themeColor: "#F4EFE6",
  supportEmail: "hello@example.com", // PLACEHOLDER
  legalName: "Fernhill Studio LLC", // PLACEHOLDER, shown in the footer and legal pages
  year: 2026,
  founder: {
    name: "Your Name", // PLACEHOLDER
    role: "Founder, Fernhill Studio", // PLACEHOLDER
  },
};

// EDIT: price and offer terms. The page reads every price from here.
export const OFFER = {
  price: 12, // founding price, in dollars (PLACEHOLDER)
  laterPrice: 29, // price after the founding seats are gone (PLACEHOLDER)
  foundingSeats: 150, // how many buyers get the founding price (PLACEHOLDER)
  refundDays: 30,
  skillCount: 8, // keep in step with SKILLS in src/site/content.ts
  bonusCount: 2,
  currency: "$",
};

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
// the built-in sample conversation instead.
export const DEMO_VIDEO_URL = "";

export const money = (n: number) => `${OFFER.currency}${Number.isInteger(n) ? n : n.toFixed(2)}`;
