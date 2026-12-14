export type LeadStatus = string;

export type Lead = {
  id: string;
  created_at: string;
  kind: string; // estimate | booking | consultation | callback | ...
  pipeline: string; // "sales" by default; use e.g. "service" to keep a second list apart
  name: string;
  email?: string | null;
  phone?: string | null;
  message?: string | null;
  details: Record<string, unknown>;
  photos: string[]; // small JPEG data URLs (see src/lib/photos.ts)
  status: LeadStatus;
  follow_up_at?: string | null;
  notes?: string | null;
  source?: string | null;
  crm_contact_id?: string | null;
};

export type NewLead = {
  kind: string;
  pipeline?: string;
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  details?: Record<string, unknown>;
  photos?: string[];
  status?: string;
  follow_up_at?: string | null;
  source?: string;
};

export type LeadPatch = Partial<Pick<Lead, "status" | "follow_up_at" | "notes">>;
