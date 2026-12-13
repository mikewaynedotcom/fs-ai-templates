// EDIT: everything a buyer changes to rebrand lives here and in src/site/theme.css.
// Business name, contact details, hours and SEO text. Contact values below are placeholders.
export const BRAND = {
  name: "Ridge Street Garage",
  shortName: "Ridge Street",
  title: "Ridge Street Garage · Auto repair and maintenance in Brooklyn",
  description:
    "A neighborhood garage in Brooklyn. Send a service request tonight and we call you in the morning with an appointment or an estimate.",
  themeColor: "#1F3A5F",
  phone: "(718) 555-0176", // PLACEHOLDER
  phoneHref: "tel:+17185550176", // PLACEHOLDER
  email: "service@example.com", // PLACEHOLDER
  address: "000 Ridge Street, Brooklyn, NY 11200", // PLACEHOLDER
  hours: "Mon to Fri 8 to 6, Sat 9 to 2", // PLACEHOLDER: shown as text
  callbackBy: "9 am", // PLACEHOLDER: when after-hours requests get a call back
  closingHour: 18, // 24h clock. The dashboard counts requests that came in since this hour.
};

// EDIT: opening hours by weekday (0 = Sunday). [open, close] on a 24h clock, or null when closed.
// The hero gauge and the footer hours read this, so keep it in step with BRAND.hours.
export const SCHEDULE: Record<number, [number, number] | null> = {
  0: null,
  1: [8, 18],
  2: [8, 18],
  3: [8, 18],
  4: [8, 18],
  5: [8, 18],
  6: [9, 14],
};
