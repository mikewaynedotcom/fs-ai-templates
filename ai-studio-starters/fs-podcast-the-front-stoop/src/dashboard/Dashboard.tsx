import { useMemo, useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { useLeads, type Lead } from "@/lib/leads";
import { SAMPLE } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

const KINDS: Record<string, string> = {
  guest: "Guest pitch",
  sponsor: "Sponsor",
  speaking: "Speaking",
  subscribe: "Subscriber",
  waitlist: "Member / waitlist",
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

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [kind, setKind] = useState("all");
  const [status, setStatus] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const shown = useMemo(
    () =>
      leads
        .filter(
          (l) => (kind === "all" || l.kind === kind) && (status === "all" || l.status === status),
        )
        .sort((a, b) => b.created_at.localeCompare(a.created_at)),
    [leads, kind, status],
  );
  const open = leads.find((l) => l.id === openId) ?? null;

  if (locked) {
    return (
      <div className="dash dash-lock">
        <form
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            void unlock(String(new FormData(e.currentTarget).get("code")));
          }}
        >
          <h1>{BRAND.name} inbox</h1>
          <label>
            Staff passcode
            <input name="code" type="password" required />
          </label>
          <button>Open inbox</button>
          {error && <p role="alert">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="dash">
      <header className="dash-head">
        <div>
          <p className="dash-quiet">{BRAND.name} · Show inbox</p>
          <h1>Letters to the stoop</h1>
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
        <span className="dash-quiet">{shown.length} shown</span>
      </div>
      <table className="dash-table">
        <thead>
          <tr>
            <th>From</th>
            <th>Type</th>
            <th>Status</th>
            <th>Received</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((l: Lead) => (
            <tr key={l.id}>
              <td>
                <button className="dash-link" onClick={() => setOpenId(l.id)}>
                  {l.name}
                </button>
              </td>
              <td>{kindLabel(l.kind)}</td>
              <td>
                <span className={`dash-pill s-${l.status}`}>{statusLabel(l.status)}</span>
              </td>
              <td>{when(l.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {open && (
        <aside className="dash-drawer" role="dialog" aria-label={`Message from ${open.name}`}>
          <button className="dash-close" onClick={() => setOpenId(null)}>
            Close
          </button>
          <p className="dash-quiet">{kindLabel(open.kind)}</p>
          <h2>{open.name}</h2>
          <p>{open.email ? <a href={`mailto:${open.email}`}>{open.email}</a> : "No email"}</p>
          {open.message && <blockquote>{open.message}</blockquote>}
          <dl>
            {Object.entries(open.details ?? {}).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{String(v)}</dd>
              </div>
            ))}
          </dl>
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
              defaultValue={open.notes ?? ""}
              onBlur={(e) => void update(open.id, { notes: e.target.value })}
            />
          </label>
        </aside>
      )}
    </div>
  );
}
