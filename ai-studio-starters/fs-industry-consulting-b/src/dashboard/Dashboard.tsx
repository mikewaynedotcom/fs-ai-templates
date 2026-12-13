import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { FieldMap } from "@/site/FieldMap";
import { Contours } from "@/site/contours";
import {
  QUADRANTS,
  SERVICES,
  formatDay,
  isoDay,
  parseDay,
  weakestTopic,
  type Answer,
  type QuadrantKey,
  type Scores,
  type ServiceName,
} from "@/site/assessment";
import { SAMPLE } from "./sample";
import { draftEmail } from "./drafts";
import "@/site/theme.css";
import "./dashboard.css";

// EDIT: status names. Keys are stored in the database; labels are what staff see.
export const STATUSES = [
  { key: "assessment", label: "Assessment done" },
  { key: "booked", label: "Call booked" },
  { key: "held", label: "Call held" },
  { key: "proposal", label: "Proposal sent" },
  { key: "client", label: "Client" },
  { key: "notnow", label: "Not now" },
] as const;
const OPEN = new Set(["new", "assessment", "booked", "held", "proposal"]);
const statusLabel = (s: string) => STATUSES.find((x) => x.key === s)?.label ?? "Assessment done";

type Info = {
  business: string | null;
  quadrant: QuadrantKey | null;
  service: ServiceName | "Not yet scored";
  scores: Scores | null;
  answers: Answer[];
  callDay: string | null;
  callWindow: string | null;
};

function info(l: Lead): Info {
  const d = l.details as Record<string, unknown>;
  const q = (d["quadrant"] as QuadrantKey) ?? null;
  return {
    business: (d["business"] as string) || null,
    quadrant: q && QUADRANTS[q] ? q : null,
    service:
      (d["recommendedService"] as ServiceName) ||
      (q && QUADRANTS[q] ? QUADRANTS[q].service : "Not yet scored"),
    scores: (d["scores"] as Scores) ?? null,
    answers: Array.isArray(d["answers"]) ? (d["answers"] as Answer[]) : [],
    callDay: (d["callDay"] as string) || null,
    callWindow: (d["callWindow"] as string) || null,
  };
}

function weekBounds(now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dow = (start.getDay() + 6) % 7; // Monday = 0
  start.setDate(start.getDate() - dow);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return { start, end };
}

function dueState(iso?: string | null): "overdue" | "today" | "later" | null {
  if (!iso) return null;
  const d = new Date(iso);
  const today = isoDay(new Date());
  const day = isoDay(d);
  if (day < today) return "overdue";
  if (day === today) return "today";
  return "later";
}

