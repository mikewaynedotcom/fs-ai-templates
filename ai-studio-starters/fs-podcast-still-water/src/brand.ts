// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "Still Water",
  host: "",
  title: "Still Water · A podcast on faith and rest for busy women",
  description:
    "Still Water is a podcast on faith and rest for women who carry a lot. Quiet conversations, scripture, and permission to slow down.",
  themeColor: "#3E4630",
  phone: "",
  email: "",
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
