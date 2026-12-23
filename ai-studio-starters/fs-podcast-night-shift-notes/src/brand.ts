// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "Night Shift Notes",
  host: "",
  hostRole: "",
  title: "Night Shift Notes · A podcast for nurses and night workers",
  description:
    "Night Shift Notes is a podcast for nurses and everyone who works while the city sleeps. Honest conversations for the drive home, the break room and the hour you can't fall asleep.",
  themeColor: "#0B0F1A",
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
