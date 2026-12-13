// Harbor & Pine — staff callback forecast at /dashboard.
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { MONTHS, STATUSES, statusLabel } from "@/site/coverage";
import { Barometer, Glyph, type GlyphName } from "@/site/Glyphs";
import { SAMPLE } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

const OPEN = ["new", "called", "review_booked", "quoted"];
const TABS = [{ id: "open", label: "Open" }, ...STATUSES, { id: "all", label: "All" }];

type D = {
  businessType?: string;
  employees?: string;
  currentCoverage?: string[];
  renewalMonth?: string;
  worry?: string;
  bestTime?: string;
};
const det = (l: Lead) => (l.details ?? {}) as D;

/* ---------- date helpers ---------- */
const dayStart = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) => dayStart(a).getTime() === dayStart(b).getTime();
const time = (d: Date) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
function dueLabel(iso: string | null | undefined, now: Date) {
  if (!iso) return { text: "No date set", tone: "none" as const };
  const d = new Date(iso);
  const tomorrow = new Date(dayStart(now).getTime() + 86400000);
  if (d < now) {
    const when = sameDay(d, now)
      ? time(d)
      : d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
    return { text: `Overdue · ${when}`, tone: "late" as const };
  }
  if (sameDay(d, now)) return { text: `Today · ${time(d)}`, tone: "today" as const };
  if (sameDay(d, tomorrow)) return { text: `Tomorrow · ${time(d)}`, tone: "later" as const };
  return {
    text: d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }),
    tone: "later" as const,
  };
}
function toLocalInput(iso: string | null | undefined) {
  if (!iso) return "";
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
/** The 1st of the next time this month comes around (this month counts). */
function nextRenewal(month: string, now: Date) {
  const m = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  if (m < 0) return null;
  const y = m >= now.getMonth() ? now.getFullYear() : now.getFullYear() + 1;
  return new Date(y, m, 1);
}
/** Reminder: 60 days before the renewal month, 10am. If that has passed, the next weekday at 10am. */
function reminderFor(renewal: Date, now: Date) {
  const r = new Date(renewal.getTime() - 60 * 86400000);
  r.setHours(10, 0, 0, 0);
  if (r > now) return { date: r, late: false };
  const n = new Date(now);
  do n.setDate(n.getDate() + 1);
  while (n.getDay() === 0 || n.getDay() === 6);
  n.setHours(10, 0, 0, 0);
  return { date: n, late: true };
}
const fmtDay = (d: Date) =>
  d.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });

