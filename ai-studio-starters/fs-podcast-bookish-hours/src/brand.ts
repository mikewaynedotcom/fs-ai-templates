// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "Bookish Hours",
  host: "",
  title: "Bookish Hours · A book club podcast",
  tagline: "A book club podcast for readers who like to talk it through.",
  description:
    "Bookish Hours is a book club podcast. One book at a time, read slowly and discussed honestly, with a members reading club that meets every month.",
  themeColor: "#3B2A20",
  phone: "",
  email: "",
  instagram: "",
  instagramUrl: "",
  listen: {
    apple: "",
    spotify: "",
    youtube: "",
  },
  memberPrice: "", // for example "$12 a month". Shows on the Reading Club page once filled in.
};

/** Only the listen links that have been filled in. */
export const LISTEN_LINKS = [
  { label: "Apple Podcasts", href: BRAND.listen.apple },
  { label: "Spotify", href: BRAND.listen.spotify },
  { label: "YouTube", href: BRAND.listen.youtube },
].filter((link) => link.href);
