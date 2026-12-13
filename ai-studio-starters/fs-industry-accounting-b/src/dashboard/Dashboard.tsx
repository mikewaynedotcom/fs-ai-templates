// Staff dashboard at /dashboard. Two separate lists:
//   "Consultations to call" (pipeline new-clients) and "Next season" (pipeline returning).
// Big number: past clients booked for next season.
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import "../site/theme.css";
import "./dashboard.css";
import { BRAND, SEASON_QUERY } from "@/brand";
import { submitLead, useLeads, type Lead } from "@/lib/leads";
import { Ring, Tick } from "@/site/marks";
import { MONTHS, KEY_DATES } from "@/site/calendar";
import {
  NEW_CLIENT_STATUSES,
  PIPELINE_RETURNING,
  RETURNING_STATUSES,
  RETURN_TYPES,
} from "@/site/options";
import { SAMPLE, dayFromToday } from "./sample";

/* ---------- helpers ---------- */

const statusLabel = (l: Lead) =>
  [...NEW_CLIENT_STATUSES, ...RETURNING_STATUSES].find((s) => s.key === l.status)?.label ??
  l.status;

const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));

function ago(iso: string) {
  const h = (Date.now() - new Date(iso).getTime()) / 3600_000;
  if (h < 1) return "just now";
  if (h < 24) return `${Math.round(h)}h ago`;
  const d = Math.round(h / 24);
  if (d < 14) return `${d}d ago`;
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function shortDate(day: string) {
  const [y, m, d] = day.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return day;
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** "overdue" | "today" | null for a lead's follow-up date. */
function dueState(l: Lead): "overdue" | "today" | null {
  if (!l.follow_up_at) return null;
  const day = l.follow_up_at.slice(0, 10);
  const today = dayFromToday(0);
  if (day < today) return "overdue";
  if (day === today) return "today";
  return null;
}

const CLOSED_NEW = new Set(["engaged", "not-a-fit"]);
const BOOKED = new Set(["booked", "docs-in", "filed"]);

function needsCall(l: Lead) {
  if (CLOSED_NEW.has(l.status)) return false;
  return l.status === "new" || dueState(l) !== null;
}

function returnTypeLabel(v: unknown) {
  return RETURN_TYPES.find((r) => r.value === v)?.label ?? str(v);
}

function seasonLink() {
  if (typeof window === "undefined") return SEASON_QUERY;
  const path = window.location.pathname.replace(/\/dashboard\/?$/, "/");
  return `${window.location.origin}${path}${SEASON_QUERY}`;
}

/* ---------- by month ---------- */

/** Which calendar month (0 to 11) a returning client wants, or "ext" / null. */
function preferredMonth(l: Lead): number | "ext" | null {
  const m = str((l.details ?? {})["preferred_month"]);
  if (!m) return null;
  if (m.startsWith("After")) return "ext";
  const i = MONTHS.indexOf(m);
  return i >= 0 ? i : null;
}

/** Months that hold a circled filing date (used to ring the month name). */
const DEADLINE_MONTHS = new Set(KEY_DATES.map((k) => k.month));

type MonthFilter = number | "ext" | null;

function MonthBoard({
  consults,
  returning,
  value,
  onChange,
}: {
  consults: Lead[];
  returning: Lead[];
  value: MonthFilter;
  onChange: (m: MonthFilter) => void;
}) {
  const year = new Date().getFullYear();
  const reqIn = (m: number) =>
    consults.filter((l) => {
      const d = new Date(l.created_at);
      return d.getFullYear() === year && d.getMonth() === m;
    }).length;
  const seasonIn = (m: number | "ext") => returning.filter((l) => preferredMonth(l) === m).length;
  const ext = seasonIn("ext");
  const unchosen = returning.filter((l) => preferredMonth(l) === null).length;
  return (
    <section className="ph-board" aria-labelledby="board-title">
      <header className="ph-board-head">
        <div>
          <h2 id="board-title">The year by month</h2>
          <p className="ph-d-quiet">
            Consultation requests received in {year}, and past clients by the month they picked for
            next season. Pick a month to filter both lists.
          </p>
        </div>
        {value !== null ? (
          <button type="button" className="ph-d-link" onClick={() => onChange(null)}>
            Show every month
          </button>
        ) : null}
      </header>
      <ol className="ph-board-months">
        {MONTHS.map((name, m) => {
          const r = reqIn(m);
          const sN = seasonIn(m);
          return (
            <li key={name}>
              <button
                type="button"
                className={`ph-board-month${value === m ? " is-on" : ""}${r || sN ? "" : " is-empty"}`}
                aria-pressed={value === m}
                onClick={() => onChange(value === m ? null : m)}
              >
                <span className="ph-board-name">
                  {DEADLINE_MONTHS.has(m) ? (
                    <Ring className="is-small">{name.slice(0, 3)}</Ring>
                  ) : (
                    name.slice(0, 3)
                  )}
                  <span className="ph-sr"> {name}</span>
                </span>
                <span className="ph-board-counts">
                  <span>
                    <b>{r}</b> request{r === 1 ? "" : "s"}
                  </span>
                  <span>
                    <b>{sN}</b> next season
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="ph-board-extra">
        <button
          type="button"
          className={`ph-d-link${value === "ext" ? " is-on" : ""}`}
          aria-pressed={value === "ext"}
          onClick={() => onChange(value === "ext" ? null : "ext")}
        >
          After an extension: {ext}
        </button>
        <span>No month chosen yet: {unchosen}</span>
        <span className="ph-board-key">
          <Ring className="is-small">Apr</Ring> a month with filing dates
        </span>
      </p>
    </section>
  );
}

/* ---------- passcode ---------- */

function Locked({
  onUnlock,
  error,
}: {
  onUnlock: (code: string) => Promise<void>;
  error: string | null;
}) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  return (
    <div className="ph-theme ph-dash ph-locked">
      <form
        className="ph-locked-card"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!code.trim()) return;
          setBusy(true);
          await onUnlock(code.trim());
          setBusy(false);
          setTried(true);
        }}
      >
        <p className="ph-d-kicker">{BRAND.name}</p>
        <h1>Front desk</h1>
        <p className="ph-d-quiet">Enter the staff passcode to see requests.</p>
        <label htmlFor="ph-pass">Staff passcode</label>
        <input
          id="ph-pass"
          type="password"
          autoComplete="current-password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        {tried && !busy ? (
          <p className="ph-d-error" role="alert">
            {error ?? "That passcode didn't work. Try again."}
          </p>
        ) : null}
        <button type="submit" className="ph-d-btn" disabled={busy}>
          {busy ? "Checking..." : "Open the dashboard"}
        </button>
      </form>
    </div>
  );
}