/* ---------- forecast helpers (display only) ---------- */
const TONE_GLYPH: Record<"late" | "today" | "later" | "none", GlyphName> = {
  late: "rain",
  today: "sun",
  later: "partly",
  none: "fog",
};
/** The day heading a callback sits under in the forecast list. */
function dayGroup(iso: string | null | undefined, now: Date) {
  if (!iso) return "No date set";
  const d = new Date(iso);
  if (d < now && !sameDay(d, now)) return "Past due";
  if (sameDay(d, now)) return "Today";
  if (sameDay(d, new Date(dayStart(now).getTime() + 86400000))) return "Tomorrow";
  return d.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
}

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [tab, setTab] = useState("open");
  const [openId, setOpenId] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  const endOfToday = useMemo(() => new Date(dayStart(now).getTime() + 86400000 - 1), [now]);

  const dueToday = leads.filter(
    (l) => l.follow_up_at && new Date(l.follow_up_at) <= endOfToday && l.status !== "bound",
  );
  const overdue = dueToday.filter((l) => new Date(l.follow_up_at!) < now).length;
  const newThisWeek = leads.filter(
    (l) => now.getTime() - new Date(l.created_at).getTime() < 7 * 86400000,
  ).length;
  const booked = leads.filter((l) => l.status === "review_booked").length;

  const list = useMemo(() => {
    const f = leads.filter((l) =>
      tab === "all" ? true : tab === "open" ? OPEN.includes(l.status) : l.status === tab,
    );
    return [...f].sort((a, b) => {
      const ta = a.follow_up_at ? new Date(a.follow_up_at).getTime() : Infinity;
      const tb = b.follow_up_at ? new Date(b.follow_up_at).getTime() : Infinity;
      return ta - tb || new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [leads, tab]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {
      all: leads.length,
      open: leads.filter((l) => OPEN.includes(l.status)).length,
    };
    for (const s of STATUSES) c[s.id] = leads.filter((l) => l.status === s.id).length;
    return c;
  }, [leads]);

  const renewals = useMemo(() => {
    const groups: { key: string; label: string; date: Date; items: Lead[] }[] = [];
    for (let i = 0; i < 12; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      groups.push({
        key: `${d.getFullYear()}-${d.getMonth()}`,
        label: MONTHS[d.getMonth()] ?? "",
        date: d,
        items: [],
      });
    }
    for (const l of leads) {
      const r = det(l).renewalMonth ? nextRenewal(det(l).renewalMonth!, now) : null;
      if (!r) continue;
      groups.find((g) => g.key === `${r.getFullYear()}-${r.getMonth()}`)?.items.push(l);
    }
    return groups;
  }, [leads, now]);

  const current = leads.find((l) => l.id === openId) ?? null;

  function scheduleReminder(l: Lead) {
    const r = nextRenewal(det(l).renewalMonth ?? "", now);
    if (!r) return;
    const { date } = reminderFor(r, now);
    const line = `Renewal reminder set for ${fmtDay(date)} (renews ${MONTHS[r.getMonth()]} ${r.getFullYear()}).`;
    void update(l.id, {
      follow_up_at: date.toISOString(),
      notes: l.notes ? `${l.notes}\n${line}` : line,
    });
  }

  if (mode === "loading") {
    return (
      <div className="dash-hp">
        <p className="hd-loading">Reading the forecast…</p>
      </div>
    );
  }
  if (locked) return <LockScreen unlock={unlock} />;

  return (
    <div className="dash-hp">
      <header className="hd-band">
        <div className="hd-band-inner">
          <div className="hd-mark">
            <Glyph name="umbrella" size={30} />
            <span>
              <strong>{BRAND.shortName}</strong> Callback forecast
            </span>
          </div>
          <div className="hd-band-right">
            {mode === "demo" && (
              <>
                <span className="hd-sample">Sample data</span>
                <button className="hd-band-btn" onClick={resetDemo}>
                  Reset samples
                </button>
              </>
            )}
            <a className="hd-band-link" href="/">
              View site
            </a>
          </div>
        </div>
      </header>

      <main className="hd-main">
        {error && (
          <p className="hd-error" role="alert">
            {error}
          </p>
        )}

        <section className="hd-hero" aria-label="Today">
          <div className="hd-hero-dial">
            <Barometer value={dueToday.length === 0 ? 1 : overdue > 0 ? 0.12 : 0.5} size={128} />
          </div>
          <p className="hd-date">
            Today · {now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}
          </p>
          <div className="hd-big">
            <span className="hd-big-num">{dueToday.length}</span>
            <span className="hd-big-label">
              {dueToday.length === 1 ? "callback due today" : "callbacks due today"}
              {overdue > 0 && <em>{overdue} already past due</em>}
            </span>
          </div>
          <dl className="hd-quiet">
            <div>
              <dt>New this week</dt>
              <dd>{newThisWeek}</dd>
            </div>
            <div>
              <dt>Reviews booked</dt>
              <dd>{booked}</dd>
            </div>
          </dl>
        </section>

        <div className="hd-columns">
          <section className="hd-callbacks" aria-labelledby="hd-cb">
            <div className="hd-sec-head">
              <h2 id="hd-cb">Callback forecast</h2>
              <span className="hd-sec-note">Soonest first</span>
            </div>
            <div className="hd-tabs" role="tablist" aria-label="Filter by status">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  className="hd-tab"
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                  <span className="hd-tab-count">{counts[t.id] ?? 0}</span>
                </button>
              ))}
            </div>
            {list.length === 0 ? (
              <p className="hd-empty">
                Nothing here. New requests from the website land in this list.
              </p>
            ) : (
              <ol className="hd-list">
                {list.map((l, i) => {
                  const d = det(l);
                  const due = dueLabel(l.follow_up_at, now);
                  const group = dayGroup(l.follow_up_at, now);
                  const prev = i > 0 ? dayGroup(list[i - 1]!.follow_up_at, now) : null;
                  return (
                    <li key={l.id}>
                      {group !== prev && <h3 className="hd-day">{group}</h3>}
                      <button
                        className="hd-row"
                        onClick={() => setOpenId(l.id)}
                        aria-label={`Open ${l.name}`}
                      >
                        <Glyph
                          name={TONE_GLYPH[due.tone]}
                          size={34}
                          className={`hd-tone-${due.tone}`}
                        />
                        <span className="hd-row-main">
                          <span className="hd-row-name">{l.name}</span>
                          <span className="hd-row-sub">
                            {d.businessType ?? "Business not given"}
                            {d.employees ? ` · ${d.employees}` : ""}
                            {d.bestTime ? ` · best ${d.bestTime.toLowerCase()}` : ""}
                            {d.renewalMonth && d.renewalMonth !== "I don't know"
                              ? ` · renews ${d.renewalMonth}`
                              : ""}
                          </span>
                        </span>
                        <span className={`hd-due hd-due-${due.tone}`}>{due.text}</span>
                        <span className={`hd-status hd-status-${l.status}`}>
                          {statusLabel(l.status)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </section>

          <section className="hd-renewals" aria-labelledby="hd-rn">
            <div className="hd-sec-head">
              <h2 id="hd-rn">Renewal almanac</h2>
              <span className="hd-sec-note">Next 12 months</span>
            </div>
            <p className="hd-renew-help">
              A reminder sets the next follow-up 60 days before the renewal month.
            </p>
            <ol className="hd-months">
              {renewals.map((g) => (
                <li key={g.key} className={g.items.length ? "has-items" : undefined}>
                  <h3>
                    {g.label} <span>{g.date.getFullYear()}</span>
                  </h3>
                  {g.items.length === 0 ? (
                    <p className="hd-month-empty">No renewals</p>
                  ) : (
                    <ul>
                      {g.items.map((l) => {
                        const r = nextRenewal(det(l).renewalMonth ?? "", now)!;
                        const rem = reminderFor(r, now);
                        const set = l.follow_up_at && sameDay(new Date(l.follow_up_at), rem.date);
                        return (
                          <li key={l.id}>
                            <button className="hd-renew-name" onClick={() => setOpenId(l.id)}>
                              {l.name}
                              <span>{det(l).businessType}</span>
                            </button>
                            {set ? (
                              <span className="hd-renew-set">
                                Reminder {fmtDay(rem.date).replace(/, \d{4}$/, "")}
                              </span>
                            ) : (
                              <button className="hd-small-btn" onClick={() => scheduleReminder(l)}>
                                {rem.late ? "Remind tomorrow" : "Schedule reminder"}
                              </button>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>

      {current && (
        <Drawer
          key={current.id}
          lead={current}
          now={now}
          onClose={() => setOpenId(null)}
          onSave={(patch) => update(current.id, patch)}
          onReminder={() => scheduleReminder(current)}
        />
      )}
    </div>
  );
}

/* ---------- Drill-in drawer ---------- */
function Drawer({
  lead,
  now,
  onClose,
  onSave,
  onReminder,
}: {
  lead: Lead;
  now: Date;
  onClose: () => void;
  onSave: (p: {
    status: string;
    follow_up_at: string | null;
    notes: string | null;
  }) => Promise<void> | void;
  onReminder: () => void;
}) {
  const d = det(lead);
  const [status, setStatus] = useState(lead.status);
  const [follow, setFollow] = useState(toLocalInput(lead.follow_up_at));
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saved, setSaved] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const closeFn = useRef(onClose);
  closeFn.current = onClose;
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeFn.current();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, []);

  // pick up changes made outside the drawer (e.g. a reminder)
  useEffect(() => {
    setFollow(toLocalInput(lead.follow_up_at));
    setNotes(lead.notes ?? "");
  }, [lead.follow_up_at, lead.notes]);

  async function save(e: FormEvent) {
    e.preventDefault();
    await onSave({
      status,
      follow_up_at: follow ? new Date(follow).toISOString() : null,
      notes: notes.trim() || null,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }

  const renewal = d.renewalMonth ? nextRenewal(d.renewalMonth, now) : null;
  const phoneHref = lead.phone ? `tel:${lead.phone.replace(/\D/g, "")}` : null;

  return (
    <div className="hd-scrim" onClick={onClose}>
      <aside
        className="hd-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hd-drawer-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="hd-drawer-head">
          <div>
            <p className="hd-kicker">Coverage review request</p>
            <h2 id="hd-drawer-title">{lead.name}</h2>
            <p className="hd-drawer-sub">
              Received{" "}
              {new Date(lead.created_at).toLocaleString([], {
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
          <button ref={closeRef} className="hd-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="hd-contact">
          {phoneHref && (
            <a className="hd-call" href={phoneHref}>
              Call {lead.phone}
            </a>
          )}
          {lead.email && <a href={`mailto:${lead.email}`}>{lead.email}</a>}
        </div>

        <dl className="hd-facts">
          <div>
            <dt>Business</dt>
            <dd>{d.businessType ?? "Not given"}</dd>
          </div>
          <div>
            <dt>People</dt>
            <dd>{d.employees ?? "Not given"}</dd>
          </div>
          <div>
            <dt>Has now</dt>
            <dd>
              {(d.currentCoverage ?? []).length ? (
                <ul className="hd-cov">
                  {d.currentCoverage!.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              ) : (
                "Not given"
              )}
            </dd>
          </div>
          <div>
            <dt>Renews</dt>
            <dd>
              {d.renewalMonth ?? "Not given"}
              {renewal && ` ${renewal.getFullYear()}`}
            </dd>
          </div>
          <div>
            <dt>Best time</dt>
            <dd>{d.bestTime ?? "Any"}</dd>
          </div>
        </dl>
        {d.worry && (
          <blockquote className="hd-worry">
            <span>Biggest worry, in their words</span>
            {d.worry}
          </blockquote>
        )}

        <form className="hd-edit" onSubmit={save}>
          <fieldset>
            <legend>Status</legend>
            <div className="hd-steps">
              {STATUSES.map((s) => (
                <label key={s.id} className="hd-step">
                  <input
                    type="radio"
                    name="status"
                    checked={status === s.id}
                    onChange={() => setStatus(s.id)}
                  />
                  <span>{s.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="hd-field">
            <label htmlFor="hd-follow">Next follow-up</label>
            <div className="hd-follow-row">
              <input
                id="hd-follow"
                type="datetime-local"
                value={follow}
                onChange={(e) => setFollow(e.target.value)}
              />
              {renewal && (
                <button type="button" className="hd-small-btn" onClick={onReminder}>
                  Schedule renewal reminder
                </button>
              )}
            </div>
          </div>
          <div className="hd-field">
            <label htmlFor="hd-notes">Notes</label>
            <textarea
              id="hd-notes"
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What was said, what to send, who to ask for…"
            />
          </div>
          <div className="hd-edit-actions">
            <button type="submit" className="hd-btn">
              Save changes
            </button>
            <span className="hd-saved" role="status">
              {saved ? "Saved" : ""}
            </span>
          </div>
        </form>
      </aside>
    </div>
  );
}

/* ---------- Passcode screen ---------- */
function LockScreen({ unlock }: { unlock: (code: string) => Promise<void> }) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [show, setShow] = useState(false);
  async function go(e: FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    await unlock(code.trim());
    setBusy(false);
    setTried(true);
  }
  return (
    <div className="dash-hp hd-lock">
      <form className="hd-lock-card" onSubmit={go}>
        <Barometer value={0.5} size={120} />
        <h1>{BRAND.shortName} callback forecast</h1>
        <p>Enter the staff passcode to see today's callbacks.</p>
        <label htmlFor="hd-pass">Staff passcode</label>
        <div className="hd-pass-wrap">
          <input
            id="hd-pass"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button
            type="button"
            className="hd-eye"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide passcode" : "Show passcode"}
            aria-pressed={show}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
              {show && (
                <path
                  d="M4 20 20 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
        {tried && !busy && (
          <p className="hd-lock-err" role="alert">
            That passcode didn't match. Try again.
          </p>
        )}
        <button className="hd-btn" type="submit" disabled={busy}>
          {busy ? "Checking…" : "Open the forecast"}
        </button>
      </form>
    </div>
  );
}
