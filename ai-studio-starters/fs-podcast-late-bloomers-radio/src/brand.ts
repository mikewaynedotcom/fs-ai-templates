// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "Late Bloomers Radio",
  host: "",
  title: "Late Bloomers Radio · Women who changed careers after 40",
  tagline: "Conversations with women who started over after forty, and what it took.",
  description:
    "A weekly podcast about women who changed careers after forty. Honest conversations about the leap, the money, the doubt and the second act.",
  themeColor: "#1F3A33",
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
