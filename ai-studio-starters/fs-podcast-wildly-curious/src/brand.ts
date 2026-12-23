// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "Wildly Curious",
  host: "",
  hostRole: "",
  title: "Wildly Curious · A science and nature podcast",
  description:
    "Wildly Curious is a science and nature podcast. Each episode follows one question out into the field and back, in words anyone can follow.",
  themeColor: "#0A0A0A",
  email: "",
  phone: "",
  instagram: "",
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
