// EDIT: The legal index. Shared by the site (practice areas + form) and the dashboard.
// Keep the `key` values stable once real inquiries exist; change labels and copy freely.
export type PracticeArea = {
  key: string;
  num: number;
  label: string;
  summary: string;
  covers: string;
  note: string; // the marginal footnote: a plain-English next step
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    key: "family",
    num: 1,
    label: "Family law",
    summary:
      "Divorce, custody and parenting time, child support, and orders of protection in Kings County.",
    covers:
      "Uncontested and contested divorce. Custody and visitation. Support petitions and modifications.",
    note: "If you have received court papers, keep them close. The date printed on them is the first thing we will ask about.",
  },
  {
    key: "estates",
    num: 2,
    label: "Wills and estates",
    summary:
      "Wills, health care proxies, powers of attorney, and guiding a family through probate.",
    covers:
      "Simple and family wills. Small estates. Probate and administration in Surrogate's Court.",
    note: "You do not need a full list of assets to start. A rough picture of who and what you want to protect is enough.",
  },
  {
    key: "closings",
    num: 3,
    label: "Real estate closings",
    summary:
      "Buying or selling a co-op, condo or house, from contract review to the closing table.",
    covers:
      "Contract review. Co-op board packages. Title questions. Closings for buyers and sellers.",
    note: "Have a signed or draft contract? Tell us the closing date. Real estate moves on deadlines, so that date sets our pace.",
  },
  {
    key: "housing",
    num: 4,
    label: "Landlord and tenant",
    summary:
      "Housing Court matters for tenants and small landlords, repairs, leases and nonpayment cases.",
    covers:
      "Nonpayment and holdover cases. Lease questions. Repairs and rent stabilization issues.",
    note: "A Housing Court date is close? Choose “This week” for urgency in the form so your call goes to the top of our list.",
  },
  {
    key: "immigration",
    num: 5,
    label: "Immigration",
    summary:
      "Family petitions, green card renewals, naturalization, and help reading notices you receive.",
    covers:
      "Family-based petitions. Adjustment of status. Citizenship applications. Responding to notices.",
    note: "Please do not upload documents here. On our call we will tell you which papers to bring and how to share them safely.",
  },
  {
    key: "business",
    num: 6,
    label: "Small business",
    summary:
      "Forming an LLC, partnership agreements, contracts and leases for Brooklyn shops and studios.",
    covers:
      "Entity formation. Operating and partnership agreements. Commercial leases. Everyday contracts.",
    note: "Starting with a partner? It helps to tell us how you plan to split ownership, even if it is only a first guess.",
  },
];

export const areaByKey = (key: unknown) => PRACTICE_AREAS.find((a) => a.key === key);

export const URGENCY = [
  { key: "this-week", label: "This week", hint: "A court date, closing or deadline is close" },
  { key: "this-month", label: "Within a month", hint: "Something is coming up soon" },
  { key: "planning", label: "Planning ahead", hint: "No date yet, I want to get organized" },
];

export const BEST_TIME = [
  { key: "morning", label: "Morning", hint: "9 to 12" },
  { key: "midday", label: "Midday", hint: "12 to 3" },
  { key: "afternoon", label: "Late afternoon", hint: "3 to 6" },
  { key: "evening", label: "Evening", hint: "after 6, by appointment" },
];

export const labelOf = (list: { key: string; label: string }[], key: unknown) =>
  list.find((x) => x.key === key)?.label ?? (typeof key === "string" && key ? key : "Not given");

// Roman numerals used to number the practice cards, form pages and status steps.
export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
