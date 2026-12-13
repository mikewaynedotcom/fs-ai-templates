import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { BEST_TIME, PRACTICE_AREAS, ROMAN, URGENCY, areaByKey, labelOf } from "@/site/practice";
import { Monogram } from "@/site/Ornaments";
import { SAMPLE } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

// EDIT: the status ladder. Keys are stored in the database; labels can change.
const STATUSES = [
  { key: "new", label: "New inquiry" },
  { key: "called", label: "Called back" },
  { key: "booked", label: "Consultation booked" },
  { key: "retained", label: "Retained" },
  { key: "referred", label: "Referred out" },
  { key: "not_fit", label: "Not a fit" },
];
const CLOSED = ["retained", "referred", "not_fit"];

const TABS = [
  { key: "new", label: "Callbacks owed" },
  { key: "called", label: "Called back" },
  { key: "booked", label: "Consultation booked" },
  { key: "closed", label: "Closed" },
  { key: "all", label: "All" },
];

const AGING_LIMIT = 24; // hours before an unanswered inquiry is marked overdue

const statusLabel = (s: string) => STATUSES.find((x) => x.key === s)?.label ?? s;
const str = (v: unknown) => (typeof v === "string" ? v : "");

function hoursSince(iso: string, now: number) {
  return Math.max(0, (now - new Date(iso).getTime()) / 3600_000);
}
function waitLabel(h: number) {
  if (h < 1) return `${Math.max(1, Math.round(h * 60))} min`;
  if (h < 48) return `${Math.floor(h)} h`;
  return `${Math.floor(h / 24)} days`;
}
function dateLabel(iso: string) {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}
function daysUntil(iso: string, now: number) {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00`).getTime();
  if (Number.isNaN(d)) return null;
  return Math.round((d - now) / 86400_000);
}
function untilLabel(n: number | null) {
  if (n === null) return "";
  if (n < 0) return "passed";
  if (n === 0) return "today";
  if (n === 1) return "tomorrow";
  return `in ${n} days`;
}
function receivedLabel(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [tab, setTab] = useState("new");
  const [area, setArea] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  const owed = useMemo(() => leads.filter((l) => l.status === "new"), [leads]);
  const overdue = owed.filter((l) => hoursSince(l.created_at, now) > AGING_LIMIT).length;
  const oldest = owed.reduce((m, l) => Math.max(m, hoursSince(l.created_at, now)), 0);

  const inTab = useMemo(
    () =>
      leads.filter((l) =>
        tab === "all" ? true : tab === "closed" ? CLOSED.includes(l.status) : l.status === tab,
      ),
    [leads, tab],
  );
  const shown = useMemo(() => {
    const list = area === "all" ? inTab : inTab.filter((l) => l.details?.["practiceArea"] === area);
    return [...list].sort((a, b) =>
      tab === "new" || tab === "all"
        ? new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        : new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
  }, [inTab, area, tab]);

  const open = leads.find((l) => l.id === openId) ?? null;

  if (mode === "loading") {
    return (
      <div className="dash-ar">
        <p className="dk-loading">Loading the docket…</p>
      </div>
    );
  }
  if (locked) return <Passcode onUnlock={unlock} error={error} />;

  const tabTitle = tab === "new" ? "Callbacks owed" : TABS.find((t) => t.key === tab)?.label;
  const todayLong = new Date(now).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="dash-ar">
      <header className="dk-top">
        <div className="dk-wrap dk-top-in">
          <a href="/" className="dk-brand">
            <Monogram size={34} />
            <span className="dk-sc">{BRAND.name}</span>
          </a>
          <span className="dk-desk">Callback docket</span>
          <div className="dk-top-right">
            {mode === "demo" && (
              <>
                <span className="dk-sample">Sample data</span>
                <button type="button" className="dk-text-btn" onClick={resetDemo}>
                  Reset samples
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="dk-wrap">
        <section className="dk-hero" aria-label="Summary">
          <p className="dk-date dk-sc">{todayLong}</p>
          <div className="dk-hero-row">
            <div className="dk-big">
              <span className="dk-big-n">{owed.length}</span>
              <span className="dk-big-label">
                {owed.length === 1 ? "callback owed" : "callbacks owed"}
              </span>
            </div>
            <p className="dk-hero-line">
              {owed.length === 0 ? (
                "Everyone who wrote in has had a call back."
              ) : (
                <>
                  {overdue > 0 ? (
                    <>
                      <strong className="dk-over">{overdue}</strong>{" "}
                      {overdue === 1 ? "has" : "have"} waited more than a day.{" "}
                    </>
                  ) : (
                    "None has waited more than a day. "
                  )}
                  The longest wait is {waitLabel(oldest)}.
                </>
              )}
            </p>
          </div>
        </section>

        {error && (
          <p className="dk-error" role="alert">
            {error}
          </p>
        )}

        <div className="dk-filters">
          <nav className="dk-tabs" aria-label="Filter by status">
            {TABS.map((t) => {
              const n =
                t.key === "all"
                  ? leads.length
                  : t.key === "closed"
                    ? leads.filter((l) => CLOSED.includes(l.status)).length
                    : leads.filter((l) => l.status === t.key).length;
              return (
                <button
                  key={t.key}
                  type="button"
                  className={tab === t.key ? "is-on" : ""}
                  aria-pressed={tab === t.key}
                  onClick={() => setTab(t.key)}
                >
                  {t.label} <span className="dk-count">{n}</span>
                </button>
              );
            })}
          </nav>

          <div className="dk-area-filter">
            <label htmlFor="dk-area">Practice area</label>
            <select id="dk-area" value={area} onChange={(e) => setArea(e.target.value)}>
              <option value="all">Every area ({inTab.length})</option>
              {PRACTICE_AREAS.map((a) => {
                const n = inTab.filter((l) => l.details?.["practiceArea"] === a.key).length;
                return (
                  <option key={a.key} value={a.key}>
                    {a.label} ({n})
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <section aria-labelledby="dk-list-head">
          <div className="dk-list-head">
            <h1 id="dk-list-head">{tabTitle}</h1>
            <p>
              {tab === "new"
                ? "Longest wait first. A gold mark means more than a day without a call."
                : "Newest first."}
            </p>
          </div>

          {shown.length === 0 ? (
            <p className="dk-empty">Nothing on the docket here.</p>
          ) : (
            <>
              <div className="dk-cols" aria-hidden="true">
                <span>No.</span>
                <span>Received</span>
                <span>Matter</span>
                <span>Timing</span>
                <span>Waiting</span>
              </div>
              <ol className="dk-list">
                {shown.map((l, i) => (
                  <Row key={l.id} n={i + 1} lead={l} now={now} onOpen={() => setOpenId(l.id)} />
                ))}
              </ol>
            </>
          )}
        </section>
      </main>

      {open && (
        <Drawer
          key={open.id}
          lead={open}
          now={now}
          onClose={() => setOpenId(null)}
          onSave={(patch) => update(open.id, patch)}
        />
      )}
    </div>
  );
}

function Row({ n, lead, now, onOpen }: { n: number; lead: Lead; now: number; onOpen: () => void }) {
  const h = hoursSince(lead.created_at, now);
  const waiting = lead.status === "new";
  const late = waiting && h > AGING_LIMIT;
  const a = areaByKey(lead.details?.["practiceArea"]);
  const deadline = str(lead.details?.["deadline"]);
  const until = daysUntil(deadline, now);
  const urgent = lead.details?.["urgency"] === "this-week";
  return (
    <li className={`dk-row${late ? " is-late" : ""}`}>
      <button type="button" className="dk-row-btn" onClick={onOpen}>
        <span className="dk-no">{String(n).padStart(3, "0")}</span>
        <span className="dk-recv">{receivedLabel(lead.created_at)}</span>
        <span className="dk-matter">
          <span className="dk-row-name">{lead.name}</span>
          <span className="dk-row-area">
            {a ? (
              <>
                No. {ROMAN[a.num - 1]} · {a.label}
              </>
            ) : (
              "No area chosen"
            )}
            {!waiting && <span className="dk-status-tag">{statusLabel(lead.status)}</span>}
          </span>
          {lead.message && <span className="dk-row-msg">{lead.message}</span>}
        </span>
        <span className="dk-timing">
          <span className={urgent ? "dk-urgent" : ""}>
            {labelOf(URGENCY, lead.details?.["urgency"])}
          </span>
          {deadline && (
            <span>
              Date {dateLabel(deadline)} <em>({untilLabel(until)})</em>
            </span>
          )}
          <span>Call {labelOf(BEST_TIME, lead.details?.["bestTime"]).toLowerCase()}</span>
          {lead.follow_up_at && <span>Follow up {dateLabel(lead.follow_up_at.slice(0, 10))}</span>}
        </span>
        <span
          className="dk-wait"
          aria-label={
            waiting
              ? `Waiting ${waitLabel(h)}${late ? ", overdue" : ""}`
              : `Received ${waitLabel(h)} ago`
          }
        >
          {late && <span className="dk-late-mark" aria-hidden="true" />}
          <span className="dk-wait-n">{waitLabel(h)}</span>
          <span className="dk-wait-sub">{waiting ? (late ? "overdue" : "waiting") : "ago"}</span>
        </span>
      </button>
    </li>
  );
}

function Drawer({
  lead,
  now,
  onClose,
  onSave,
}: {
  lead: Lead;
  now: number;
  onClose: () => void;
  onSave: (patch: {
    status: string;
    follow_up_at: string | null;
    notes: string | null;
  }) => void | Promise<void>;
}) {
  const [status, setStatus] = useState(lead.status);
  const [follow, setFollow] = useState(lead.follow_up_at ? lead.follow_up_at.slice(0, 10) : "");
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saved, setSaved] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const a = areaByKey(lead.details?.["practiceArea"]);
  const deadline = str(lead.details?.["deadline"]);
  const h = hoursSince(lead.created_at, now);

  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Runs once per open drawer: focus the panel, close on Escape, stop the page behind from scrolling.
  useEffect(() => {
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, []);

  async function save(e: FormEvent) {
    e.preventDefault();
    await onSave({ status, follow_up_at: follow || null, notes: notes.trim() || null });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  return (
    <div className="dk-scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="dk-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dk-drawer-name"
        tabIndex={-1}
        ref={panel}
      >
        <div className="dk-drawer-head">
          <p className="dk-drawer-area dk-sc">
            {a ? `No. ${ROMAN[a.num - 1]} · ${a.label}` : "No area chosen"}
          </p>
          <button type="button" className="dk-close" onClick={onClose} aria-label="Close">
            <svg
              viewBox="0 0 14 14"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        </div>
        <h2 id="dk-drawer-name" className="dk-drawer-name">
          {lead.name}
        </h2>
        <p className="dk-drawer-when">
          Wrote in{" "}
          {new Date(lead.created_at).toLocaleString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          })}
          {" · "}
          <span className={lead.status === "new" && h > AGING_LIMIT ? "dk-over" : ""}>
            {waitLabel(h)} ago
          </span>
        </p>

        <div className="dk-contact">
          {lead.phone && (
            <a className="dk-call" href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <path d="M3 1.5h3l1.2 3.4-1.8 1.2a8.5 8.5 0 0 0 4.5 4.5l1.2-1.8 3.4 1.2v3c0 .6-.5 1-1 1A12.5 12.5 0 0 1 2 2.5c0-.5.4-1 1-1z" />
              </svg>
              Call {lead.phone}
            </a>
          )}
          {lead.email && (
            <a className="dk-mail" href={`mailto:${lead.email}`}>
              {lead.email}
            </a>
          )}
        </div>

        {lead.message && <blockquote className="dk-msg">{lead.message}</blockquote>}

        <dl className="dk-details">
          <div>
            <dt>Court or closing date</dt>
            <dd>
              {deadline
                ? `${dateLabel(deadline)} (${untilLabel(daysUntil(deadline, now))})`
                : "None given"}
            </dd>
          </div>
          <div>
            <dt>Urgency</dt>
            <dd>{labelOf(URGENCY, lead.details?.["urgency"])}</dd>
          </div>
          <div>
            <dt>Best time to call</dt>
            <dd>{labelOf(BEST_TIME, lead.details?.["bestTime"])}</dd>
          </div>
          <div>
            <dt>Came from</dt>
            <dd>{lead.source === "website" ? "Website form" : (lead.source ?? "Not recorded")}</dd>
          </div>
        </dl>

        <form className="dk-edit" onSubmit={save}>
          <fieldset>
            <legend>Status</legend>
            <div className="dk-status-list">
              {STATUSES.map((s, i) => (
                <label key={s.key} className={status === s.key ? "is-on" : ""}>
                  <input
                    type="radio"
                    name="status"
                    value={s.key}
                    checked={status === s.key}
                    onChange={() => setStatus(s.key)}
                  />
                  <span className="dk-step-n">{i < 3 ? ROMAN[i] : "·"}</span>
                  {s.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="dk-field">
            <label htmlFor="dk-follow">Follow up on</label>
            <input
              id="dk-follow"
              type="date"
              value={follow}
              onChange={(e) => setFollow(e.target.value)}
            />
          </div>
          <div className="dk-field">
            <label htmlFor="dk-notes">Notes</label>
            <textarea
              id="dk-notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What was said on the call and what happens next."
            />
          </div>
          <div className="dk-edit-foot">
            <span className="dk-saved" role="status">
              {saved ? "Saved." : ""}
            </span>
            <button type="submit" className="dk-btn">
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Passcode({
  onUnlock,
  error,
}: {
  onUnlock: (code: string) => Promise<void>;
  error: string | null;
}) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [show, setShow] = useState(false);
  async function go(e: FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    await onUnlock(code.trim());
    setBusy(false);
    setTried(true);
  }
  return (
    <div className="dash-ar dk-lock">
      <form className="dk-lock-box" onSubmit={go}>
        <Monogram size={72} />
        <p className="dk-sc dk-lock-name">{BRAND.name}</p>
        <h1>Callback docket</h1>
        <p className="dk-lock-text">
          This page is for office staff. Enter the passcode to see who is waiting on a call.
        </p>
        <label htmlFor="dk-pass">Passcode</label>
        <div className="dk-pass-wrap">
          <input
            id="dk-pass"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button
            type="button"
            className="dk-eye"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide passcode" : "Show passcode"}
            aria-pressed={show}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 22 14"
              width="20"
              height="13"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M1 7s3.6-6 10-6 10 6 10 6-3.6 6-10 6S1 7 1 7z" />
              <circle cx="11" cy="7" r="2.6" />
              {show && <path d="M3 13L19 1" />}
            </svg>
          </button>
        </div>
        {(tried || error) && (
          <p className="dk-error" role="alert">
            {error ?? "That passcode did not work. Try again."}
          </p>
        )}
        <button type="submit" className="dk-btn" disabled={busy}>
          {busy ? "Checking…" : "Open the docket"}
        </button>
        <a href="/" className="dk-text-btn dk-lock-back">
          Back to the website
        </a>
      </form>
    </div>
  );
}
