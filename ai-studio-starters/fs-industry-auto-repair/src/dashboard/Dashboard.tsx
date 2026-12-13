import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { mileageLine, servicesOf, ticketNumber, vehicleLine } from "@/site/order";
import { SAMPLE } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

// EDIT: the shop's status steps, in order.
const STATUSES = [
  { key: "new", label: "New" },
  { key: "called", label: "Called" },
  { key: "appointment", label: "Appointment set" },
  { key: "estimate", label: "Estimate sent" },
  { key: "in-shop", label: "In the shop" },
  { key: "done", label: "Done" },
] as const;
const labelOf = (k: string) => STATUSES.find((s) => s.key === k)?.label ?? k;

const TABS: { key: string; label: string }[] = [{ key: "open", label: "Open" }, ...STATUSES, { key: "all", label: "All" }];

const str = (v: unknown) => (v === undefined || v === null ? "" : String(v));

function lastClosing(now: Date) {
  const d = new Date(now);
  d.setHours(BRAND.closingHour, 0, 0, 0);
  if (now < d) d.setDate(d.getDate() - 1);
  return d;
}
function endOfToday(now: Date) {
  const d = new Date(now);
  d.setHours(23, 59, 59, 999);
  return d;
}
function timeOf(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}
function whenOf(iso: string, now: Date) {
  const d = new Date(iso);
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  if (d.toDateString() === now.toDateString()) return `Today ${timeOf(iso)}`;
  if (d.toDateString() === y.toDateString()) return `Yesterday ${timeOf(iso)}`;
  return `${d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} ${timeOf(iso)}`;
}
function dateInput(iso?: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function followLabel(iso: string | null | undefined, now: Date) {
  if (!iso) return "";
  const d = new Date(iso);
  if (d.toDateString() === now.toDateString()) return "Today";
  if (d < now) return "Overdue";
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo, refresh } = useLeads(SAMPLE);
  const [tab, setTab] = useState<string>("open");
  const [openId, setOpenId] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  const closing = lastClosing(now);
  const sinceClose = leads.filter((l) => new Date(l.created_at) >= closing);

  // Front and center: everyone not called yet, plus follow-ups due today. Oldest first.
  const callBack = useMemo(() => {
    const eod = endOfToday(now);
    return leads
      .filter((l) => l.status === "new" || (l.status !== "done" && !!l.follow_up_at && new Date(l.follow_up_at) <= eod))
      .sort((a, b) => +new Date(a.created_at) - +new Date(b.created_at));
  }, [leads, now]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const l of leads) c[l.status] = (c[l.status] ?? 0) + 1;
    return c;
  }, [leads]);

  const listed = useMemo(() => {
    const rows =
      tab === "all" ? leads : tab === "open" ? leads.filter((l) => l.status !== "done") : leads.filter((l) => l.status === tab);
    return [...rows].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
  }, [leads, tab]);

  const current = leads.find((l) => l.id === openId) ?? null;

  if (mode === "loading") {
    return (
      <div className="lk-theme dk">
        <p className="dk-loading">Loading service requests…</p>
      </div>
    );
  }

  if (locked) return <Locked onUnlock={unlock} />;

  const closingLabel = closing.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const closingDay = closing.toDateString() === now.toDateString() ? "today" : "yesterday";

  return (
    <div className="lk-theme dk">
      <header className="dk-top">
        <div className="dk-brand">
          <span className="dk-brand-word">{BRAND.shortName}</span>
          <span className="dk-brand-sub">Service requests</span>
        </div>
        <div className="dk-top-right">
          {mode === "demo" && (
            <>
              <span className="dk-sample">Sample data</span>
              <button type="button" className="dk-link" onClick={resetDemo}>
                Reset samples
              </button>
            </>
          )}
          <button type="button" className="dk-link" onClick={() => void refresh()}>
            Refresh
          </button>
        </div>
      </header>

      {error && (
        <p className="dk-error" role="alert">
          {error}
        </p>
      )}

      <main className="dk-main">
        <section className="dk-hero" aria-labelledby="dk-big-label">
          <p className="dk-big">{sinceClose.length}</p>
          <div className="dk-big-copy">
            <h1 id="dk-big-label" className="dk-big-label">
              {sinceClose.length === 1 ? "request" : "requests"} came in since we closed
            </h1>
            <p className="dk-big-sub">
              Counting from {closingLabel} {closingDay}. {callBack.length} on the call-back list.
            </p>
          </div>
          <dl className="dk-quiet">
            {STATUSES.filter((s) => s.key !== "new" && s.key !== "done").map((s) => (
              <div key={s.key}>
                <dt>{s.label}</dt>
                <dd>{counts[s.key] ?? 0}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="dk-callback" aria-labelledby="dk-cb-title">
          <div className="dk-section-head">
            <h2 id="dk-cb-title">Call back this morning</h2>
            <p>Oldest first. New requests, plus anyone with a follow-up due today.</p>
          </div>
          {callBack.length === 0 ? (
            <p className="dk-empty">Nobody is waiting on a call.</p>
          ) : (
            <ol className="dk-tickets">
              {callBack.map((l) => (
                <li key={l.id}>
                  <TicketRow lead={l} now={now} onOpen={() => setOpenId(l.id)} />
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="dk-all" aria-labelledby="dk-all-title">
          <div className="dk-section-head">
            <h2 id="dk-all-title">All requests</h2>
          </div>
          <div className="dk-tabs" role="tablist" aria-label="Filter by status">
            {TABS.map((t) => {
              const n =
                t.key === "all"
                  ? leads.length
                  : t.key === "open"
                    ? leads.filter((l) => l.status !== "done").length
                    : counts[t.key] ?? 0;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.key}
                  className="dk-tab"
                  onClick={() => setTab(t.key)}
                >
                  {t.label} <span>{n}</span>
                </button>
              );
            })}
          </div>
          <div className="dk-table" role="tabpanel" aria-label={`${TABS.find((t) => t.key === tab)?.label} requests`}>
            {listed.length === 0 ? (
              <p className="dk-empty">Nothing here.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th scope="col">No.</th>
                    <th scope="col">Came in</th>
                    <th scope="col">Customer</th>
                    <th scope="col">Vehicle</th>
                    <th scope="col">Status</th>
                    <th scope="col">Follow up</th>
                  </tr>
                </thead>
                <tbody>
                  {listed.map((l) => (
                    <tr key={l.id}>
                      <td className="dk-mono">{ticketNumber(l.id)}</td>
                      <td className="dk-mono">{whenOf(l.created_at, now)}</td>
                      <td>
                        <button type="button" className="dk-rowlink" onClick={() => setOpenId(l.id)}>
                          {l.name}
                        </button>
                      </td>
                      <td>{vehicleLine(l.details)}</td>
                      <td>
                        <span className={`dk-status dk-status-${l.status}`}>{labelOf(l.status)}</span>
                      </td>
                      <td className="dk-mono">{followLabel(l.follow_up_at, now)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </main>

      {current && <Drawer key={current.id} lead={current} now={now} onClose={() => setOpenId(null)} onSave={update} />}
    </div>
  );
}

function TicketRow({ lead, now, onOpen }: { lead: Lead; now: Date; onOpen: () => void }) {
  const d = lead.details;
  const due = followLabel(lead.follow_up_at, now);
  const miles = mileageLine(d);
  return (
    <button type="button" className="dk-ticket" onClick={onOpen}>
      <span className="dk-t-time">
        <span className="dk-t-when">{whenOf(lead.created_at, now)}</span>
        <span className="dk-t-no">No. {ticketNumber(lead.id)}</span>
      </span>
      <span className="dk-t-main">
        <span className="dk-t-name">{lead.name}</span>
        <span className="dk-t-car">
          {vehicleLine(d)}
          {miles && <span> · {miles}</span>}
        </span>
        <span className="dk-t-svc">{servicesOf(d).join(" · ")}</span>
      </span>
      <span className="dk-t-side">
        <span className={`dk-status dk-status-${lead.status}`}>{labelOf(lead.status)}</span>
        {lead.status !== "new" && due && <span className="dk-t-due">Follow up {due.toLowerCase()}</span>}
        <span className="dk-t-drop">{str(d["dropOff"])}</span>
      </span>
    </button>
  );
}

type Patch = { status?: string; follow_up_at?: string | null; notes?: string | null };

function Drawer({
  lead,
  now,
  onClose,
  onSave,
}: {
  lead: Lead;
  now: Date;
  onClose: () => void;
  onSave: (id: string, patch: Patch) => Promise<void>;
}) {
  const d = lead.details;
  const [status, setStatus] = useState(lead.status);
  const [follow, setFollow] = useState(dateInput(lead.follow_up_at));
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saved, setSaved] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closeFn = useRef(onClose);
  closeFn.current = onClose;

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFn.current();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  const dirty = status !== lead.status || follow !== dateInput(lead.follow_up_at) || notes !== (lead.notes ?? "");

  async function save(e: FormEvent) {
    e.preventDefault();
    const follow_up_at = follow ? new Date(`${follow}T09:00:00`).toISOString() : null;
    await onSave(lead.id, { status, follow_up_at, notes: notes.trim() || null });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  }

  const services = servicesOf(d);

  return (
    <div className="dk-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="dk-drawer" role="dialog" aria-modal="true" aria-labelledby="dk-drawer-title">
        <div className="dk-d-head">
          <div>
            <p className="dk-d-no">Repair order No. {ticketNumber(lead.id)}</p>
            <h2 id="dk-drawer-title" className="dk-d-name">
              {lead.name}
            </h2>
            <p className="dk-d-when">Came in {whenOf(lead.created_at, now)}</p>
          </div>
          <button type="button" ref={closeRef} className="dk-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="dk-d-body">
          {/* The vehicle line, printed like the top of a repair order */}
          <div className="dk-vehicle" role="group" aria-label="Vehicle">
            <div>
              <span>Year</span>
              <strong>{str(d["year"]) || "—"}</strong>
            </div>
            <div>
              <span>Make</span>
              <strong>{str(d["make"]) || "—"}</strong>
            </div>
            <div>
              <span>Model</span>
              <strong>{str(d["model"]) || "—"}</strong>
            </div>
            <div>
              <span>Mileage</span>
              <strong>{mileageLine(d) || "—"}</strong>
            </div>
          </div>

          <div className="dk-d-block">
            <h3>Services</h3>
            <ul className="dk-svc">
              {services.length ? services.map((s) => <li key={s}>{s}</li>) : <li>None ticked</li>}
            </ul>
          </div>

          <div className="dk-d-block">
            <h3>Symptoms, in the customer's words</h3>
            <p className="dk-symptoms">{str(d["symptoms"]) || lead.message || "Nothing added."}</p>
          </div>

          <dl className="dk-facts">
            <div>
              <dt>Drop-off</dt>
              <dd>{str(d["dropOff"]) || "—"}</dd>
            </div>
            <div>
              <dt>Preferred day</dt>
              <dd>{str(d["preferredDay"]) || "—"}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{lead.phone ? <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>{lead.phone}</a> : "—"}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{lead.email ? <a href={`mailto:${lead.email}`}>{lead.email}</a> : "—"}</dd>
            </div>
          </dl>

          <form className="dk-d-form" onSubmit={save}>
            <fieldset className="dk-steps">
              <legend>Status</legend>
              <div className="dk-steps-row">
                {STATUSES.map((s, i) => (
                  <button
                    key={s.key}
                    type="button"
                    aria-pressed={status === s.key}
                    className="dk-step"
                    onClick={() => setStatus(s.key)}
                  >
                    <span className="dk-step-no">{i + 1}</span>
                    {s.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="dk-field dk-field-date">
              <label htmlFor="dk-follow">Follow up on</label>
              <input id="dk-follow" type="date" value={follow} onChange={(e) => setFollow(e.target.value)} />
            </div>

            <div className="dk-field">
              <label htmlFor="dk-notes">Estimate note</label>
              <textarea
                id="dk-notes"
                rows={5}
                value={notes}
                placeholder="What you found, what you quoted, what the customer said on the phone."
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="dk-d-actions">
              <button type="submit" className="dk-save" disabled={!dirty}>
                Save changes
              </button>
              <span className="dk-saved" role="status">
                {saved ? "Saved" : ""}
              </span>
            </div>
          </form>
        </div>
      </aside>
    </div>
  );
}

function Locked({ onUnlock }: { onUnlock: (code: string) => Promise<void> }) {
  const [code, setCode] = useState("");
  const [show, setShow] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    await onUnlock(code.trim());
    setBusy(false);
    setTried(true);
  }
  return (
    <div className="lk-theme dk dk-locked">
      <form className="dk-lock" onSubmit={submit}>
        <p className="dk-brand-word">{BRAND.shortName}</p>
        <h1>Staff only</h1>
        <p>Enter the shop passcode to see service requests.</p>
        <label htmlFor="dk-pass">Passcode</label>
        <div className="dk-pass-wrap">
          <input
            id="dk-pass"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            aria-describedby={tried ? "dk-pass-err" : undefined}
          />
          <button
            type="button"
            className="dk-eye"
            aria-label={show ? "Hide passcode" : "Show passcode"}
            aria-pressed={show}
            onClick={() => setShow((s) => !s)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
              {show && <path d="M4 4l16 16" />}
            </svg>
          </button>
        </div>
        {tried && (
          <p id="dk-pass-err" className="dk-pass-err" role="alert">
            That passcode didn't work. Check with the shop owner.
          </p>
        )}
        <button type="submit" className="dk-save" disabled={busy}>
          {busy ? "Checking…" : "Open the dashboard"}
        </button>
      </form>
    </div>
  );
}
