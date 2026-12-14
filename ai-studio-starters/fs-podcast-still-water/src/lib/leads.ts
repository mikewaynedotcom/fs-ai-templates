// Browser-side API for captured requests. Use these from the site and the dashboard.
//
//   submitLead({ kind: "estimate", name, email, phone, message, details, photos })
//   const { leads, mode, locked, refresh, update, unlock } = useLeads(seed)
//
// Cloud mode (AI Studio Cloud enabled): data goes to the Supabase "leads" table.
// Demo mode (no Cloud yet, or a static preview): data is kept in this browser's
// localStorage, and the dashboard starts with the template's sample rows.
import { useCallback, useEffect, useState } from "react";
import { changeLead, createLead, fetchLeads } from "./leads.functions";
import type { Lead, LeadPatch, NewLead } from "./leads.types";
import { BRAND } from "@/brand";

export type { Lead, LeadPatch, NewLead } from "./leads.types";

const STORE = `template-leads-v1:${BRAND.name}`;
const PASS = "template-staff-passcode";

function readLocal(): Lead[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORE);
    return raw ? (JSON.parse(raw) as Lead[]) : null;
  } catch {
    return null;
  }
}
function writeLocal(leads: Lead[]) {
  try {
    window.localStorage.setItem(STORE, JSON.stringify(leads));
  } catch {
    /* storage full: keep going */
  }
}
const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

function toLead(input: NewLead): Lead {
  return {
    id: uid(),
    created_at: new Date().toISOString(),
    kind: input.kind,
    pipeline: input.pipeline ?? "sales",
    name: input.name,
    email: input.email ?? null,
    phone: input.phone ?? null,
    message: input.message ?? null,
    details: input.details ?? {},
    photos: input.photos ?? [],
    status: input.status ?? "new",
    follow_up_at: input.follow_up_at ?? null,
    notes: null,
    source: input.source ?? "website",
  };
}

/** Save a request from the public site. Throws an Error with a friendly message on bad input. */
export async function submitLead(input: NewLead): Promise<{ id: string; mode: "cloud" | "demo" }> {
  if (!input.name?.trim()) throw new Error("Please add your name.");
  if (!input.email?.trim() && !input.phone?.trim())
    throw new Error("Please add an email or phone number.");
  try {
    const res = await createLead({ data: input });
    if (res.mode === "cloud" && res.id) return { id: res.id, mode: "cloud" };
  } catch (e) {
    // A server function error with a message (validation) should reach the visitor.
    if (e instanceof Error && /Please/.test(e.message)) throw e;
  }
  const lead = toLead(input);
  writeLocal([lead, ...(readLocal() ?? [])]);
  return { id: lead.id, mode: "demo" };
}

/**
 * Dashboard hook. `seed` is the sample data shown in demo mode the first time
 * (write realistic sample rows for the business; they are clearly marked as samples).
 */
export function useLeads(seed: Lead[] = []) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [mode, setMode] = useState<"cloud" | "demo" | "loading">("loading");
  const [locked, setLocked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setError(null);
    const passcode =
      typeof window !== "undefined"
        ? (window.sessionStorage.getItem(PASS) ?? undefined)
        : undefined;
    try {
      const res = (await fetchLeads({ data: { passcode } })) as {
        mode: "cloud" | "demo";
        locked?: boolean;
        leads: Lead[];
      };
      if (res.mode === "cloud") {
        setMode("cloud");
        setLocked(Boolean(res.locked));
        setLeads(res.leads);
        return;
      }
    } catch {
      /* fall through to demo */
    }
    let local = readLocal();
    if (!local) {
      local = seed;
      writeLocal(local);
    }
    setMode("demo");
    setLocked(false);
    setLeads(local);
    // seed is static per template
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const update = useCallback(
    async (id: string, patch: LeadPatch) => {
      setLeads((cur) => cur.map((l) => (l.id === id ? { ...l, ...patch } : l)));
      if (mode === "cloud") {
        try {
          const passcode = window.sessionStorage.getItem(PASS) ?? undefined;
          await changeLead({ data: { id, patch, passcode } });
        } catch (e) {
          setError(e instanceof Error ? e.message : "Could not save that change.");
          void refresh();
        }
      } else {
        const local = (readLocal() ?? []).map((l) => (l.id === id ? { ...l, ...patch } : l));
        writeLocal(local);
      }
    },
    [mode, refresh],
  );

  const unlock = useCallback(
    async (passcode: string) => {
      window.sessionStorage.setItem(PASS, passcode);
      await refresh();
    },
    [refresh],
  );

  /** Demo mode only: put the sample rows back. */
  const resetDemo = useCallback(() => {
    writeLocal(seed);
    setLeads(seed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { leads, mode, locked, error, refresh, update, unlock, resetDemo };
}

/** Helper for sample rows: an ISO time `hours` ago. */
export const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3600_000).toISOString();