function relDue(iso?: string | null) {
  const s = dueState(iso);
  if (!s || !iso) return "No date set";
  if (s === "overdue")
    return `Overdue · ${new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;
  if (s === "today") return "Due today";
  return `Due ${new Date(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}`;
}

const TABS = [{ key: "open", label: "To follow up" }, ...STATUSES, { key: "all", label: "All" }];

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [tab, setTab] = useState<string>("open");
  const [openId, setOpenId] = useState<string | null>(null);

  const { start, end } = useMemo(() => weekBounds(), []);
  const callsThisWeek = useMemo(
    () =>
      leads.filter((l) => {
        const i = info(l);
        if (!i.callDay || l.status === "notnow") return false;
        const d = parseDay(i.callDay);
        return d >= start && d < end;
      }).length,
    [leads, start, end],
  );
  const newThisWeek = leads.filter(
    (l) => Date.now() - new Date(l.created_at).getTime() < 7 * 864e5,
  ).length;
  const dueNow = leads.filter(
    (l) => OPEN.has(l.status) && ["overdue", "today"].includes(dueState(l.follow_up_at) ?? ""),
  ).length;
  const proposals = leads.filter((l) => l.status === "proposal").length;

  const visible = useMemo(() => {
    const list = leads.filter((l) =>
      tab === "all"
        ? true
        : tab === "open"
          ? OPEN.has(l.status)
          : (l.status === "new" ? "assessment" : l.status) === tab,
    );
    return list.sort((a, b) => {
      const fa = a.follow_up_at ? new Date(a.follow_up_at).getTime() : Infinity;
      const fb = b.follow_up_at ? new Date(b.follow_up_at).getTime() : Infinity;
      if (fa !== fb) return fa - fb;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [leads, tab]);

  const groups = useMemo(() => {
    const names: string[] = [...SERVICES.map((s) => s.name), "Not yet scored"];
    return names
      .map((name) => ({ name, rows: visible.filter((l) => info(l).service === name) }))
      .filter((g) => g.rows.length);
  }, [visible]);

  const current = leads.find((l) => l.id === openId) ?? null;

  if (locked) return <Locked onUnlock={unlock} error={error} />;

  return (
    <div className="mf-dash">
      <header className="dx-top">
        <p className="dx-mark">
          <span className="dx-mark-a">Meridian</span>{" "}
          <span className="dx-mark-b">Field Studio · Staff log</span>
        </p>
        <div className="dx-top-r">
          {mode === "demo" && (
            <>
              <span className="dx-sample">Sample data</span>
              <button type="button" className="dx-textbtn" onClick={resetDemo}>
                Reset samples
              </button>
            </>
          )}
          <a className="dx-textbtn" href="/">
            View site
          </a>
        </div>
      </header>

      <section className="dx-hero" aria-label="This week">
        <Contours seed={31} cx={86} cy={30} count={12} />
        <div className="dx-hero-in">
          <div className="dx-big">
            <span className="dx-big-n">{mode === "loading" ? "–" : callsThisWeek}</span>
            <span className="dx-big-l">
              discovery {callsThisWeek === 1 ? "call" : "calls"} booked this week
            </span>
          </div>
          <dl className="dx-readings">
            <div>
              <dt>New assessments, last 7 days</dt>
              <dd>{newThisWeek}</dd>
            </div>
            <div className={dueNow ? "is-due" : ""}>
              <dt>Follow-ups due today or overdue</dt>
              <dd>{dueNow}</dd>
            </div>
            <div>
              <dt>Proposals waiting on a reply</dt>
              <dd>{proposals}</dd>
            </div>
          </dl>
        </div>
      </section>

      <main className="dx-main">
        {error && (
          <p className="dx-error" role="alert">
            {error}
          </p>
        )}

        <div className="dx-list-head">
          <h1 className="dx-h1">Calls and follow-ups, by the service they asked about</h1>
          <div className="dx-tabs" role="tablist" aria-label="Filter by status">
            {TABS.map((t) => (
              <button
                key={t.key}
                role="tab"
                type="button"
                aria-selected={tab === t.key}
                className={`dx-tab ${tab === t.key ? "is-on" : ""}`}
                onClick={() => setTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {mode !== "loading" && groups.length === 0 && (
          <p className="dx-empty">
            Nothing here. New assessments appear as soon as someone finishes the six cards.
          </p>
        )}

        <div className="dx-board">
          {groups.map((g, gi) => (
            <section key={g.name} className="dx-group" aria-label={g.name}>
              <h2 className="dx-group-h">
                <span className="dx-group-no">Service {String(gi + 1).padStart(2, "0")}</span>
                <span className="dx-group-name">{g.name}</span>
                <span className="dx-group-count">{g.rows.length}</span>
              </h2>
              <ul className="dx-rows">
                {g.rows.map((l) => {
                  const i = info(l);
                  const due = dueState(l.follow_up_at);
                  return (
                    <li key={l.id}>
                      <button type="button" className="dx-row" onClick={() => setOpenId(l.id)}>
                        <span className="dx-row-top">
                          <span className={`dx-status dx-status--${l.status}`}>
                            {statusLabel(l.status)}
                          </span>
                          <span className="dx-row-q">
                            {i.quadrant ? QUADRANTS[i.quadrant].label : "Not scored"}
                          </span>
                        </span>
                        <span className="dx-row-who">
                          <strong>{l.name}</strong>
                          <span>{i.business ?? l.email}</span>
                        </span>
                        <span className="dx-row-call">
                          {i.callDay
                            ? `Call ${formatDay(i.callDay)} · ${i.callWindow ?? ""}`
                            : "No call yet"}
                        </span>
                        {OPEN.has(l.status) && (
                          <span
                            className={`dx-row-due ${due === "overdue" || due === "today" ? "is-due" : ""}`}
                          >
                            {relDue(l.follow_up_at)}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </main>

      {current && <Drawer lead={current} onClose={() => setOpenId(null)} onSave={update} />}
    </div>
  );
}

function Drawer({
  lead,
  onClose,
  onSave,
}: {
  lead: Lead;
  onClose: () => void;
  onSave: (
    id: string,
    patch: { status?: string; follow_up_at?: string | null; notes?: string | null },
  ) => Promise<void>;
}) {
  const i = info(lead);
  const [status, setStatus] = useState(lead.status === "new" ? "assessment" : lead.status);
  const [follow, setFollow] = useState(
    lead.follow_up_at ? isoDay(new Date(lead.follow_up_at)) : "",
  );
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saved, setSaved] = useState(false);
  const [draft, setDraft] = useState(() =>
    draftEmail({
      name: lead.name,
      service: i.service,
      quadrant: i.quadrant,
      weakest: weakestTopic(i.answers),
      callDay: i.callDay,
      status: lead.status,
    }),
  );
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function save(e: FormEvent) {
    e.preventDefault();
    await onSave(lead.id, {
      status,
      follow_up_at: follow ? new Date(`${follow}T09:00:00`).toISOString() : null,
      notes: notes.trim() || null,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="dx-layer">
      <button
        type="button"
        className="dx-scrim"
        aria-label="Close"
        onClick={onClose}
        tabIndex={-1}
      />
      <aside className="dx-drawer" role="dialog" aria-modal="true" aria-labelledby="dx-drawer-h">
        <div className="dx-drawer-top">
          <p className="dx-kicker">
            {i.service} · came in{" "}
            {new Date(lead.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </p>
          <button ref={closeRef} type="button" className="dx-textbtn" onClick={onClose}>
            Close
          </button>
        </div>
        <h2 id="dx-drawer-h" className="dx-drawer-h">
          {lead.name}
        </h2>
        <p className="dx-contact">
          {i.business && <span>{i.business}</span>}
          {lead.email && <a href={`mailto:${lead.email}`}>{lead.email}</a>}
          {lead.phone && <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>{lead.phone}</a>}
        </p>
        {i.callDay && (
          <p className="dx-callline">
            Call: <strong>{formatDay(i.callDay, "long")}</strong>, {i.callWindow?.toLowerCase()}
          </p>
        )}
        {lead.message && <blockquote className="dx-msg">{lead.message}</blockquote>}

        <div className="dx-plot">
          <div className="dx-plot-svg">
            <FieldMap scores={i.scores} labels={false} title={`${lead.name}'s position`} />
          </div>
          <div>
            <p className="dx-plot-q">{i.quadrant ? QUADRANTS[i.quadrant].label : "Not scored"}</p>
            {i.scores && (
              <p className="dx-plot-s">
                E {i.scores.direction} · N {i.scores.footing}
              </p>
            )}
            {i.quadrant && <p className="dx-plot-r">{QUADRANTS[i.quadrant].short}</p>}
          </div>
        </div>

        {i.answers.length > 0 && (
          <div className="dx-sec">
            <h3 className="dx-h3">Their answers</h3>
            <dl className="dx-answers">
              {i.answers.map((a) => (
                <div key={a.id}>
                  <dt>
                    {a.topic}
                    <span className="dx-meter" aria-label={`${a.value} of 3`}>
                      {[0, 1, 2].map((n) => (
                        <i key={n} className={n < a.value ? "is-on" : ""} />
                      ))}
                    </span>
                  </dt>
                  <dd>{a.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <form className="dx-sec dx-form" onSubmit={save}>
          <h3 className="dx-h3">Update</h3>
          <fieldset className="dx-statuses">
            <legend className="dx-label">Status</legend>
            {STATUSES.map((s) => (
              <label key={s.key} className={`dx-seg ${status === s.key ? "is-on" : ""}`}>
                <input
                  type="radio"
                  name="status"
                  value={s.key}
                  checked={status === s.key}
                  onChange={() => setStatus(s.key)}
                />
                {s.label}
              </label>
            ))}
          </fieldset>
          <label className="dx-label" htmlFor="dx-follow">
            Follow up on
          </label>
          <input
            id="dx-follow"
            type="date"
            value={follow}
            onChange={(e) => setFollow(e.target.value)}
          />
          <label className="dx-label" htmlFor="dx-notes">
            Notes
          </label>
          <textarea
            id="dx-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <div className="dx-actions">
            <button type="submit" className="dx-btn">
              Save changes
            </button>
            <span className="dx-saved" role="status">
              {saved ? "Saved" : ""}
            </span>
          </div>
        </form>

        <div className="dx-sec">
          <div className="dx-draft-head">
            <h3 className="dx-h3">Follow-up email · {i.service}</h3>
            <button type="button" className="dx-btn dx-btn--ghost" onClick={copy}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <label className="dx-label dx-sr" htmlFor="dx-draft">
            Email draft
          </label>
          <textarea
            id="dx-draft"
            className="dx-draft"
            rows={14}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <p className="dx-hint">
            Edit freely, then copy it into your email. Nothing is sent from here.
          </p>
        </div>
      </aside>
    </div>
  );
}

function Locked({
  onUnlock,
  error,
}: {
  onUnlock: (code: string) => Promise<void>;
  error: string | null;
}) {
  const [code, setCode] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  return (
    <div className="mf-dash dx-lock">
      <form
        className="dx-lock-card"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!code.trim()) return;
          setBusy(true);
          await onUnlock(code.trim());
          setBusy(false);
          setTried(true);
        }}
      >
        <p className="dx-mark">
          <span className="dx-mark-a">{BRAND.name.split(" ")[0]}</span>{" "}
          <span className="dx-mark-b">{BRAND.name.split(" ").slice(1).join(" ")}</span>
        </p>
        <h1 className="dx-lock-h">Staff dashboard</h1>
        <label className="dx-label" htmlFor="dx-pass">
          Passcode
        </label>
        <div className="dx-pass">
          <input
            id="dx-pass"
            type={show ? "text" : "password"}
            value={code}
            autoComplete="current-password"
            onChange={(e) => setCode(e.target.value)}
          />
          <button
            type="button"
            className="dx-eye"
            aria-label={show ? "Hide passcode" : "Show passcode"}
            aria-pressed={show}
            onClick={() => setShow((s) => !s)}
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
                  d="M4 4l16 16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
        {tried && !busy && (
          <p className="dx-error">{error ?? "That passcode didn't match. Try again."}</p>
        )}
        <button type="submit" className="dx-btn" disabled={busy}>
          {busy ? "Checking…" : "Open dashboard"}
        </button>
      </form>
    </div>
  );
}
