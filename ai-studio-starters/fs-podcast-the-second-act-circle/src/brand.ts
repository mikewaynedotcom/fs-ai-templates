// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "The Second Act Circle",
  host: "",
  title: "The Second Act Circle · A podcast and members circle for women starting something new",
  description:
    "A weekly podcast and a small paid members circle for women starting something new later in life. Honest conversations, practical steps and a room of women doing it too.",
  themeColor: "#4A1E3D",
  phone: "",
  email: "",
  city: "",
  instagram: "",
  instagramUrl: "",
  listen: {
    apple: "",
    spotify: "",
    youtube: "",
  },
  memberPrice: "", // for example "$25 a month". The price section shows once this is filled in.
};

/** Only the listen links that have been filled in. */
export const LISTEN_LINKS = [
  { label: "Apple Podcasts", href: BRAND.listen.apple },
  { label: "Spotify", href: BRAND.listen.spotify },
  { label: "YouTube", href: BRAND.listen.youtube },
].filter((link) => link.href);
