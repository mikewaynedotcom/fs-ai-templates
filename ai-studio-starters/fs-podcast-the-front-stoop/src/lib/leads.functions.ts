// Server functions the browser calls. Storage logic lives in leads.server.ts.
import { createServerFn } from "@tanstack/react-start";
import type { LeadPatch, NewLead } from "./leads.types";

const MAX_PHOTO_CHARS = 450_000;

function cleanNewLead(input: unknown): NewLead {
  if (!input || typeof input !== "object") throw new Error("Missing form data.");
  const i = input as Record<string, unknown>;
  const str = (v: unknown, max = 2000) =>
    typeof v === "string" ? v.trim().slice(0, max) : undefined;
  const name = str(i["name"], 120);
  if (!name) throw new Error("Please add your name.");
  const email = str(i["email"], 200);
  const phone = str(i["phone"], 40);
  if (!email && !phone) throw new Error("Please add an email or phone number.");
  const photos = Array.isArray(i["photos"])
    ? i["photos"]
        .filter(
          (p): p is string =>
            typeof p === "string" && p.startsWith("data:image/") && p.length < MAX_PHOTO_CHARS,
        )
        .slice(0, 6)
    : [];
  const details =
    i["details"] && typeof i["details"] === "object"
      ? (i["details"] as Record<string, unknown>)
      : {};
  const message = str(i["message"], 4000);
  const status = str(i["status"], 40);
  const source = str(i["source"], 80);
  return {
    kind: str(i["kind"], 40) || "request",
    pipeline: str(i["pipeline"], 40) || "sales",
    name,
    ...(email ? { email } : {}),
    ...(phone ? { phone } : {}),
    ...(message ? { message } : {}),
    details: JSON.parse(JSON.stringify(details).slice(0, 20000) || "{}"),
    photos,
    ...(status ? { status } : {}),
    follow_up_at: str(i["follow_up_at"], 40) || null,
    ...(source ? { source } : {}),
  };
}

export const getLeadMode = createServerFn({ method: "GET" }).handler(async () => {
  const { cloudReady } = await import("./leads.server");
  return {
    mode: cloudReady() ? ("cloud" as const) : ("demo" as const),
    gated: Boolean(process.env["STAFF_PASSCODE"]),
  };
});

export const createLead = createServerFn({ method: "POST" })
  .validator((input: unknown) => cleanNewLead(input))
  .handler(async ({ data }) => {
    const { cloudReady, insertLead } = await import("./leads.server");
    if (!cloudReady()) return { mode: "demo" as const, id: null };
    const { id } = await insertLead(data);
    return { mode: "cloud" as const, id };
  });

export const fetchLeads = createServerFn({ method: "POST" })
  .validator((input: unknown) => (input ?? {}) as { passcode?: string })
  .handler(async ({ data }) => {
    const { cloudReady, selectLeads, staffOk } = await import("./leads.server");
    if (!cloudReady()) return { mode: "demo" as const, leads: [] };
    if (!staffOk(data.passcode)) return { mode: "cloud" as const, locked: true, leads: [] };
    // Rows are plain JSON from Supabase; typed loosely so the server-fn serializer accepts them.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rows: any[] = await selectLeads();
    return { mode: "cloud" as const, leads: rows };
  });

export const changeLead = createServerFn({ method: "POST" })
  .validator((input: unknown) => input as { id: string; patch: LeadPatch; passcode?: string })
  .handler(async ({ data }) => {
    const { cloudReady, patchLead, staffOk } = await import("./leads.server");
    if (!cloudReady()) return { mode: "demo" as const };
    if (!staffOk(data.passcode)) throw new Error("Staff passcode needed.");
    if (typeof data.id !== "string") throw new Error("Missing id.");
    await patchLead(data.id, data.patch ?? {});
    return { mode: "cloud" as const };
  });
