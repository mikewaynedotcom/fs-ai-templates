import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { useLeads, type Lead } from "@/lib/leads";
import { isoDay, longDay, parseDay, parseTime, serviceById } from "@/site/menu";
import { SAMPLE } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

/* Booked -> Reminder sent -> Visited -> Rebook link sent -> Rebooked / No-show */
const STATUSES = [
  { id: "booked", label: "Booked" },
  { id: "reminder_sent", label: "Reminder sent" },
  { id: "visited", label: "Visited" },
  { id: "rebook_sent", label: "Rebook link sent" },
  { id: "rebooked", label: "Rebooked" },
  { id: "no_show", label: "No-show" },
] as const;
const statusLabel = (s: string) =>
  STATUSES.find((x) => x.id === s)?.label ?? (s === "new" ? "Booked" : s);
const norm = (s: string) => (s === "new" ? "booked" : s);

type Det = {
  service?: string;
  stylist?: string;
  date?: string;
  time?: string;
  reminder?: string;
  source?: string;
};
const det = (l: Lead) => (l.details ?? {}) as Det;
const minutesOf = (t?: string) => {
  if (!t) return 0;
  const [h, m] = parseTime(t);
  return h * 60 + m;
};
const byTime = (a: Lead, b: Lead) =>
  (det(a).date ?? "").localeCompare(det(b).date ?? "") ||
  minutesOf(det(a).time) - minutesOf(det(b).time);

