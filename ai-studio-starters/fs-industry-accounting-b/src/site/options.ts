// Choices used by the request forms. The dashboard reads the same lists.
// EDIT: change wording here; stored values stay the same.

export const BUSINESS_TYPES = [
  "Shop or boutique",
  "Café, bakery or food",
  "Salon, spa or wellness",
  "Creative or design studio",
  "Consulting or coaching",
  "Trades and home services",
  "Online shop",
  "Nonprofit",
  "Something else",
];

export const TRANSACTION_RANGES = [
  "Under 50",
  "50 to 150",
  "150 to 400",
  "400 to 1,000",
  "More than 1,000",
  "Not sure",
];

export const TOOLS = ["Spreadsheet", "QuickBooks", "Xero", "Shoebox", "Other"];

export const MONTHS_BEHIND = [
  "Up to date",
  "1 to 3 months",
  "4 to 6 months",
  "7 to 12 months",
  "More than a year",
];

export const PAYROLL = ["Yes, we have staff", "Not yet, but soon", "No"];

export const RETURN_TYPES = [
  { value: "personal", label: "Personal" },
  { value: "business", label: "Business" },
  { value: "both", label: "Both" },
];

export const SEASON_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "After an extension (May to October)",
];

/** Status steps per list. Keys are stored; labels are shown. */
export const NEW_CLIENT_STATUSES = [
  { key: "new", label: "New" },
  { key: "called", label: "Called" },
  { key: "consult-booked", label: "Consultation booked" },
  { key: "engaged", label: "Engaged" },
  { key: "not-a-fit", label: "Not a fit" },
];

export const RETURNING_STATUSES = [
  { key: "invited", label: "Invited" },
  { key: "booked", label: "Booked" },
  { key: "docs-in", label: "Documents in" },
  { key: "filed", label: "Filed" },
];

export const PIPELINE_NEW = "new-clients";
export const PIPELINE_RETURNING = "returning";
