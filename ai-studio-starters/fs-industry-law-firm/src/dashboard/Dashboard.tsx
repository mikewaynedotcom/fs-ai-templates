import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { BEST_TIME, PRACTICE_AREAS, URGENCY, areaByKey, labelOf } from "@/site/practice";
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
  { key: "new", label: "Waiting on a callback" },
  { key: "called", label: "Called back" },
  { key: "booked", label: "Consultation booked" },
  { key: "closed", label: "Closed" },
  { key: "all", label: "All" },
];

const AGING_LIMIT = 24; // hours before an unanswered inquiry turns vermilion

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
      <div className="dash-cb">
        <p className="dc-loading">Loading the callback list…</p>
      </div>
    );
  }
  if (locked) return <Passcode onUnlock={unlock} error={error} />;

  const tabTitle = tab === "new" ? "Inquiries waiting on a callback" : TABS.find((t) => t.key === tab)?.label;

  return (
    <div className="dash-cb">
      <header className="dc-top">
        <div className="dc-wrap dc-top-in">
          <a href="/" className="dc-name">
            {BRAND.shortName}
          </a>
          <span className="dc-desk">Callback desk</span>
          <div className="dc-top-right">
            {mode === "demo" && (
              <>
                <span className="dc-sample">Sample data</span>
                <button type="button" className="dc-text-btn" onClick={resetDemo}>
                  Reset samples
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="dc-wrap">
        <section className="dc-hero" aria-label="Summary">
          <div className="dc-big">
            <span className="dc-big-n">{owed.length}</span>
            <span className="dc-big-label">{owed.length === 1 ? "callback owed" : "callbacks owed"}</span>
          </div>
          <p className="dc-hero-line">
            {owed.length === 0 ? (
              "Everyone who wrote in has had a call back. Nice work."
            ) : (
              <>
                {overdue > 0 ? (
                  <>
                    <strong className="dc-red">{overdue}</strong> {overdue === 1 ? "has" : "have"} waited more than a day.{" "}
                  </>
                ) : (
                  "None has waited more than a day. "
                )}
                The longest wait is {waitLabel(oldest)}.
              </>
            )}
          </p>
        </section>

        {error && (
          <p className="dc-error" role="alert">
            {error}
          </p>
        )}

        <nav className="dc-tabs" aria-label="Filter by status">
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
                {t.label} <span className="dc-count">{n}</span>
              </button>
            );
          })}
        </nav>

        <div className="dc-areas" role="group" aria-label="Filter by practice area">
          <button type="button" className={area === "all" ? "is-on" : ""} aria-pressed={area === "all"} onClick={() => setArea("all")}>
            Every area
          </button>
          {PRACTICE_AREAS.map((a) => {
            const n = inTab.filter((l) => l.details?.["practiceArea"] === a.key).length;
            return (
              <button
                key={a.key}
                type="button"
                className={area === a.key ? "is-on" : ""}
                aria-pressed={area === a.key}
                onClick={() => setArea(a.key)}
                disabled={n === 0 && area !== a.key}
              >
                <span className="dc-sect">§ {a.num}</span> {a.label} <span className="dc-count">{n}</span>
              </button>
            );
          })}
        </div>

        <section aria-labelledby="dc-list-head">
          <div className="dc-list-head">
            <h1 id="dc-list-head">{tabTitle}</h1>
            <p>{tab === "new" ? "Longest wait first. Over 24 hours is marked in red." : "Newest first."}</p>
          </div>

          {shown.length === 0 ? (
            <p className="dc-empty">Nothing here right now.</p>
          ) : (
            <ul className="dc-list">
              {shown.map((l) => (
                <Row key={l.id} lead={l} now={now} onOpen={() => setOpenId(l.id)} />
              ))}
            </ul>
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

function Row({ lead, now, onOpen }: { lead: Lead; now: number; onOpen: () => void }) {
  const h = hoursSince(lead.created_at, now);
  const waiting = lead.status === "new";
  const late = waiting && h > AGING_LIMIT;
  const a = areaByKey(lead.details?.["practiceArea"]);
  const deadline = str(lead.details?.["deadline"]);
  const until = daysUntil(deadline, now);
  const urgent = lead.details?.["urgency"] === "this-week";
  return (
    <li className={`dc-row${late ? " is-late" : ""}`}>
      <button type="button" className="dc-row-btn" onClick={onOpen}>
        <span className="dc-age" aria-label={waiting ? `Waiting ${waitLabel(h)}` : `Received ${waitLabel(h)} ago`}>
          <span className="dc-age-n">{waitLabel(h)}</span>
          <span className="dc-age-bar" aria-hidden="true">
            <span style={{ width: `${Math.min(100, (h / 48) * 100)}%` }} />
          </span>
          <span className="dc-age-sub">{waiting ? "waiting" : "ago"}</span>
        </span>
        <span className="dc-row-main">
          <span className="dc-row-name">{lead.name}</span>
          <span className="dc-row-area">
            {a ? (
              <>
                <span className="dc-sect">§ {a.num}</span> {a.label}
              </>
            ) : (
              "No area chosen"
            )}
            {!waiting && <span className="dc-status-tag">{statusLabel(lead.status)}</span>}
          </span>
          {lead.message && <span className="dc-row-msg">{lead.message}</span>}
        </span>
        <span className="dc-row-meta">
          <span className={urgent ? "dc-urgent" : ""}>{labelOf(URGENCY, lead.details?.["urgency"])}</span>
          {deadline && (
            <span>
              Date: {dateLabel(deadline)} <em>({untilLabel(until)})</em>
            </span>
          )}
          <span>Call: {labelOf(BEST_TIME, lead.details?.["bestTime"]).toLowerCase()}</span>
          {lead.follow_up_at && <span>Follow up {dateLabel(lead.follow_up_at.slice(0, 10))}</span>}
        </span>
        <span className="dc-chev" aria-hidden="true">
          <svg viewBox="0 0 8 14" width="8" height="14" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M1 1l6 6-6 6" />
          </svg>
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
  onSave: (patch: { status: string; follow_up_at: string | null; notes: string | null }) => void | Promise<void>;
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
    <div className="dc-scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dc-drawer" role="dialog" aria-modal="true" aria-labelledby="dc-drawer-name" tabIndex={-1} ref={panel}>
        <div className="dc-drawer-head">
          <p className="dc-drawer-area">
            {a ? (
              <>
                <span className="dc-sect">§ {a.num}</span> {a.label}
              </>
            ) : (
              "No area chosen"
            )}
          </p>
          <button type="button" className="dc-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        </div>
        <h2 id="dc-drawer-name" className="dc-drawer-name">
          {lead.name}
        </h2>
        <p className="dc-drawer-when">
          Wrote in {new Date(lead.created_at).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
          {" · "}
          <span className={lead.status === "new" && h > AGING_LIMIT ? "dc-red" : ""}>{waitLabel(h)} ago</span>
        </p>

        <div className="dc-contact">
          {lead.phone && (
            <a className="dc-call" href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>
              <svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M3 1.5h3l1.2 3.4-1.8 1.2a8.5 8.5 0 0 0 4.5 4.5l1.2-1.8 3.4 1.2v3c0 .6-.5 1-1 1A12.5 12.5 0 0 1 2 2.5c0-.5.4-1 1-1z" />
              </svg>
              {lead.phone}
            </a>
          )}
          {lead.email && (
            <a className="dc-mail" href={`mailto:${lead.email}`}>
              {lead.email}
            </a>
          )}
        </div>

        {lead.message && <blockquote className="dc-msg">{lead.message}</blockquote>}

        <dl className="dc-details">
          <div>
            <dt>Court or closing date</dt>
            <dd>{deadline ? `${dateLabel(deadline)} (${untilLabel(daysUntil(deadline, now))})` : "None given"}</dd>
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
            <dd>{lead.source === "website" ? "Website form" : lead.source ?? "Not recorded"}</dd>
          </div>
        </dl>

        <form className="dc-edit" onSubmit={save}>
          <fieldset>
            <legend>Status</legend>
            <div className="dc-status-list">
              {STATUSES.map((s, i) => (
                <label key={s.key} className={status === s.key ? "is-on" : ""}>
                  <input type="radio" name="status" value={s.key} checked={status === s.key} onChange={() => setStatus(s.key)} />
                  <span className="dc-step-n">{i < 3 ? i + 1 : "·"}</span>
                  {s.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="dc-field">
            <label htmlFor="dc-follow">Follow up on</label>
            <input id="dc-follow" type="date" value={follow} onChange={(e) => setFollow(e.target.value)} />
          </div>
          <div className="dc-field">
            <label htmlFor="dc-notes">Notes</label>
            <textarea
              id="dc-notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What was said on the call and what happens next."
            />
          </div>
          <div className="dc-edit-foot">
            <span className="dc-saved" role="status">
              {saved ? "Saved." : ""}
            </span>
            <button type="submit" className="dc-btn">
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Passcode({ onUnlock, error }: { onUnlock: (code: string) => Promise<void>; error: string | null }) {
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
    <div className="dash-cb dc-lock">
      <form className="dc-lock-box" onSubmit={go}>
        <p className="dc-name">{BRAND.shortName}</p>
        <div className="dc-lock-rule" aria-hidden="true" />
        <h1>Callback desk</h1>
        <p className="dc-lock-text">This page is for office staff. Enter the passcode to see today’s inquiries.</p>
        <label htmlFor="dc-pass">Passcode</label>
        <div className="dc-pass-wrap">
          <input
            id="dc-pass"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button type="button" className="dc-eye" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide passcode" : "Show passcode"} aria-pressed={show}>
            <svg aria-hidden="true" viewBox="0 0 22 14" width="20" height="13" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M1 7s3.6-6 10-6 10 6 10 6-3.6 6-10 6S1 7 1 7z" />
              <circle cx="11" cy="7" r="2.6" />
              {show && <path d="M3 13L19 1" />}
            </svg>
          </button>
        </div>
        {(tried || error) && (
          <p className="dc-error" role="alert">
            {error ?? "That passcode did not work. Try again."}
          </p>
        )}
        <button type="submit" className="dc-btn" disabled={busy}>
          {busy ? "Checking…" : "Open the desk"}
        </button>
        <a href="/" className="dc-text-btn dc-lock-back">
          Back to the website
        </a>
      </form>
    </div>
  );
}
