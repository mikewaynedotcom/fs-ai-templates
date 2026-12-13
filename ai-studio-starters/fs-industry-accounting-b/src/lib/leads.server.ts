// Server-only storage for captured requests.
// Cloud mode: AI Studio Cloud (Supabase) table public.leads via the service-role key.
// Optional: also upserts each request as a HighLevel contact when HIGHLEVEL_PIT and
// HIGHLEVEL_LOCATION_ID are set (HOOKUP POINT for the FunnelStreams CRM).
import { createClient } from "@supabase/supabase-js";
import type { Lead, LeadPatch, NewLead } from "./leads.types";

const env = (k: string) => (typeof process !== "undefined" ? process.env[k] : undefined);

export function cloudReady() {
  return Boolean(env("SUPABASE_URL") && env("SUPABASE_SERVICE_ROLE_KEY"));
}

function admin() {
  const url = env("SUPABASE_URL")!;
  const key = env("SUPABASE_SERVICE_ROLE_KEY")!;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export function staffOk(passcode: unknown) {
  const expected = env("STAFF_PASSCODE");
  if (!expected) return true; // no passcode set: dashboard is open (set one before going live)
  return typeof passcode === "string" && passcode === expected;
}

export async function insertLead(input: NewLead): Promise<{ id: string }> {
  const row = {
    kind: input.kind,
    pipeline: input.pipeline ?? "sales",
    name: input.name,
    email: input.email ?? null,
    phone: input.phone ?? null,
    message: input.message ?? null,
    details: input.details ?? {},
    photos: (input.photos ?? []).slice(0, 6),
    status: input.status ?? "new",
    follow_up_at: input.follow_up_at ?? null,
    source: input.source ?? "website",
  };
  const crmId = await forwardToHighLevel(row).catch((e) => {
    console.error("[HighLevel] forward failed", e);
    return null;
  });
  const { data, error } = await admin()
    .from("leads")
    .insert({ ...row, crm_contact_id: crmId })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  return { id: data.id as string };
}

export async function selectLeads(): Promise<Lead[]> {
  const { data, error } = await admin()
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw new Error(error.message);
  return (data ?? []) as Lead[];
}

export async function patchLead(id: string, patch: LeadPatch) {
  const allowed: LeadPatch = {};
  if ("status" in patch) allowed.status = patch.status;
  if ("follow_up_at" in patch) allowed.follow_up_at = patch.follow_up_at;
  if ("notes" in patch) allowed.notes = patch.notes;
  const { error } = await admin().from("leads").update(allowed).eq("id", id);
  if (error) throw new Error(error.message);
}

// ---- HighLevel (optional) -------------------------------------------------
async function forwardToHighLevel(row: {
  kind: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string | null;
  details: Record<string, unknown>;
  source: string;
}): Promise<string | null> {
  const pit = env("HIGHLEVEL_PIT");
  const locationId = env("HIGHLEVEL_LOCATION_ID");
  if (!pit || !locationId) return null;
  const [firstName, ...rest] = row.name.trim().split(/\s+/);
  const headers = {
    Authorization: `Bearer ${pit}`,
    Version: "2021-07-28",
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  const res = await fetch("https://services.leadconnectorhq.com/contacts/upsert", {
    method: "POST",
    headers,
    body: JSON.stringify({
      locationId,
      firstName,
      lastName: rest.join(" ") || undefined,
      email: row.email || undefined,
      phone: row.phone || undefined,
      source: row.source,
      tags: ["website", `request-${row.kind}`],
    }),
  });
  if (!res.ok) throw new Error(`upsert ${res.status}`);
  const json = (await res.json()) as { contact?: { id?: string } };
  const id = json.contact?.id ?? null;
  if (id) {
    const lines = [
      `Website request: ${row.kind}`,
      row.message ? `Message: ${row.message}` : "",
      ...Object.entries(row.details).map(
        ([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : String(v)}`,
      ),
    ].filter(Boolean);
    await fetch(`https://services.leadconnectorhq.com/contacts/${id}/notes`, {
      method: "POST",
      headers,
      body: JSON.stringify({ body: lines.join("\n") }),
    }).catch(() => undefined);
  }
  return id;
}