/* ---------- invite helper ---------- */

function InvitePanel({ onAdded }: { onAdded: () => Promise<void> }) {
  const [copied, setCopied] = useState<"link" | "message" | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [returnType, setReturnType] = useState("personal");
  const [err, setErr] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const link = seasonLink();

  // EDIT: the invite message staff paste into an email or text.
  const message = `Hi, it's ${BRAND.name}. Tax season is coming up and we'd love to have you back. Pick a month that suits you here and we'll hold your spot: ${link}`;

  async function copy(text: string, which: "link" | "message") {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  }

  async function add(e: FormEvent) {
    e.preventDefault();
    setErr(null);
    setSaved(null);
    setBusy(true);
    try {
      await submitLead({
        kind: "season-booking",
        pipeline: PIPELINE_RETURNING,
        status: "invited",
        source: "staff invite",
        name: name.trim(),
        ...(email.trim() ? { email: email.trim() } : {}),
        ...(phone.trim() ? { phone: phone.trim() } : {}),
        details: { return_type: returnType },
      });
      setSaved(name.trim());
      setName("");
      setEmail("");
      setPhone("");
      await onAdded();
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Could not add that client.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="ph-invite" aria-labelledby="invite-title">
      <h3 id="invite-title">Invite past clients</h3>
      <p className="ph-d-quiet">
        Send this link to anyone who filed with you before. Their booking lands in Next season.
      </p>
      <div className="ph-invite-link">
        <label htmlFor="ph-season-link" className="ph-d-sr">
          Season booking link
        </label>
        <input
          id="ph-season-link"
          readOnly
          value={link}
          onFocus={(e) => e.currentTarget.select()}
        />
        <button
          type="button"
          className="ph-d-btn ph-d-btn-small"
          onClick={() => copy(link, "link")}
        >
          {copied === "link" ? "Copied" : "Copy link"}
        </button>
      </div>
      <button type="button" className="ph-d-link" onClick={() => copy(message, "message")}>
        {copied === "message" ? "Message copied" : "Copy a ready-to-send invite message"}
      </button>

      <form className="ph-invite-form" onSubmit={add}>
        <p className="ph-d-label">Add a past client to the list (status: Invited)</p>
        <div className="ph-invite-grid">
          <div>
            <label htmlFor="ph-inv-name">Name</label>
            <input
              id="ph-inv-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="ph-inv-type">Return</label>
            <select
              id="ph-inv-type"
              value={returnType}
              onChange={(e) => setReturnType(e.target.value)}
            >
              {RETURN_TYPES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ph-inv-email">Email</label>
            <input
              id="ph-inv-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="ph-inv-phone">Phone</label>
            <input
              id="ph-inv-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>
        {err ? (
          <p className="ph-d-error" role="alert">
            {err}
          </p>
        ) : null}
        {saved ? (
          <p className="ph-d-saved" role="status">
            <Tick /> {saved} added as Invited.
          </p>
        ) : null}
        <button type="submit" className="ph-d-btn ph-d-btn-ghost" disabled={busy}>
          {busy ? "Adding..." : "Add to Next season"}
        </button>
      </form>
    </section>
  );
}

/* ---------- drill-in drawer ---------- */

function Drawer({
  lead,
  onClose,
  onSave,
}: {
  lead: Lead;
  onClose: () => void;
  onSave: (patch: {
    status: string;
    follow_up_at: string | null;
    notes: string | null;
  }) => Promise<void>;
}) {
  const [status, setStatus] = useState(lead.status);
  const [follow, setFollow] = useState(lead.follow_up_at ? lead.follow_up_at.slice(0, 10) : "");
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saved, setSaved] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const isNew = lead.pipeline !== PIPELINE_RETURNING;
  const statuses = isNew ? NEW_CLIENT_STATUSES : RETURNING_STATUSES;
  const d = lead.details ?? {};

  useEffect(() => {
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const rows: [string, string][] = isNew
    ? [
        ["Business", str(d["business_name"])],
        ["Type", str(d["business_type"])],
        ["Transactions a month", str(d["monthly_transactions"])],
        ["Books live in", str(d["current_tool"])],
        ["Months behind", str(d["months_behind"])],
        ["Payroll", str(d["payroll"])],
        ["Best time to call", str(d["best_time_to_call"])],
      ]
    : [
        ["Return", returnTypeLabel(d["return_type"])],
        ["Preferred month", str(d["preferred_month"]) || "Not chosen yet"],
        ["Came from", str(lead.source)],
      ];

  return (
    <div className="ph-drawer-wrap">
      <button
        type="button"
        className="ph-drawer-scrim"
        aria-label="Close details"
        onClick={onClose}
      />
      <div
        className="ph-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ph-drawer-title"
        ref={panel}
        tabIndex={-1}
      >
        <div className="ph-drawer-head">
          <div>
            <p className="ph-d-kicker">{isNew ? "Consultation request" : "Next season"}</p>
            <h2 id="ph-drawer-title">{lead.name}</h2>
            <p className="ph-d-quiet ph-mono-sm">Received {ago(lead.created_at)}</p>
          </div>
          <button type="button" className="ph-d-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="ph-drawer-contact">
          {lead.phone ? (
            <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>{lead.phone}</a>
          ) : null}
          {lead.email ? <a href={`mailto:${lead.email}`}>{lead.email}</a> : null}
        </div>

        <dl className="ph-drawer-facts">
          {rows
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
        </dl>
        {lead.message ? (
          <blockquote className="ph-drawer-message">
            <p className="ph-d-label">In their words</p>
            <p>{lead.message}</p>
          </blockquote>
        ) : null}

        <form
          className="ph-drawer-form"
          onSubmit={async (e) => {
            e.preventDefault();
            await onSave({ status, follow_up_at: follow || null, notes: notes.trim() || null });
            setSaved(true);
            setTimeout(() => setSaved(false), 1600);
          }}
        >
          <fieldset>
            <legend className="ph-d-label">Status</legend>
            <div className="ph-status-steps">
              {statuses.map((s) => (
                <label key={s.key} className={status === s.key ? "is-on" : ""}>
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
            </div>
          </fieldset>
          <div className="ph-drawer-follow">
            <label htmlFor="ph-follow">Follow up on</label>
            <input
              id="ph-follow"
              type="date"
              value={follow}
              onChange={(e) => setFollow(e.target.value)}
            />
            <button type="button" className="ph-d-link" onClick={() => setFollow(dayFromToday(1))}>
              Tomorrow
            </button>
            {follow ? (
              <button type="button" className="ph-d-link" onClick={() => setFollow("")}>
                Clear
              </button>
            ) : null}
          </div>
          <div>
            <label htmlFor="ph-notes">Notes</label>
            <textarea
              id="ph-notes"
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <div className="ph-drawer-actions">
            <button type="submit" className="ph-d-btn">
              Save changes
            </button>
            {saved ? (
              <span className="ph-d-saved" role="status">
                <Tick /> Saved
              </span>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---------- lists ---------- */

function Row({ lead, onOpen }: { lead: Lead; onOpen: () => void }) {
  const d = lead.details ?? {};
  const due = dueState(lead);
  const isNew = lead.pipeline !== PIPELINE_RETURNING;
  const sub = isNew
    ? [
        str(d["business_name"]) || str(d["business_type"]),
        str(d["current_tool"]),
        str(d["months_behind"]),
      ]
        .filter(Boolean)
        .join(" · ")
    : [returnTypeLabel(d["return_type"]), str(d["preferred_month"])].filter(Boolean).join(" · ");
  return (
    <li>
      <button type="button" className="ph-row" onClick={onOpen}>
        <span className="ph-row-main">
          <span className="ph-row-name">
            {lead.status === "new" ? <span className="ph-dot" role="img" aria-label="New" /> : null}
            {lead.name}
          </span>
          <span className="ph-row-sub">{sub}</span>
        </span>
        <span className="ph-row-status">{statusLabel(lead)}</span>
        <span className="ph-row-when">
          {due === "overdue" ? (
            <span className="ph-due">Overdue {shortDate(lead.follow_up_at ?? "")}</span>
          ) : due === "today" ? (
            <span className="ph-due">Follow up today</span>
          ) : lead.follow_up_at ? (
            <span>Next {shortDate(lead.follow_up_at)}</span>
          ) : (
            <span>{ago(lead.created_at)}</span>
          )}
        </span>
      </button>
    </li>
  );
}

function Tabs<T extends string>({
  label,
  tabs,
  value,
  onChange,
}: {
  label: string;
  tabs: { key: T; label: string; count: number }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="ph-tabs" role="tablist" aria-label={label}>
      {tabs.map((t) => (
        <button
          key={t.key}
          type="button"
          role="tab"
          aria-selected={value === t.key}
          onClick={() => onChange(t.key)}
        >
          {t.label} <span className="ph-tab-count">{t.count}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- page ---------- */

export default function Dashboard() {
  const { leads, mode, locked, error, refresh, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [openId, setOpenId] = useState<string | null>(null);
  const [newTab, setNewTab] = useState<string>("to-call");
  const [retTab, setRetTab] = useState<string>("all");
  const [month, setMonth] = useState<MonthFilter>(null);

  const consults = useMemo(() => leads.filter((l) => l.pipeline !== PIPELINE_RETURNING), [leads]);
  const returning = useMemo(() => leads.filter((l) => l.pipeline === PIPELINE_RETURNING), [leads]);

  const toCall = useMemo(
    () =>
      consults.filter(needsCall).sort((a, b) => {
        const rank = (l: Lead) => (dueState(l) === "overdue" ? 0 : dueState(l) === "today" ? 1 : 2);
        return rank(a) - rank(b) || b.created_at.localeCompare(a.created_at);
      }),
    [consults],
  );

  const booked = returning.filter((l) => BOOKED.has(l.status)).length;
  const invitedOpen = returning.filter((l) => l.status === "invited").length;
  const dueToday = leads.filter((l) => dueState(l) !== null && !CLOSED_NEW.has(l.status)).length;

  const inMonth = (l: Lead) => {
    if (month === null) return true;
    if (l.pipeline === PIPELINE_RETURNING) return preferredMonth(l) === month;
    if (month === "ext") return false;
    const d = new Date(l.created_at);
    return d.getFullYear() === new Date().getFullYear() && d.getMonth() === month;
  };

  const newListAll =
    newTab === "to-call"
      ? toCall
      : newTab === "all"
        ? [...consults].sort((a, b) => b.created_at.localeCompare(a.created_at))
        : consults
            .filter((l) => l.status === newTab)
            .sort((a, b) => b.created_at.localeCompare(a.created_at));

  const retOrder = (s: string) => RETURNING_STATUSES.findIndex((x) => x.key === s);
  const retList = (retTab === "all" ? [...returning] : returning.filter((l) => l.status === retTab))
    .filter(inMonth)
    .sort(
      (a, b) => retOrder(a.status) - retOrder(b.status) || b.created_at.localeCompare(a.created_at),
    );
  const newList = newListAll.filter(inMonth);
  const monthName = month === null ? null : month === "ext" ? "after an extension" : MONTHS[month];

  const open = leads.find((l) => l.id === openId) ?? null;

  if (mode === "loading") {
    return (
      <div className="ph-theme ph-dash ph-locked">
        <p className="ph-d-quiet">Opening the calendar...</p>
      </div>
    );
  }
  if (locked) return <Locked onUnlock={unlock} error={error} />;

  return (
    <div className="ph-theme ph-dash">
      <header className="ph-d-header">
        <div className="ph-d-wrap ph-d-header-inner">
          <p className="ph-d-brand">
            {BRAND.short} <span>Front desk</span>
          </p>
          <div className="ph-d-header-tools">
            {mode === "demo" ? (
              <span className="ph-sample">
                Sample data
                <button
                  type="button"
                  className="ph-d-link"
                  onClick={() => {
                    setOpenId(null);
                    resetDemo();
                  }}
                >
                  Reset samples
                </button>
              </span>
            ) : null}
            <a href="/" className="ph-d-link">
              View site
            </a>
          </div>
        </div>
      </header>

      <main className="ph-d-wrap ph-d-main">
        {error ? (
          <p className="ph-d-error" role="alert">
            {error}
          </p>
        ) : null}

        <section className="ph-d-top" aria-label="This season">
          <div className="ph-big">
            <p className="ph-d-kicker">Past clients booked for next season</p>
            <p className="ph-big-number">
              <span>{booked}</span>
              <span className="ph-big-of">of {returning.length} past clients on the list</span>
            </p>
          </div>
          <dl className="ph-quiet-row">
            <div>
              <dt>Consultations to call</dt>
              <dd>{toCall.length}</dd>
            </div>
            <div>
              <dt>Follow-ups due</dt>
              <dd>{dueToday}</dd>
            </div>
            <div>
              <dt>Invited, not booked yet</dt>
              <dd>{invitedOpen}</dd>
            </div>
          </dl>
        </section>

        <MonthBoard consults={consults} returning={returning} value={month} onChange={setMonth} />

        {monthName ? (
          <p className="ph-month-filter" role="status">
            Showing {monthName} only.{" "}
            <button type="button" className="ph-d-link" onClick={() => setMonth(null)}>
              Show every month
            </button>
          </p>
        ) : null}

        <div className="ph-d-lists">
          <section className="ph-list" aria-labelledby="list-new">
            <header className="ph-list-head">
              <h2 id="list-new">Consultations to call</h2>
              <p className="ph-d-quiet">
                New business owners asking for a bookkeeping consultation.
              </p>
            </header>
            <Tabs
              label="Filter consultations"
              value={newTab}
              onChange={setNewTab}
              tabs={[
                { key: "to-call", label: "To call", count: toCall.length },
                { key: "all", label: "All", count: consults.length },
                ...NEW_CLIENT_STATUSES.map((s) => ({
                  key: s.key,
                  label: s.label,
                  count: consults.filter((l) => l.status === s.key).length,
                })),
              ]}
            />
            <div className="ph-list-cols" aria-hidden="true">
              <span>Name</span>
              <span>Status</span>
              <span>When</span>
            </div>
            {newList.length ? (
              <ul className="ph-rows">
                {newList.map((l) => (
                  <Row key={l.id} lead={l} onOpen={() => setOpenId(l.id)} />
                ))}
              </ul>
            ) : (
              <p className="ph-empty">
                <Tick />{" "}
                {monthName ? "Nothing in this month." : "Nothing here. Everyone has been called."}
              </p>
            )}
          </section>

          <section className="ph-list" aria-labelledby="list-season">
            <header className="ph-list-head">
              <h2 id="list-season">Next season</h2>
              <p className="ph-d-quiet">Past tax clients: invited, booked, documents in, filed.</p>
            </header>
            <Tabs
              label="Filter next season"
              value={retTab}
              onChange={setRetTab}
              tabs={[
                { key: "all", label: "All", count: returning.length },
                ...RETURNING_STATUSES.map((s) => ({
                  key: s.key,
                  label: s.label,
                  count: returning.filter((l) => l.status === s.key).length,
                })),
              ]}
            />
            <div className="ph-list-cols" aria-hidden="true">
              <span>Name</span>
              <span>Status</span>
              <span>When</span>
            </div>
            {retList.length ? (
              <ul className="ph-rows">
                {retList.map((l) => (
                  <Row key={l.id} lead={l} onOpen={() => setOpenId(l.id)} />
                ))}
              </ul>
            ) : (
              <p className="ph-empty">No one in this column yet.</p>
            )}
            <InvitePanel onAdded={refresh} />
          </section>
        </div>
      </main>

      {open ? (
        <Drawer
          key={open.id}
          lead={open}
          onClose={() => setOpenId(null)}
          onSave={(patch) => update(open.id, patch)}
        />
      ) : null}
    </div>
  );
}
