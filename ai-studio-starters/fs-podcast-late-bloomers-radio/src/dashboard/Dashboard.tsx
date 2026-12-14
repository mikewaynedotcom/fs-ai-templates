import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { useLeads, type Lead } from "@/lib/leads";
import { SAMPLE } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

// The show's inbox: every form on the site lands here.
// Kinds match what the site's forms send (see src/routes and src/site).
const KINDS: Record<string, string> = {
  guest: "Guest pitch",
  sponsor: "Sponsor",
  speaking: "Speaking",
  coaching: "Coaching inquiry",
  subscribe: "Subscriber",
  general: "General",
};
const STATUSES = [
  { id: "new", label: "New" },
  { id: "replied", label: "Replied" },
  { id: "booked", label: "Booked" },
  { id: "closed", label: "Closed" },
] as const;
const kindLabel = (k: string) => KINDS[k] ?? k;
const statusLabel = (s: string) => STATUSES.find((x) => x.id === s)?.label ?? s;
const when = (iso: string) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
const detailLabel = (k: string) => k.replace(/[_-]+/g, " ");

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [kind, setKind] = useState("all");
  const [status, setStatus] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const shown = useMemo(
    () =>
      leads
        .filter(
          (l) => (kind === "all" || l.kind === kind) && (status === "all" || l.status === status),
        )
        .sort((a, b) => b.created_at.localeCompare(a.created_at)),
    [leads, kind, status],
  );
  const fresh = leads.filter((l) => l.status === "new").length;
  const open = leads.find((l) => l.id === openId) ?? null;

  useEffect(() => {
    if (!openId) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  if (locked) {
    return (
      <div className="dash dash-lock">
        <form
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            void unlock(String(new FormData(e.currentTarget).get("code")));
          }}
        >
          <p className="dash-eyebrow">{BRAND.name}</p>
          <h1>Show inbox</h1>
          <label>
            Staff passcode
            <input name="code" type="password" autoComplete="current-password" required />
          </label>
          <button className="dash-primary">Open inbox</button>
          {error && <p role="alert">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="dash">
      <header className="dash-head">
        <div>
          <p className="dash-eyebrow">{BRAND.name} · Show inbox</p>
          <h1>Letters to the porch</h1>
          <p className="dash-sub">
            {fresh === 1 ? "1 new message" : `${fresh} new messages`} · {leads.length} in all
          </p>
        </div>
        {mode === "demo" && (
          <div className="dash-demo">
            <span>Sample data, kept in this browser</span>
            <button onClick={resetDemo}>Reset samples</button>
          </div>
        )}
      </header>
      {error && (
        <p className="dash-error" role="alert">
          {error}
        </p>
      )}
      <div className="dash-filters">
        <label>
          Type
          <select value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="all">All types</option>
            {Object.entries(KINDS).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            {STATUSES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <span className="dash-count">{shown.length} shown</span>
      </div>
      {shown.length === 0 ? (
        <p className="dash-empty">
          Nothing here yet. New messages from the site will show up here.
        </p>
      ) : (
        <ul className="dash-list">
          {shown.map((l: Lead) => (
            <li key={l.id}>
              <button
                className={`dash-row${l.status === "new" ? " is-new" : ""}`}
                onClick={() => setOpenId(l.id)}
              >
                <span className="dash-row-top">
                  <span className="dash-kind">{kindLabel(l.kind)}</span>
                  <span className="dash-when">{when(l.created_at)}</span>
                </span>
                <span className="dash-name">{l.name}</span>
                {l.message && <span className="dash-preview">{l.message}</span>}
                <span className={`dash-pill s-${l.status}`}>{statusLabel(l.status)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && (
        <>
          <div className="dash-scrim" onClick={() => setOpenId(null)} aria-hidden="true" />
          <aside
            className="dash-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={`Message from ${open.name}`}
          >
            <button ref={closeRef} className="dash-close" onClick={() => setOpenId(null)}>
              Close
            </button>
            <p className="dash-eyebrow">
              {kindLabel(open.kind)} · {when(open.created_at)}
            </p>
            <h2>{open.name}</h2>
            <p className="dash-contact">
              {open.email ? <a href={`mailto:${open.email}`}>{open.email}</a> : "No email given"}
              {open.phone && (
                <>
                  {" · "}
                  <a href={`tel:${open.phone}`}>{open.phone}</a>
                </>
              )}
            </p>
            {open.message && <blockquote>{open.message}</blockquote>}
            {Object.entries(open.details ?? {}).some(([, v]) => v !== "" && v != null) && (
              <dl className="dash-details">
                {Object.entries(open.details ?? {})
                  .filter(([, v]) => v !== "" && v != null)
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt>{detailLabel(k)}</dt>
                      <dd>{String(v)}</dd>
                    </div>
                  ))}
              </dl>
            )}
            <label>
              Status
              <select
                value={open.status}
                onChange={(e) => void update(open.id, { status: e.target.value })}
              >
                {STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Notes
              <textarea
                key={open.id}
                rows={5}
                defaultValue={open.notes ?? ""}
                placeholder="Private notes for the team. Saved when you click away."
                onBlur={(e) => void update(open.id, { notes: e.target.value })}
              />
            </label>
          </aside>
        </>
      )}
    </div>
  );
}
