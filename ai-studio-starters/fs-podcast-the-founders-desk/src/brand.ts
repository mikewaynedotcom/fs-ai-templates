// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "The Founders' Desk",
  host: "",
  title: "The Founders' Desk · Interviews with women who build companies",
  description:
    "Long-form interviews with women who build companies. How the first customers came in, what the money looked like, and the decisions that shaped the work.",
  themeColor: "#0B0B0A",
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
