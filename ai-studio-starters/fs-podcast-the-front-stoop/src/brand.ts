// EDIT: everything an owner changes to rebrand lives here and in src/site/theme.css.
// A blank value ("") keeps that line, link or section off the page until it is filled in.
export const BRAND = {
  name: "The Front Stoop",
  host: "",
  title: "The Front Stoop · Brooklyn stories, told from the steps",
  description:
    "A podcast of Brooklyn neighborhood stories told by the women who live them. New conversations from the stoop, block by block.",
  themeColor: "#9E3B2C",
  email: "",
  phone: "",
  borough: "Brooklyn, New York",
  listen: [
    { label: "Apple Podcasts", href: "" },
    { label: "Spotify", href: "" },
    { label: "YouTube", href: "" },
  ].filter((link) => link.href),
};
