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

const TABS: { key: string; label: string }[] = [
  { key: "open", label: "Open" },
  ...STATUSES,
  { key: "all", label: "All" },
];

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
      .filter(
        (l) =>
          l.status === "new" ||
          (l.status !== "done" && !!l.follow_up_at && new Date(l.follow_up_at) <= eod),
      )
      .sort((a, b) => +new Date(a.created_at) - +new Date(b.created_at));
  }, [leads, now]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const l of leads) c[l.status] = (c[l.status] ?? 0) + 1;
    return c;
  }, [leads]);

  const listed = useMemo(() => {
    const rows =
      tab === "all"
        ? leads
        : tab === "open"
          ? leads.filter((l) => l.status !== "done")
          : leads.filter((l) => l.status === tab);
    return [...rows].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
  }, [leads, tab]);

  const current = leads.find((l) => l.id === openId) ?? null;

  // Side columns: who has an appointment, and whose estimate is out.
  const byStatus = (k: string) =>
    leads
      .filter((l) => l.status === k)
      .sort(
        (a, b) =>
          +new Date(a.follow_up_at ?? a.created_at) - +new Date(b.follow_up_at ?? b.created_at),
      );
  const appointments = byStatus("appointment");
  const estimates = byStatus("estimate");

  if (mode === "loading") {
    return (
      <div className="rs-theme rd">
        <p className="rd-loading">Loading service requests…</p>
      </div>
    );
  }

  if (locked) return <Locked onUnlock={unlock} />;

  const closingLabel = closing.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const closingDay = closing.toDateString() === now.toDateString() ? "today" : "yesterday";

  return (
    <div className="rs-theme rd">
      <header className="rd-top">
        <div className="rd-brand">
          <span className="rd-brand-plate">{BRAND.shortName}</span>
          <span className="rd-brand-sub">Service desk</span>
        </div>
        <div className="rd-top-right">
          {mode === "demo" && (
            <>
              <span className="rd-sample">Sample data</span>
              <button type="button" className="rd-link" onClick={resetDemo}>
                Reset samples
              </button>
            </>
          )}
          <button type="button" className="rd-link" onClick={() => void refresh()}>
            Refresh
          </button>
        </div>
      </header>

      {error && (
        <p className="rd-error" role="alert">
          {error}
        </p>
      )}

      <main className="rd-main">
        <section className="rd-hero" aria-labelledby="rd-big-label">
          <div className="rd-badge" aria-hidden="true">
            <span>{sinceClose.length}</span>
          </div>
          <div className="rd-hero-copy">
            <h1 id="rd-big-label" className="rd-hero-title">
              <span className="rd-sr">{sinceClose.length} </span>
              {sinceClose.length === 1 ? "request" : "requests"} came in after hours
            </h1>
            <p className="rd-hero-sub">
              Counting from {closingLabel} {closingDay}. {callBack.length} on the call-back list.
            </p>
          </div>
          <dl className="rd-quiet">
            {STATUSES.filter((s) => s.key !== "new" && s.key !== "done").map((s) => (
              <div key={s.key}>
                <dt>{s.label}</dt>
                <dd>{counts[s.key] ?? 0}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="rd-columns">
          <section className="rd-callback" aria-labelledby="rd-cb-title">
            <div className="rd-head">
              <h2 id="rd-cb-title" className="rd-plate">
                Call back this morning
              </h2>
              <p>Oldest first. New requests, plus anyone with a follow-up due today.</p>
            </div>
            {callBack.length === 0 ? (
              <p className="rd-empty">Nobody is waiting on a call.</p>
            ) : (
              <ol className="rd-cards">
                {callBack.map((l) => (
                  <li key={l.id}>
                    <CallRow lead={l} now={now} onOpen={() => setOpenId(l.id)} />
                  </li>
                ))}
              </ol>
            )}
          </section>

          <div className="rd-side">
            <SideList
              id="rd-appt"
              title="Appointments set"
              empty="No appointments booked yet."
              rows={appointments}
              now={now}
              onOpen={setOpenId}
            />
            <SideList
              id="rd-est"
              title="Estimates out"
              empty="No estimates waiting on an answer."
              rows={estimates}
              now={now}
              onOpen={setOpenId}
            />
          </div>
        </div>

        <section className="rd-all" aria-labelledby="rd-all-title">
          <div className="rd-head">
            <h2 id="rd-all-title" className="rd-plate">
              All requests
            </h2>
          </div>
          <div className="rd-tabs" role="tablist" aria-label="Filter by status">
            {TABS.map((t) => {
              const n =
                t.key === "all"
                  ? leads.length
                  : t.key === "open"
                    ? leads.filter((l) => l.status !== "done").length
                    : (counts[t.key] ?? 0);
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.key}
                  className="rd-tab"
                  onClick={() => setTab(t.key)}
                >
                  {t.label} <span>{n}</span>
                </button>
              );
            })}
          </div>
          <div
            className="rd-table"
            role="tabpanel"
            aria-label={`${TABS.find((t) => t.key === tab)?.label} requests`}
          >
            {listed.length === 0 ? (
              <p className="rd-empty">Nothing here.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th scope="col">Request</th>
                    <th scope="col">Came in</th>
                    <th scope="col">Customer</th>
                    <th scope="col">Car</th>
                    <th scope="col">Status</th>
                    <th scope="col">Follow up</th>
                  </tr>
                </thead>
                <tbody>
                  {listed.map((l) => (
                    <tr key={l.id}>
                      <td className="rd-num">{ticketNumber(l.id)}</td>
                      <td>{whenOf(l.created_at, now)}</td>
                      <td>
                        <button
                          type="button"
                          className="rd-rowlink"
                          onClick={() => setOpenId(l.id)}
                        >
                          {l.name}
                        </button>
                      </td>
                      <td>{vehicleLine(l.details)}</td>
                      <td>
                        <span className={`rd-status rd-status-${l.status}`}>
                          {labelOf(l.status)}
                        </span>
                      </td>
                      <td>{followLabel(l.follow_up_at, now)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </main>

      {current && (
        <Drawer
          key={current.id}
          lead={current}
          now={now}
          onClose={() => setOpenId(null)}
          onSave={update}
        />
      )}
    </div>
  );
}

function SideList({
  id,
  title,
  empty,
  rows,
  now,
  onOpen,
}: {
  id: string;
  title: string;
  empty: string;
  rows: Lead[];
  now: Date;
  onOpen: (id: string) => void;
}) {
  return (
    <section className="rd-sidelist" aria-labelledby={id}>
      <h2 id={id} className="rd-side-title">
        {title} <span>{rows.length}</span>
      </h2>
      {rows.length === 0 ? (
        <p className="rd-empty rd-empty-sm">{empty}</p>
      ) : (
        <ul>
          {rows.map((l) => {
            const due = followLabel(l.follow_up_at, now);
            return (
              <li key={l.id}>
                <button type="button" onClick={() => onOpen(l.id)}>
                  <span className="rd-s-name">{l.name}</span>
                  <span className="rd-s-car">{vehicleLine(l.details)}</span>
                  {due && (
                    <span className={`rd-s-due${due === "Overdue" ? " is-late" : ""}`}>
                      Follow up {due.toLowerCase()}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function CallRow({ lead, now, onOpen }: { lead: Lead; now: Date; onOpen: () => void }) {
  const d = lead.details;
  const due = followLabel(lead.follow_up_at, now);
  const miles = mileageLine(d);
  return (
    <button
      type="button"
      className={`rd-card${lead.status === "new" ? " is-new" : ""}`}
      onClick={onOpen}
    >
      <span className="rd-c-top">
        <span className="rd-c-name">{lead.name}</span>
        <span className={`rd-status rd-status-${lead.status}`}>{labelOf(lead.status)}</span>
      </span>
      <span className="rd-c-car">
        {vehicleLine(d)}
        {miles && <span> · {miles}</span>}
      </span>
      <span className="rd-c-svc">{servicesOf(d).join(" · ")}</span>
      <span className="rd-c-foot">
        <span>{whenOf(lead.created_at, now)}</span>
        <span>{str(d["dropOff"])}</span>
        {lead.status !== "new" && due && (
          <span className="rd-c-due">Follow up {due.toLowerCase()}</span>
        )}
        {lead.phone && <span className="rd-c-phone">{lead.phone}</span>}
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

  const dirty =
    status !== lead.status ||
    follow !== dateInput(lead.follow_up_at) ||
    notes !== (lead.notes ?? "");

  async function save(e: FormEvent) {
    e.preventDefault();
    const follow_up_at = follow ? new Date(`${follow}T09:00:00`).toISOString() : null;
    await onSave(lead.id, { status, follow_up_at, notes: notes.trim() || null });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  }

  const services = servicesOf(d);

  return (
    <div className="rd-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside
        className="rd-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rd-drawer-title"
      >
        <div className="rd-d-head">
          <div>
            <p className="rd-d-no">Request No. {ticketNumber(lead.id)}</p>
            <h2 id="rd-drawer-title" className="rd-d-name">
              {lead.name}
            </h2>
            <p className="rd-d-when">Came in {whenOf(lead.created_at, now)}</p>
          </div>
          <button
            type="button"
            ref={closeRef}
            className="rd-close"
            onClick={onClose}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="rd-d-body">
          {/* The car, painted on an enamel plate */}
          <div className="rd-vehicle" role="group" aria-label="Car">
            <strong>{vehicleLine(d)}</strong>
            <span>{mileageLine(d) || "Mileage not given"}</span>
          </div>

          <div className="rd-d-block">
            <h3>What it needs</h3>
            <ul className="rd-svc">
              {services.length ? services.map((s) => <li key={s}>{s}</li>) : <li>None picked</li>}
            </ul>
          </div>

          <div className="rd-d-block">
            <h3>In the driver's words</h3>
            <p className="rd-symptoms">{str(d["symptoms"]) || lead.message || "Nothing added."}</p>
          </div>

          <dl className="rd-facts">
            <div>
              <dt>Drop-off</dt>
              <dd>{str(d["dropOff"]) || "—"}</dd>
            </div>
            <div>
              <dt>Best day</dt>
              <dd>{str(d["preferredDay"]) || "—"}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                {lead.phone ? (
                  <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>{lead.phone}</a>
                ) : (
                  "—"
                )}
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{lead.email ? <a href={`mailto:${lead.email}`}>{lead.email}</a> : "—"}</dd>
            </div>
          </dl>

          <form className="rd-d-form" onSubmit={save}>
            <fieldset className="rd-steps">
              <legend>Status</legend>
              <div className="rd-steps-row">
                {STATUSES.map((s, i) => (
                  <button
                    key={s.key}
                    type="button"
                    aria-pressed={status === s.key}
                    className="rd-step"
                    onClick={() => setStatus(s.key)}
                  >
                    <span className="rd-step-no">{i + 1}</span>
                    {s.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="rd-field rd-field-date">
              <label htmlFor="rd-follow">Follow up on</label>
              <input
                id="rd-follow"
                type="date"
                value={follow}
                onChange={(e) => setFollow(e.target.value)}
              />
            </div>

            <div className="rd-field">
              <label htmlFor="rd-notes">Estimate note</label>
              <textarea
                id="rd-notes"
                rows={5}
                value={notes}
                placeholder="What you found, what you quoted, what the customer said on the phone."
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="rd-d-actions">
              <button type="submit" className="rd-save" disabled={!dirty}>
                Save changes
              </button>
              <span className="rd-saved" role="status">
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
    <div className="rs-theme rd rd-locked">
      <div className="rd-lock-brand">
        <p className="rd-brand-plate">{BRAND.shortName}</p>
        <p className="rd-lock-line">
          The service desk. After-hours requests, appointments and estimates in one place.
        </p>
      </div>
      <form className="rd-lock" onSubmit={submit}>
        <h1>Staff only</h1>
        <p>Enter the shop passcode to see service requests.</p>
        <label htmlFor="rd-pass">Passcode</label>
        <div className="rd-pass-wrap">
          <input
            id="rd-pass"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            aria-describedby={tried ? "rd-pass-err" : undefined}
          />
          <button
            type="button"
            className="rd-eye"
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
          <p id="rd-pass-err" className="rd-pass-err" role="alert">
            That passcode didn't work. Check with the shop owner.
          </p>
        )}
        <button type="submit" className="rd-save" disabled={busy}>
          {busy ? "Checking…" : "Open the dashboard"}
        </button>
      </form>
    </div>
  );
}
