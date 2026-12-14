import { useMemo, useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { useLeads, type Lead } from "@/lib/leads";
import "@/site/theme.css";
import "./dashboard.css";
import { SAMPLE_LEADS } from "./sample";

export const KIND_LABELS: Record<string, string> = {
  guest: "Guest pitch",
  sponsor: "Sponsor",
  speaking: "Speaking",
  subscribe: "Subscriber",
  member: "Member waitlist",
  general: "General",
};
const STATUSES = ["new", "replied", "done"] as const;

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE_LEADS);
  const [kind, setKind] = useState("all");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState<Lead | null>(null);

  const list = useMemo(
    () =>
      leads
        .filter(
          (l) => (kind === "all" || l.kind === kind) && (status === "all" || l.status === status),
        )
        .sort((a, b) => b.created_at.localeCompare(a.created_at)),
    [leads, kind, status],
  );

  if (locked) {
    const onUnlock = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      void unlock(String(new FormData(e.currentTarget).get("code") ?? ""));
    };
    return (
      <div className="dash-ss dash-ss--center">
        <form onSubmit={onUnlock} style={{ display: "grid", gap: "0.75rem", maxWidth: "22rem" }}>
          <h1 className="dash-h2">{BRAND.name} inbox</h1>
          <label htmlFor="code">Staff passcode</label>
          <input id="code" name="code" type="password" className="dash-input" />
          <button className="dash-btn dash-btn--solid" type="submit">
            Open the inbox
          </button>
          {error && <p className="dash-error">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="dash-ss">
      <header className="dash-top">
        <div className="dash-brand">
          <p className="dash-wordmark">{BRAND.name}</p>
          <p className="dash-quiet">Show inbox</p>
        </div>
        {mode === "demo" && (
          <div className="dash-demo">
            <span className="dash-demo-label">Sample data</span>
            <button type="button" className="dash-link" onClick={resetDemo}>
              Reset samples
            </button>
          </div>
        )}
      </header>
      {error && <p className="dash-error">{error}</p>}
      <main className="dash-main">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
          <label>
            Type{" "}
            <select className="dash-input" value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="all">Everything</option>
              {Object.entries(KIND_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            Status{" "}
            <select
              className="dash-input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="all">Any</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
        <h2 className="dash-h2">{list.length} messages</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {list.map((l) => (
            <li key={l.id} style={{ borderTop: "1px solid var(--ss-line)", padding: "1rem 0" }}>
              <button
                type="button"
                className="dash-link"
                style={{ textAlign: "left" }}
                onClick={() => setOpen(l)}
              >
                <strong>{l.name}</strong> · {KIND_LABELS[l.kind] ?? l.kind} · {l.status}
              </button>
              <p className="dash-quiet">{new Date(l.created_at).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      </main>
      {open && (
        <aside
          role="dialog"
          aria-label={`Message from ${open.name}`}
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            bottom: 0,
            width: "min(28rem, 100%)",
            background: "var(--ss-cream)",
            borderLeft: "1px solid var(--ss-line)",
            padding: "1.5rem",
            overflowY: "auto",
          }}
        >
          <p className="dash-eyebrow">{KIND_LABELS[open.kind] ?? open.kind}</p>
          <h2 className="dash-h2">{open.name}</h2>
          {open.email && (
            <p>
              <a href={`mailto:${open.email}`}>{open.email}</a>
            </p>
          )}
          <p>{open.message || "No message."}</p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", margin: "1rem 0" }}>
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                className={`dash-btn${open.status === s ? " dash-btn--solid" : ""}`}
                onClick={() => {
                  void update(open.id, { status: s });
                  setOpen({ ...open, status: s });
                }}
              >
                Mark {s}
              </button>
            ))}
          </div>
          <button type="button" className="dash-link" onClick={() => setOpen(null)}>
            Close
          </button>
        </aside>
      )}
    </div>
  );
}
