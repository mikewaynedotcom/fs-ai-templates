// Static preview only: no server, so every call falls back to demo (localStorage) mode.
const off = async () => {
  throw new Error("preview");
};
export const getLeadMode = off;
export const createLead = off;
export const fetchLeads = off;
export const changeLead = off;