export function rebookLink(l: Lead) {
  const svc = serviceById(det(l).service);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return `${origin}/?rebook=${encodeURIComponent(svc?.id ?? String(det(l).service ?? ""))}&src=rebook`;
}

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [openId, setOpenId] = useState<string | null>(null);
  const [tab, setTab] = useState<string>("all");
  const [toast, setToast] = useState<string | null>(null);

  const today = isoDay(new Date());
  const tomorrow = isoDay(new Date(Date.now() + 86_400_000));

  const todays = useMemo(
    () => leads.filter((l) => det(l).date === today).sort(byTime),
    [leads, today],
  );
  const active = todays.filter((l) => norm(l.status) !== "no_show");
  const dueRebook = useMemo(
    () => leads.filter((l) => norm(l.status) === "visited").sort(byTime),
    [leads],
  );
  const reminders = useMemo(
    () => leads.filter((l) => det(l).date === tomorrow && norm(l.status) === "booked").sort(byTime),
    [leads, tomorrow],
  );
  const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
  const next = active.find((l) => minutesOf(det(l).time) >= nowMin && norm(l.status) !== "visited");

  const listed = useMemo(
    () =>
      [...leads]
        .filter((l) => tab === "all" || norm(l.status) === tab)
        .sort((a, b) => byTime(b, a)),
    [leads, tab],
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: leads.length };
    for (const l of leads) c[norm(l.status)] = (c[norm(l.status)] ?? 0) + 1;
    return c;
  }, [leads]);

  const open = leads.find((l) => l.id === openId) ?? null;

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };
  const setStatus = (l: Lead, status: string) => {
    void update(l.id, { status });
    flash(`${l.name.split(" ")[0]}: ${statusLabel(status)}`);
  };
  const copyLink = async (l: Lead) => {
    const link = rebookLink(l);
    try {
      await navigator.clipboard.writeText(link);
      flash("Rebooking link copied. Paste it into your text.");
    } catch {
      window.prompt("Copy this rebooking link", link);
    }
  };

  if (mode === "loading") {
    return (
      <div className="dash-ss dash-ss--center">
        <p className="dash-quiet">Opening the ledger…</p>
      </div>
    );
  }

  if (locked) return <Passcode onUnlock={unlock} error={error} />;

  return (
    <div className="dash-ss">
      <header className="dash-top">
        <div className="dash-brand">
          <p className="dash-wordmark">
            Saffron <span className="dash-amp">&amp;</span> Silk
          </p>
          <p className="dash-quiet">Front desk ledger · {longDay(today)}</p>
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

      {error && (
        <p className="dash-error" role="alert">
          {error}
        </p>
      )}

      <main className="dash-main">
        <section className="dash-hero" aria-labelledby="big-number">
          <div className="dash-oval">
            <p className="dash-oval-kind">Today</p>
            <p id="big-number" className="dash-big">
              {active.length}
            </p>
            <p className="dash-big-label">{active.length === 1 ? "appointment" : "appointments"}</p>
          </div>
          <div className="dash-hero-copy">
            <p className="dash-next-label">Next in the chair</p>
            <p className="dash-next">
              {next
                ? `${det(next).time} · ${det(next).service} with ${det(next).stylist === "First available" ? "first available" : det(next).stylist}`
                : active.length
                  ? "Everyone on today's book has been seen."
                  : "Nothing on the book today."}
            </p>
            <ul className="dash-secondary" aria-label="Also waiting">
              <li>
                <strong>{reminders.length}</strong> reminders to send for tomorrow
              </li>
              <li>
                <strong>{dueRebook.length}</strong> due for a rebooking link
              </li>
            </ul>
          </div>
        </section>

        <div className="dash-columns">
          <section className="dash-today" aria-labelledby="today-title">
            <h2 id="today-title" className="dash-h2">
              Today's appointments
            </h2>
            {todays.length === 0 ? (
              <p className="dash-empty">No appointments today.</p>
            ) : (
              <div className="dash-ledger">
                <div className="dash-ledger-head" aria-hidden="true">
                  <span>Time</span>
                  <span>Client</span>
                  <span>Status</span>
                  <span>Next step</span>
                </div>
                <ol className="dash-ledger-rows">
                  {todays.map((l) => {
                    const s = norm(l.status);
                    const d = det(l);
                    return (
                      <li key={l.id} className={`dash-entry is-${s}`}>
                        <p className="dash-entry-time">{d.time}</p>
                        <button
                          type="button"
                          className="dash-entry-open"
                          onClick={() => setOpenId(l.id)}
                        >
                          <span className="dash-entry-name">{l.name}</span>
                          <span className="dash-entry-what">
                            {d.service} · {d.stylist}
                          </span>
                        </button>
                        <span className={`dash-status is-${s}`}>{statusLabel(s)}</span>
                        <div className="dash-entry-actions">
                          {s === "booked" && (
                            <button
                              type="button"
                              className="dash-btn"
                              onClick={() => setStatus(l, "reminder_sent")}
                            >
                              Mark reminder sent
                            </button>
                          )}
                          {(s === "booked" || s === "reminder_sent") && (
                            <>
                              <button
                                type="button"
                                className="dash-btn dash-btn--solid"
                                onClick={() => setStatus(l, "visited")}
                              >
                                Mark visited
                              </button>
                              <button
                                type="button"
                                className="dash-link"
                                onClick={() => setStatus(l, "no_show")}
                              >
                                No-show
                              </button>
                            </>
                          )}
                          {s === "visited" && (
                            <button type="button" className="dash-btn" onClick={() => copyLink(l)}>
                              Copy rebooking link
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}
          </section>

          <aside className="dash-side">
            <section aria-labelledby="rebook-title">
              <h2 id="rebook-title" className="dash-h2">
                Due for a rebooking link
              </h2>
              <p className="dash-quiet dash-side-note">Visited, with no next appointment yet.</p>
              {dueRebook.length === 0 ? (
                <p className="dash-empty">All caught up.</p>
              ) : (
                <ul className="dash-list">
                  {dueRebook.map((l) => (
                    <li key={l.id}>
                      <button
                        type="button"
                        className="dash-list-open"
                        onClick={() => setOpenId(l.id)}
                      >
                        <span className="dash-entry-name">{l.name}</span>
                        <span className="dash-entry-what">
                          {det(l).service} · seen {det(l).date ? shortDay(det(l).date!) : ""}
                        </span>
                      </button>
                      <div className="dash-list-actions">
                        <button type="button" className="dash-btn" onClick={() => copyLink(l)}>
                          Copy rebooking link
                        </button>
                        <button
                          type="button"
                          className="dash-link"
                          onClick={() => setStatus(l, "rebook_sent")}
                        >
                          Mark link sent
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section aria-labelledby="remind-title">
              <h2 id="remind-title" className="dash-h2">
                Reminders for tomorrow
              </h2>
              {reminders.length === 0 ? (
                <p className="dash-empty">No reminders waiting.</p>
              ) : (
                <ul className="dash-list">
                  {reminders.map((l) => (
                    <li key={l.id}>
                      <button
                        type="button"
                        className="dash-list-open"
                        onClick={() => setOpenId(l.id)}
                      >
                        <span className="dash-entry-name">{l.name}</span>
                        <span className="dash-entry-what">
                          {det(l).time} · {det(l).service} · by{" "}
                          {det(l).reminder === "email" ? "email" : "text"}
                        </span>
                      </button>
                      <div className="dash-list-actions">
                        <button
                          type="button"
                          className="dash-btn"
                          onClick={() => setStatus(l, "reminder_sent")}
                        >
                          Mark reminder sent
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </aside>
        </div>

        <section className="dash-all" aria-labelledby="all-title">
          <h2 id="all-title" className="dash-h2">
            All bookings
          </h2>
          <div className="dash-tabs" role="tablist" aria-label="Filter by status">
            {[{ id: "all", label: "All" }, ...STATUSES].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={tab === t.id ? "is-on" : ""}
                onClick={() => setTab(t.id)}
              >
                {t.label} <span className="dash-count">{counts[t.id] ?? 0}</span>
              </button>
            ))}
          </div>
          {listed.length === 0 ? (
            <p className="dash-empty">Nothing here yet.</p>
          ) : (
            <ul className="dash-rows" role="tabpanel">
              {listed.map((l) => {
                const s = norm(l.status);
                return (
                  <li key={l.id}>
                    <button type="button" className="dash-row" onClick={() => setOpenId(l.id)}>
                      <span className="dash-row-when">
                        {det(l).date ? shortDay(det(l).date!) : "No date"} · {det(l).time}
                      </span>
                      <span className="dash-row-name">{l.name}</span>
                      <span className="dash-row-what">{det(l).service}</span>
                      <span className="dash-row-src">{l.source ?? det(l).source ?? ""}</span>
                      <span className={`dash-status is-${s}`}>{statusLabel(s)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>

      {open && (
        <Drawer
          lead={open}
          onClose={() => setOpenId(null)}
          onSave={(patch) => {
            void update(open.id, patch);
            flash("Saved");
          }}
          onCopy={() => copyLink(open)}
        />
      )}

      <p className={`dash-toast${toast ? " is-on" : ""}`} role="status" aria-live="polite">
        {toast}
      </p>
    </div>
  );
}

function shortDay(iso: string) {
  return parseDay(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/* ---------------- Drill-in drawer ---------------- */

function Drawer({
  lead,
  onClose,
  onSave,
  onCopy,
}: {
  lead: Lead;
  onClose: () => void;
  onSave: (p: { status: string; follow_up_at: string | null; notes: string | null }) => void;
  onCopy: () => void;
}) {
  const d = det(lead);
  const [status, setStatus] = useState(norm(lead.status));
  const [follow, setFollow] = useState(
    lead.follow_up_at ? isoDay(new Date(lead.follow_up_at)) : "",
  );
  const [notes, setNotes] = useState(lead.notes ?? "");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function save(e: FormEvent) {
    e.preventDefault();
    onSave({
      status,
      follow_up_at: follow ? new Date(`${follow}T09:00:00`).toISOString() : null,
      notes: notes.trim() || null,
    });
    onClose();
  }

  return (
    <div className="dash-drawer-wrap">
      <button
        type="button"
        className="dash-scrim"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
      />
      <aside className="dash-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div className="dash-drawer-head">
          <div>
            <p className="dash-eyebrow">{d.service}</p>
            <h2 id="drawer-title" className="dash-drawer-title">
              {lead.name}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="dash-close"
            onClick={onClose}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <dl className="dash-facts">
          <div>
            <dt>When</dt>
            <dd>{d.date ? `${longDay(d.date)}, ${d.time}` : "No date"}</dd>
          </div>
          <div>
            <dt>With</dt>
            <dd>{d.stylist}</dd>
          </div>
          <div>
            <dt>Reminder</dt>
            <dd>{d.reminder === "email" ? "By email" : "By text"}</dd>
          </div>
          <div>
            <dt>Found us</dt>
            <dd>{lead.source ?? d.source ?? "Not given"}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              {lead.phone ? (
                <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>{lead.phone}</a>
              ) : (
                "Not given"
              )}
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{lead.email ? <a href={`mailto:${lead.email}`}>{lead.email}</a> : "Not given"}</dd>
          </div>
        </dl>

        <div className="dash-rebook-box">
          <p className="dash-eyebrow">Rebooking link</p>
          <p className="dash-link-preview">{rebookLink(lead)}</p>
          <button type="button" className="dash-btn" onClick={onCopy}>
            Copy rebooking link
          </button>
        </div>

        <form onSubmit={save} className="dash-form">
          <fieldset>
            <legend className="dash-eyebrow">Status</legend>
            <div className="dash-status-pick">
              {STATUSES.map((s) => (
                <label key={s.id} className={status === s.id ? "is-on" : ""}>
                  <input
                    type="radio"
                    name="status"
                    value={s.id}
                    checked={status === s.id}
                    onChange={() => setStatus(s.id)}
                  />
                  {s.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="dash-field">
            <span className="dash-eyebrow">Follow up on</span>
            <input type="date" value={follow} onChange={(e) => setFollow(e.target.value)} />
          </label>
          <label className="dash-field">
            <span className="dash-eyebrow">Notes</span>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Formulas, preferences, anything to remember next time"
            />
          </label>
          <div className="dash-form-actions">
            <button type="button" className="dash-link" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="dash-btn dash-btn--solid">
              Save changes
            </button>
          </div>
        </form>
        <p className="dash-quiet dash-received">
          Booked online{" "}
          {new Date(lead.created_at).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          })}
        </p>
      </aside>
    </div>
  );
}

/* ---------------- Passcode ---------------- */

function Passcode({
  onUnlock,
  error,
}: {
  onUnlock: (c: string) => Promise<void>;
  error: string | null;
}) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [show, setShow] = useState(false);
  return (
    <div className="dash-ss dash-ss--center">
      <form
        className="dash-lock"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!code.trim()) return;
          setBusy(true);
          await onUnlock(code.trim());
          setBusy(false);
          setTried(true);
        }}
      >
        <p className="dash-wordmark">
          Saffron <span className="dash-amp">&amp;</span> Silk
        </p>
        <h1 className="dash-lock-title">The front desk ledger</h1>
        <label className="dash-field">
          <span className="dash-eyebrow">Staff passcode</span>
          <span className="dash-pass">
            <input
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button
              type="button"
              className="dash-eye"
              aria-label={show ? "Hide passcode" : "Show passcode"}
              aria-pressed={show}
              onClick={() => setShow((v) => !v)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
                <circle cx="12" cy="12" r="2.8" />
                {show && <path d="M4 4l16 16" />}
              </svg>
            </button>
          </span>
        </label>
        {(tried || error) && (
          <p className="dash-error">{error ?? "That passcode didn't work. Try again."}</p>
        )}
        <button type="submit" className="dash-btn dash-btn--solid" disabled={busy}>
          {busy ? "Checking…" : "Open the ledger"}
        </button>
        <p className="dash-quiet">{BRAND.name} staff only.</p>
      </form>
    </div>
  );
}
