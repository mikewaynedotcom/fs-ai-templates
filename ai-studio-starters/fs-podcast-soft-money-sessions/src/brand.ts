// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "Soft Money Sessions",
  host: "",
  title: "Soft Money Sessions · Calm money conversations for women",
  description:
    "A podcast of calm, honest money conversations for women. One topic per episode, no shame, no jargon.",
  themeColor: "#14213A",
  email: "",
  phone: "",
  instagram: "",
  instagramUrl: "",
  listen: {
    apple: "",
    spotify: "",
    youtube: "",
  },
};

/** Only the listen links that have been filled in. */
export const LISTEN_LINKS = [
  { label: "Apple Podcasts", href: BRAND.listen.apple },
  { label: "Spotify", href: BRAND.listen.spotify },
  { label: "YouTube", href: BRAND.listen.youtube },
].filter((link) => link.href);
