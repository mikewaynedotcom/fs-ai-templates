// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "Mixtape Mothers",
  host: "",
  title: "Mixtape Mothers · Motherhood and the songs that shaped us",
  description:
    "A podcast of conversations about motherhood and the songs that shaped us. One guest, one mixtape, a whole life in between.",
  themeColor: "#E3A72F",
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
