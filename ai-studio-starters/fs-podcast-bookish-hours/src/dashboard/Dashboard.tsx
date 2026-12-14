import { useMemo, useState, type FormEvent } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { SAMPLE_LEADS } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

const KINDS: Record<string, string> = {
  guest: "Guest pitch",
  sponsor: "Sponsor",
  speaking: "Speaking",
  subscribe: "Subscribe",
  member: "Member",
  general: "General",
};
const STATUSES = ["new", "replied", "done"];

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock } = useLeads(SAMPLE_LEADS);
  const [kind, setKind] = useState("all");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState<Lead | null>(null);
  const [pass, setPass] = useState("");

  const list = useMemo(
    () =>
      leads.filter(
        (l) => (kind === "all" || l.kind === kind) && (status === "all" || l.status === status),
      ),
    [leads, kind, status],
  );

  if (locked) {
    const onUnlock = async (e: FormEvent) => {
      e.preventDefault();
      await unlock(pass);
    };
    return (
      <div className="bd">
        <form className="bd-lock" onSubmit={onUnlock}>
          <h1>{BRAND.name} inbox</h1>
          <label htmlFor="pass">Staff passcode</label>
          <input id="pass" type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
          {error && <p className="bd-err">{error}</p>}
          <button>Open inbox</button>
        </form>
      </div>
    );
  }

  return (
    <div className="bd">
      <header className="bd-head">
        <div>
          <p className="bd-eyebrow">Show inbox</p>
          <h1>{BRAND.name}</h1>
        </div>
        <p className="bd-mode">
          {mode === "demo"
            ? "Sample data · demo mode (this browser only)"
            : mode === "cloud"
              ? "Live"
              : "Loading"}
        </p>
      </header>
      <div className="bd-filters">
        <label>
          Type
          <select value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="all">All</option>
            {Object.entries(KINDS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>
      <ul className="bd-list">
        {list.map((l) => (
          <li key={l.id}>
            <button className="bd-row" onClick={() => setOpen(l)}>
              <span className="bd-kind">{KINDS[l.kind] ?? l.kind}</span>
              <span className="bd-name">{l.name}</span>
              <span className="bd-msg">{l.message}</span>
              <span className={`bd-status s-${l.status}`}>{l.status}</span>
            </button>
          </li>
        ))}
        {list.length === 0 && <li className="bd-empty">Nothing here yet.</li>}
      </ul>
      {open && (
        <div className="bd-drawer" role="dialog" aria-label={`Note from ${open.name}`}>
          <button className="bd-close" onClick={() => setOpen(null)}>
            Close
          </button>
          <p className="bd-eyebrow">{KINDS[open.kind] ?? open.kind}</p>
          <h2>{open.name}</h2>
          <p>{open.email}</p>
          <p>{open.message}</p>
          <p className="bd-quiet">{new Date(open.created_at).toLocaleString()}</p>
          <label>
            Status
            <select
              value={open.status}
              onChange={async (e) => {
                const s = e.target.value;
                await update(open.id, { status: s });
                setOpen({ ...open, status: s });
              }}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
    </div>
  );
}
