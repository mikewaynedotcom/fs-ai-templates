import { useMemo, useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { useLeads, type Lead } from "@/lib/leads";
import { SAMPLE } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

const KINDS = [
  { id: "all", label: "Everything" },
  { id: "guest", label: "Guest pitches" },
  { id: "sponsor", label: "Sponsors" },
  { id: "speaking", label: "Speaking" },
  { id: "subscribe", label: "Subscribers" },
  { id: "waitlist", label: "Members and waitlist" },
  { id: "general", label: "General" },
];
const STATUSES = [
  { id: "new", label: "New" },
  { id: "in_progress", label: "In progress" },
  { id: "replied", label: "Replied" },
  { id: "closed", label: "Closed" },
];
const kindLabel = (k: string) => KINDS.find((x) => x.id === k)?.label ?? k;
const statusLabel = (s: string) => STATUSES.find((x) => x.id === s)?.label ?? s;
const when = (iso: string) =>
  new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [kind, setKind] = useState("all");
  const [status, setStatus] = useState("any");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = useMemo(
    () =>
      leads
        .filter(
          (l) => (kind === "all" || l.kind === kind) && (status === "any" || l.status === status),
        )
        .sort((a, b) => b.created_at.localeCompare(a.created_at)),
    [leads, kind, status],
  );
  const open = leads.find((l) => l.id === openId) ?? null;

  if (locked) {
    return (
      <div className="dx dx-lock">
        <form
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            void unlock(String(new FormData(e.currentTarget).get("code")));
          }}
        >
          <p className="dx-eyebrow">{BRAND.name}</p>
          <h1>Show inbox</h1>
          <label htmlFor="code">Staff passcode</label>
          <input id="code" name="code" type="password" required autoComplete="current-password" />
          <button>Open inbox</button>
          {error && <p className="dx-err">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="dx">
      <header className="dx-top">
        <div>
          <p className="dx-eyebrow">{BRAND.name}</p>
          <h1>Show inbox</h1>
        </div>
        <div className="dx-mode">
          {mode === "demo" ? (
            <>
              <span>Sample data, kept in this browser</span>
              <button onClick={resetDemo}>Reset samples</button>
            </>
          ) : (
            <span>Live</span>
          )}
        </div>
      </header>
      <nav className="dx-tabs" aria-label="Filter by kind">
        {KINDS.map((k) => (
          <button key={k.id} aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
            {k.label}
            <span className="dx-count">
              {k.id === "all" ? leads.length : leads.filter((l) => l.kind === k.id).length}
            </span>
          </button>
        ))}
      </nav>
      <div className="dx-bar">
        <label>
          Status{" "}
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="any">Any</option>
            {STATUSES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="dx-scroll">
        <table className="dx-table">
          <thead>
            <tr>
              <th>Received</th>
              <th>Name</th>
              <th>Kind</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((l) => (
              <tr
                key={l.id}
                onClick={() => setOpenId(l.id)}
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setOpenId(l.id)}
              >
                <td className="dx-num">{when(l.created_at)}</td>
                <td>
                  <b>{l.name}</b>
                  <small>{l.email}</small>
                </td>
                <td>{kindLabel(l.kind)}</td>
                <td>
                  <span className={`dx-status dx-${l.status}`}>{statusLabel(l.status)}</span>
                </td>
              </tr>
            ))}
            {!list.length && (
              <tr>
                <td colSpan={4} className="dx-empty">
                  Nothing here yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {open && <Drawer lead={open} onClose={() => setOpenId(null)} update={update} />}
    </div>
  );
}

function Drawer({
  lead,
  onClose,
  update,
}: {
  lead: Lead;
  onClose: () => void;
  update: (id: string, p: { status?: string; notes?: string | null }) => Promise<unknown>;
}) {
  const [notes, setNotes] = useState(lead.notes ?? "");
  return (
    <aside className="dx-drawer" role="dialog" aria-label={`Message from ${lead.name}`}>
      <button className="dx-close" onClick={onClose}>
        Close
      </button>
      <p className="dx-eyebrow">{kindLabel(lead.kind)}</p>
      <h2>{lead.name}</h2>
      <p>
        <a href={`mailto:${lead.email ?? ""}`}>{lead.email}</a>
      </p>
      {lead.message && <p className="dx-msg">{lead.message}</p>}
      <dl>
        {Object.entries(lead.details ?? {}).map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{String(v)}</dd>
          </div>
        ))}
      </dl>
      <label htmlFor="dx-status">Status</label>
      <select
        id="dx-status"
        value={lead.status}
        onChange={(e) => void update(lead.id, { status: e.target.value })}
      >
        {STATUSES.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
      <label htmlFor="dx-notes">Notes</label>
      <textarea id="dx-notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      <button onClick={() => void update(lead.id, { notes })}>Save notes</button>
    </aside>
  );
}
