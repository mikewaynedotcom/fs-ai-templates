import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { serviceByLabel } from "@/site/services";
import { SAMPLE } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

// EDIT: status names. The ids are saved in the database; the labels are what staff see.
const STATUSES = [
  { id: "new", label: "New" },
  { id: "called", label: "Called" },
  { id: "voicemail", label: "Left voicemail" },
  { id: "booked", label: "Booked in our scheduler" },
  { id: "not_booked", label: "Not booked" },
] as const;
const OPEN = new Set(["new", "called", "voicemail"]);
const label = (s: string) => STATUSES.find((x) => x.id === s)?.label ?? s;

const d = (l: Lead, k: string) =>
  typeof l.details?.[k] === "string" ? (l.details[k] as string) : "";
const isEmergency = (l: Lead) =>
  l.pipeline === "emergency" || d(l, "service") === "Emergency visits";
const isNewPatient = (l: Lead) => d(l, "patientType") === "New patient";

function todayKey() {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}
function dueToday(l: Lead, today: string) {
  if (!OPEN.has(l.status)) return false;
  if (l.status === "new" || !l.follow_up_at) return true;
  return l.follow_up_at.slice(0, 10) <= today;
}
function waited(iso: string) {
  const h = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 3600_000));
  if (h < 1) return "just now";
  if (h < 24) return `${h} h`;
  const days = Math.floor(h / 24);
  return `${days} d ${h % 24} h`;
}
function fmtDate(iso?: string | null) {
  if (!iso) return "";
  const [y = 1970, m = 1, day = 1] = iso.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
const byOldest = (a: Lead, b: Lead) => a.created_at.localeCompare(b.created_at);

type Tab = "today" | "all" | (typeof STATUSES)[number]["id"];

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [tab, setTab] = useState<Tab>("today");
  const [openId, setOpenId] = useState<string | null>(null);
  const today = todayKey();

  const waiting = leads.filter(
    (l) => isNewPatient(l) && (l.status === "new" || l.status === "voicemail"),
  ).length;
  const todayList = useMemo(() => {
    const due = leads.filter((l) => dueToday(l, today));
    // Emergencies first, then everyone else oldest first.
    return [
      ...due.filter(isEmergency).sort(byOldest),
      ...due.filter((l) => !isEmergency(l)).sort(byOldest),
    ];
  }, [leads, today]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { today: todayList.length, all: leads.length };
    for (const s of STATUSES) c[s.id] = leads.filter((l) => l.status === s.id).length;
    return c;
  }, [leads, todayList]);
  const list =
    tab === "today"
      ? todayList
      : tab === "all"
        ? [...leads].sort(byOldest)
        : leads.filter((l) => l.status === tab).sort(byOldest);
  const emergencies = leads.filter((l) => isEmergency(l) && OPEN.has(l.status)).length;
  const later = leads.filter((l) => OPEN.has(l.status) && !dueToday(l, today)).length;
  const current = leads.find((l) => l.id === openId) ?? null;

  if (locked) return <Locked onUnlock={unlock} />;

  const TABS: { id: Tab; label: string }[] = [
    { id: "today", label: "Call back today" },
    ...STATUSES.map((s) => ({ id: s.id as Tab, label: s.label })),
    { id: "all", label: "All" },
  ];

  const STATUS_HINT: Record<string, string> = {
    today: "Due a call now",
    new: "Not called yet",
    called: "Spoke with them",
    voicemail: "Waiting to hear back",
    booked: "On the schedule",
    not_booked: "Closed for now",
    all: "Every request",
  };

  return (
    <div className="dash-hollis">
      <header className="dh">
        <div className="dh-in">
          <a href="/" className="dh-mark">
            <span className="dh-name">{BRAND.shortName}</span>
            <span className="dh-sub">Front desk</span>
          </a>
          <p className="dh-date">
            {new Date().toLocaleDateString(undefined, {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
          {mode === "demo" && (
            <div className="dh-demo">
              <span className="demo-tag">Sample data</span>
              <button type="button" className="link-btn" onClick={resetDemo}>
                Reset samples
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="dm">
        {error && (
          <p className="dm-error" role="alert">
            {error}
          </p>
        )}

        <section className="big" aria-label="Summary">
          <div className="big-main">
            <span className="big-n">{mode === "loading" ? "–" : waiting}</span>
            <div className="big-copy">
              <h1>New-patient callbacks waiting</h1>
              <p>
                People who have never been here, asked us to call, and haven't reached a person yet.
                Call these first when the phones are quiet.
              </p>
            </div>
          </div>
          <dl className="quiet-row">
            <div className={emergencies ? "is-hot" : ""}>
              <dt>Emergency requests open</dt>
              <dd>{emergencies}</dd>
            </div>
            <div>
              <dt>On today's list</dt>
              <dd>{todayList.length}</dd>
            </div>
            <div>
              <dt>Follow-ups set for later</dt>
              <dd>{later}</dd>
            </div>
          </dl>
        </section>

        <section className="board" aria-labelledby="board-h">
          <h2 id="board-h" className="sec-h">
            Callback requests by status
          </h2>
          <div className="tiles" role="tablist" aria-label="Filter requests by status">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                aria-controls="req-list"
                className={`tile tile-${t.id}`}
                onClick={() => setTab(t.id)}
              >
                <span className="tile-n">{counts[t.id] ?? 0}</span>
                <span className="tile-label">{t.label}</span>
                <span className="tile-hint">{STATUS_HINT[t.id]}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="lst" id="req-list" role="tabpanel" aria-labelledby="list-h">
          <div className="lst-head">
            <h2 id="list-h" className="sec-h">
              {TABS.find((t) => t.id === tab)?.label}
            </h2>
            <p>
              {tab === "today"
                ? "Emergencies on top, then the longest wait first."
                : "Oldest request first."}
            </p>
          </div>

          {list.length === 0 ? (
            <p className="empty">
              {tab === "today"
                ? "Nobody is waiting on a call right now. Nice work."
                : "Nothing here yet."}
            </p>
          ) : (
            <ul className="rows">
              {list.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    className={`row ${isEmergency(l) ? "is-emergency" : ""}`}
                    onClick={() => setOpenId(l.id)}
                  >
                    <span className="row-wait">
                      <small>Waiting</small>
                      <strong>{waited(l.created_at)}</strong>
                    </span>
                    <span className="row-who">
                      <span className="row-name">
                        {l.name}
                        {isEmergency(l) && <span className="flag">Emergency</span>}
                      </span>
                      <span className="row-what">
                        {d(l, "service") || "Callback"} ·{" "}
                        {d(l, "patientType") || "Patient type not given"}
                      </span>
                    </span>
                    <span className="row-when">
                      <small>Best time</small>
                      {d(l, "bestTime") || "Any time"}
                    </span>
                    <span className="row-status">
                      <span className={`pill st-${l.status}`}>{label(l.status)}</span>
                      {l.follow_up_at && OPEN.has(l.status) && (
                        <small>Follow up {fmtDate(l.follow_up_at)}</small>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {current && <Drawer lead={current} onClose={() => setOpenId(null)} update={update} />}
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
  update: ReturnType<typeof useLeads>["update"];
}) {
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [follow, setFollow] = useState(lead.follow_up_at?.slice(0, 10) ?? "");
  const [apptDate, setApptDate] = useState("");
  const [apptTime, setApptTime] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const svc = serviceByLabel(lead.details?.["service"]);

  useEffect(() => {
    setNotes(lead.notes ?? "");
    setFollow(lead.follow_up_at?.slice(0, 10) ?? "");
    // only when a different request opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lead.id]);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [onClose]);

  const flash = (msg: string) => {
    setSaved(msg);
    window.setTimeout(() => setSaved(null), 2200);
  };
  const setStatus = (status: string) => {
    void update(lead.id, { status });
    flash(`Marked as ${label(status).toLowerCase()}`);
  };
  const saveNotes = (e: FormEvent) => {
    e.preventDefault();
    void update(lead.id, { notes: notes.trim() || null, follow_up_at: follow || null });
    flash("Notes and follow-up saved");
  };
  const booked = (e: FormEvent) => {
    e.preventDefault();
    if (!apptDate) return;
    const when = `${fmtDate(apptDate)}${apptTime ? ` at ${apptTime}` : ""}`;
    const line = `Booked in our scheduler for ${when} (entered ${fmtDate(todayKey())}).`;
    const next = notes.trim() ? `${notes.trim()}\n${line}` : line;
    setNotes(next);
    setFollow("");
    void update(lead.id, { status: "booked", notes: next, follow_up_at: null });
    setApptDate("");
    setApptTime("");
    flash("Booked. Appointment noted.");
  };

  const facts: [string, string][] = [
    ["Service", d(lead, "service") || "Not given"],
    ["Patient", d(lead, "patientType") || "Not given"],
    ["Insurance", d(lead, "insurance") || "Not given"],
    ["Best time", d(lead, "bestTime") || "Any time"],
    [
      "Asked",
      `${new Date(lead.created_at).toLocaleString(undefined, { weekday: "short", hour: "numeric", minute: "2-digit" })}, ${waited(lead.created_at)} ago`,
    ],
  ];

  return (
    <div className="dw-wrap">
      <button
        type="button"
        className="dw-scrim"
        aria-label="Close"
        onClick={onClose}
        tabIndex={-1}
      />
      <div
        className="dw"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dw-h"
        ref={panel}
        tabIndex={-1}
      >
        <div className="dw-top">
          <div>
            {isEmergency(lead) && <span className="flag">Emergency</span>}
            <h2 id="dw-h">{lead.name}</h2>
            <p className="dw-contact">
              {lead.phone && <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>{lead.phone}</a>}
              {lead.email && <a href={`mailto:${lead.email}`}>{lead.email}</a>}
            </p>
          </div>
          <button type="button" className="dw-close" onClick={onClose}>
            Close
          </button>
        </div>

        <dl className="dw-facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        {lead.message && (
          <blockquote className="dw-msg">
            <span>They wrote</span>
            {lead.message}
          </blockquote>
        )}

        {svc && (
          <div className="dw-script">
            <span className="dw-label">Call script hint</span>
            <p>{svc.script}</p>
          </div>
        )}

        <fieldset className="dw-status">
          <legend className="dw-label">Status</legend>
          <div className="seg">
            {STATUSES.filter((s) => s.id !== "booked").map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={lead.status === s.id}
                className={`seg-btn st-${s.id}`}
                onClick={() => setStatus(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>

        <form className="dw-book" onSubmit={booked}>
          <span className="dw-label">Booked it in the scheduler?</span>
          <p className="dw-help">
            Enter the appointment you made there. We save it to the notes and mark this request
            booked.
          </p>
          <div className="dw-book-row">
            <label>
              <span>Date</span>
              <input
                type="date"
                value={apptDate}
                onChange={(e) => setApptDate(e.target.value)}
                required
              />
            </label>
            <label>
              <span>Time</span>
              <input type="time" value={apptTime} onChange={(e) => setApptTime(e.target.value)} />
            </label>
          </div>
          <button type="submit" className="btn-dark" disabled={!apptDate}>
            Booked in our scheduler
          </button>
          {lead.status === "booked" && <p className="dw-done">This request is marked booked.</p>}
        </form>

        <form className="dw-notes" onSubmit={saveNotes}>
          <label className="dw-field">
            <span className="dw-label">Follow up on</span>
            <input type="date" value={follow} onChange={(e) => setFollow(e.target.value)} />
          </label>
          <label className="dw-field">
            <span className="dw-label">Notes</span>
            <textarea
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What happened on the call"
            />
          </label>
          <button type="submit" className="btn-line">
            Save notes and follow-up
          </button>
        </form>

        <p className="dw-saved" role="status" aria-live="polite">
          {saved}
        </p>
      </div>
    </div>
  );
}

function Locked({ onUnlock }: { onUnlock: (code: string) => Promise<void> }) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [show, setShow] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    await onUnlock(code.trim());
    setBusy(false);
    setTried(true);
  };
  return (
    <div className="dash-hollis lock">
      <form className="lock-card" onSubmit={submit}>
        <div className="lock-stub">
          <p className="dh-mark">
            <span className="dh-name">{BRAND.shortName}</span>
            <span className="dh-sub">Front desk</span>
          </p>
        </div>
        <div className="lock-tear" aria-hidden="true" />
        <div className="lock-body">
          <label htmlFor="pc">Staff passcode</label>
          <div className="pw">
            <input
              id="pc"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button
              type="button"
              className="pw-eye"
              aria-label={show ? "Hide passcode" : "Show passcode"}
              aria-pressed={show}
              onClick={() => setShow((v) => !v)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
                {show && <path d="M4 20 20 4" />}
              </svg>
            </button>
          </div>
          {tried && <p className="lock-err">That passcode didn't work. Try again.</p>}
          <button type="submit" className="btn-dark" disabled={busy}>
            {busy ? "Checking" : "Open the front desk"}
          </button>
        </div>
      </form>
    </div>
  );
}
